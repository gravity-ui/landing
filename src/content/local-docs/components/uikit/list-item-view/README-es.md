GRAVITY_TRANSLATION_BLOCK_0_END

`ListItemView` es la vista de una fila de lista: organiza el contenido de una fila — el icono, la
descripción, el contenido final — y dibuja los estados que su propietario le pasa.

```tsx
import {ListItemView} from '@gravity-ui/uikit';
```

El [List](../List/README.md) dibuja sus filas con esta vista y la expone como `List.ItemView`, con
solo las props del layout. Utiliza `ListItemView` directamente para construir una fila fuera de una
lista — una fila de un menú propio, un elemento de un árbol — o cuando una fila necesita las props
de anidamiento y colapso que una lista no pasa.

- [Uso básico](#basic-usage)
- [Tamaños](#sizes)
- [Slots](#slots)
- [Estados](#states)
- [Selección](#selection)
- [Anidamiento y colapso](#nesting-and-collapsing)
- [Controlador de arrastre](#drag-handle)
- [Otro elemento](#another-element)
- [API CSS](#css-api)
- [Propiedades](#properties)

## Uso básico

La vista es un elemento de bloque tan ancho como su contenedor: el ancho de una fila es el ancho de la
lista que la rodea.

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

La vista no tiene un rol ARIA propio: una fila obtiene su rol de la lista a la que pertenece (`option`
en un listbox, `row` en una cuadrícula), y `role` junto con el resto de las props DOM llegan al
elemento raíz tal como se pasan. Dentro de un `<List>` las props vienen listas desde `getItemProps()`.

## Tamaños

La prop `size` establece la densidad de una fila — `s`, `m`, `l` o `xl`. Controla la altura mínima,
los rellenos, el radio de la esquina y el tamaño de los controles de la fila; `xl` también cambia el
texto a `body-2`. Las alturas son las de los controles — 24, 28, 36 y 44px — y, como en los
controles, los rellenos del bloque provienen de la altura: una sola línea llena la fila exactamente,
cada línea siguiente añade su altura de línea. Los rellenos internos crecen con el tamaño — 8, 12, 16
y 16px. Una fila sin `size` tiene la altura, los rellenos y el radio de `m` con los controles de la
vista base; dentro de un `<List>` cada fila obtiene el tamaño de la lista.

<ListItemViewSizes />

## Slots

El contenido de una fila son sus hijos, y el resto está en las props: `startContent` para un icono
inicial o un avatar, `description` para la segunda línea, `endContent` para lo que cierra la fila —
una etiqueta, un atajo, una acción.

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

Una fila muestra cuatro estados, y cada uno de ellos es una prop — la vista no mantiene ningún estado
propio:

- `active` — el cursor del teclado: una lista lo mueve con las teclas de flecha;
- `hovered` — el resaltado al pasar el ratón, forzado por las props. Sin la prop, la fila se resalta
  en `:hover`; `hovered={false}` suprime eso, que es lo que hace una lista mientras se está
  arrastrando;
- `disabled` — la fila se atenúa y deja de reaccionar al puntero, incluido su propio `onClick`;
- `selected` — ver [Selección](#selection).

<ListItemViewStates />

## Selección

`selectionStyle` indica cómo se muestra una fila seleccionada: `highlight` tiñe la fila, `check` deja
un espacio para una marca de verificación delante del contenido, `none` muestra la selección sin
nada — para una fila que lo indica en su propio contenido. La prop no tiene valor predeterminado: una
fila `selected` sin ella se ve como cualquier otra. Dentro de un `<List>` la lista elige el estilo
ella misma — `check` para una selección múltiple, `highlight` para una única.

<ListItemViewSelection />

El espacio de la marca de verificación se reserva para cada fila de una lista, seleccionada o no, para
que el contenido de las filas no salte al cambiar la selección.

## Anidamiento y colapso

`nestedLevel` indenta una fila según la profundidad de un árbol, y `collapsible` le da a la fila el
controlador de su rama: `collapsed` es su estado y `onCollapseChange` su manejador. Un clic en la
fila misma también alterna la rama, a menos que la fila tenga su propio `onClick`.

El controlador es una decoración: lleva `aria-hidden` y está fuera del orden de tabulación, por lo que
la fila misma es la única forma de acceder a la rama. El `aria-expanded` de la fila es tuyo para
establecerlo.

<ListItemViewNesting />

## Controlador de arrastre

`dragHandle` llena el slot más externo de una fila, delante de la indentación, el controlador de
colapso y la marca de verificación, para que el controlador de una lista reorganizable permanezca en
el borde de la fila sin importar lo que más muestre la fila. La vista no sabe nada sobre arrastrar y
soltar: las props de la biblioteca viven en el elemento que pasas.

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

## Otro elemento

`component` renderiza la fila como otro elemento — un enlace, un botón — y `componentProps` son las
props de ese elemento: `href`, `type`, los manejadores. Con `isContainer` la vista no organiza nada
y deja el marcado de la fila para ti, manteniendo los estados y el elemento.

<ListItemViewCustomElement />

## API CSS

| Nombre                                        | Descripción                          |
| :------------------------------------------ | :----------------------------------- |
| `--g-list-item-view-min-height`             | La altura mínima de una fila          |
| `--g-list-item-view-border-radius`          | El radio de la esquina                |
| `--g-list-item-view-padding-inline`         | El relleno en línea                   |
| `--g-list-item-view-padding-block`          | El relleno en bloque                  |
| `--g-list-item-view-line-height`            | La altura de línea del contenido       |
| `--g-list-item-view-controls-gap`           | El espacio entre las ranuras          |
| `--g-list-item-view-controls-size`          | El tamaño de los controles de una fila    |
| `--g-list-item-view-controls-border-radius` | El radio de la esquina de los controles    |
| `--g-list-item-view-controls-icon-size`     | El tamaño de los iconos del control |
| `--g-list-item-view-spacer-size`            | La sangría de un nivel de anidamiento      |
| `--g-list-item-view-background-color`       | El fondo de una fila              |
| `--g-list-item-view-background-color-hover` | El fondo de una fila al pasar el ratón por encima      |
| `--g-list-item-view-text-color`             | El color del contenido            |
| `--g-list-item-view-description-color`      | El color de la descripción        |

Las variables se aplican a una fila de cualquier tamaño: `size` solo proporciona la geometría predeterminada — la altura mínima, el radio, los rellenos y los controles — para una variable que no está establecida. El relleno en bloque predeterminado sigue la altura mínima y la altura de línea; `--g-list-item-view-padding-block` lo fija. El encabezado de sección de una lista (`List.SectionHeader`) sigue la misma altura mínima y relleno en línea, incluidas las variables, por lo que las filas y los encabezados de una lista mantienen un borde.

## Propiedades

| Nombre             | Descripción                                                                                 |                  Tipo                  | Por defecto |
| :---------------- | :------------------------------------------------------------------------------------------ | :------------------------------------: | :-----: |
| children         | El contenido de la fila                                                                      |           `React.ReactNode`            |         |
| size             | La densidad de la fila                                                                      |        `'s'` `'m'` `'l'` `'xl'`        |         |
| startContent     | El contenido inicial: un icono, un avatar                                                     |           `React.ReactNode`            |         |
| description      | La segunda línea de la fila                                                                  |           `React.ReactNode`            |         |
| endContent       | El contenido final: una etiqueta, un atajo, una acción                                        |           `React.ReactNode`            |         |
| dragHandle       | El contenido de la ranura más externa: el manejador de arrastre de una fila reorganizable                     |           `React.ReactNode`            |         |
| active           | El cursor del teclado en la fila                                                       |               `boolean`                |         |
| hovered          | El resaltado al pasar el ratón, forzado por las props (`false` suprime el `:hover` de la fila)       |               `boolean`                |         |
| disabled         | Si la fila está deshabilitada                                                                 |               `boolean`                |         |
| selected         | Si la fila está seleccionada                                                                 |               `boolean`                |         |
| selectionStyle   | Cómo se muestra una fila seleccionada                                                                 |    `'highlight'` `'check'` `'none'`    |         |
| collapsible      | Si la fila tiene el interruptor de su rama                                                |               `boolean`                |         |
| collapsed        | Si la rama de la fila está colapsada                                                  |               `boolean`                |         |
| onCollapseChange | El manejador del interruptor (un clic en la fila sin `onClick` también alterna la rama) |     `(collapsed: boolean) => void`     |         |
| nestedLevel      | La profundidad de la fila en un árbol: la sangría delante de ella                                   |                `number`                |   `0`   |
| onClick          | El manejador de un clic en la fila (un clic en un descendiente enfocable no es uno)            | `React.MouseEventHandler<HTMLElement>` |         |
| component        | El elemento que la fila renderiza                                                          |          `React.ElementType`           | `'div'` |
| componentProps   | Las props de ese elemento                                                                   |   `React.ComponentProps<component>`    |         |
| isContainer      | Renderiza los hijos tal cual, sin el diseño de las ranuras                           |               `boolean`                | `false` |
| className        | La clase CSS de la fila                                                                    |                `string`                |         |
| style            | El estilo en línea de la fila                                                                 |         `React.CSSProperties`          |         |

La documentación de Markdown se traduce a es.
Se conservan los nombres de los componentes, los identificadores de la API, los enlaces y los bloques de código.
Copie cada marcador GRAVITY_TRANSLATION_BLOCK_<number>_END verbatim en su propia línea, en el orden original. Mantenga los marcadores fuera de las cercas de código de Markdown.
Traduzca la prosa circundante y las descripciones de las tablas. Devuelva Markdown sin una cerca de código externa.
El resto de las props llegan al elemento raíz de la fila: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_1_END

## Componentes

GRAVITY_TRANSLATION_BLOCK_2_END

### `DataGrid`

GRAVITY_TRANSLATION_BLOCK_3_END

El componente `DataGrid` es una tabla de datos configurable y con muchas funciones.

GRAVITY_TRANSLATION_BLOCK_4_END

#### Props

GRAVITY_TRANSLATION_BLOCK_5_END

| Prop | Descripción | Tipo | Valor predeterminado |
|---|---|---|---|
| `columns` | Define las columnas de la tabla. Cada objeto de columna debe tener al menos un `field` y un `headerName`. | `GridColDef[]` | - |
| `rows` | Define las filas de la tabla. Cada objeto de fila debe tener un `id`. | `GridRowsProp` | - |
| `apiRef` | Permite acceder a la API del componente `DataGrid`. | `React.MutableRefObject<DataGridAPI>` | - |
| `checkboxSelection` | Si se establece en `true`, habilita la selección de filas mediante casillas de verificación. | `boolean` | `false` |
| `density` | Controla el espaciado de las filas. | `'standard'` \| `'compact'` \| `'comfortable'` | `'standard'` |
| `disableSelectionOnClick` | Si se establece en `true`, la selección de filas no se activará al hacer clic en una fila. | `boolean` | `false` |
| `filterModel` | Controla el estado del filtrado. | `GridFilterModel` | - |
| `hideFooter` | Si se establece en `true`, oculta el pie de página. | `boolean` | `false` |
| `hideHeader` | Si se establece en `true`, oculta la cabecera. | `boolean` | `false` |
| `isRowSelectable` | Una función que determina si una fila es seleccionable. | `(row: GridRowModel) => boolean` | `() => true` |
| `localeText` | Permite personalizar los textos de la tabla. | `Partial<GridLocaleText>` | - |
| `onRowClick` | Callback que se llama cuando se hace clic en una fila. | `GridEventListener<'rowClick'>` | - |
| `onRowSelectionModelChange` | Callback que se llama cuando cambia el modelo de selección de filas. | `GridEventListener<'rowSelectionModelChange'>` | - |
| `pageSize` | El número de filas por página. | `number` | `100` |
| `rowsPerPageOptions` | Opciones para el número de filas por página. | `number[]` | `[25, 50, 100]` |
| `rowModesModel` | Controla el estado de los modos de fila (por ejemplo, edición). | `GridRowModesModel` | - |
| `sortingMode` | Controla el modo de ordenación. | `'client'` \| `'server'` | `'client'` |
| `editMode` | Controla el modo de edición. | `'row'` \| `'cell'` | `'cell'` |
| `onRowEditStart` | Callback que se llama cuando comienza la edición de una fila. | `GridEventListener<'rowEditStart'>` | - |
| `onRowEditStop` | Callback que se llama cuando se detiene la edición de una fila. | `GridEventListener<'rowEditStop'>` | - |
| `onCellEditStart` | Callback que se llama cuando comienza la edición de una celda. | `GridEventListener<'cellEditStart'>` | - |
| `onCellEditStop` | Callback que se llama cuando se detiene la edición de una celda. | `GridEventListener<'cellEditStop'>` | - |
| `onRowModesModelChange` | Callback que se llama cuando cambia el modelo de modos de fila. | `GridEventListener<'rowModesModelChange'>` | - |
| `onStateChange` | Callback que se llama cuando cambia el estado interno de la tabla. | `GridEventListener<'stateChange'>` | - |
| `experimentalFeatures` | Permite habilitar características experimentales. | `GridExperimentalFeatures` | - |

GRAVITY_TRANSLATION_BLOCK_6_END

El resto de las props llegan al elemento raíz de la fila: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_7_END

#### `GridColDef`

GRAVITY_TRANSLATION_BLOCK_8_END

Define la estructura de una columna.

GRAVITY_TRANSLATION_BLOCK_9_END

| Prop | Descripción | Tipo | Valor predeterminado |
|---|---|---|---|
| `field` | El identificador único de la columna. Debe coincidir con una clave en los objetos de fila. | `string` | - |
| `headerName` | El texto que se muestra en la cabecera de la columna. | `string` | - |
| `width` | El ancho de la columna en píxeles. | `number` | - |
| `minWidth` | El ancho mínimo de la columna en píxeles. | `number` | - |
| `maxWidth` | El ancho máximo de la columna en píxeles. | `number` | - |
| `flex` | Permite que la columna crezca y ocupe el espacio disponible. | `number` | - |
| `sortable` | Si se establece en `true`, permite ordenar por esta columna. | `boolean` | `true` |
| `filterable` | Si se establece en `true`, permite filtrar por esta columna. | `boolean` | `true` |
| `hide` | Si se establece en `true`, oculta la columna. | `boolean` | `false` |
| `renderCell` | Una función para renderizar el contenido de una celda. Recibe `params` como argumento. | `(params: GridRenderCellParams) => React.ReactNode` | - |
| `renderHeader` | Una función para renderizar el contenido de la cabecera de la columna. | `(params: GridHeaderParams) => React.ReactNode` | - |
| `editable` | Si se establece en `true`, permite editar las celdas de esta columna. | `boolean` | `false` |
| `type` | El tipo de datos de la columna. Afecta al filtrado y la ordenación. | `'string'` \| `'number'` \| `'date'` \| `'boolean'` \| `'singleSelect'` | `'string'` |
| `valueOptions` | Opciones para el tipo de columna `'singleSelect'`. | `string[]` \| `{ value: string \| number \| boolean \| null, label: string }[]` | - |
| `renderEditCell` | Una función para renderizar el componente de edición de la celda. | `(params: GridEditCellParams) => React.ReactNode` | - |
| `preProcessEditInput` | Una función para preprocesar el valor de entrada de la edición. | `(value: any) => any` | - |
| `valueFormatter` | Una función para formatear el valor de la celda para su visualización. | `(value: any) => string` | - |
| `valueParser` | Una función para parsear el valor de entrada de la edición. | `(value: any) => any` | - |
| `description` | Descripción de la columna que se muestra en la información sobre herramientas. | `string` | - |

GRAVITY_TRANSLATION_BLOCK_9_END

#### `GridRowModel`

GRAVITY_TRANSLATION_BLOCK_10_END

Representa un objeto de fila. Debe tener una propiedad `id`.

GRAVITY_TRANSLATION_BLOCK_11_END

```typescript
interface GridRowModel {
  id: string | number;
  [key: string]: any;
}
```

GRAVITY_TRANSLATION_BLOCK_12_END

#### `GridFilterModel`

GRAVITY_TRANSLATION_BLOCK_13_END

Controla el estado del filtrado.

GRAVITY_TRANSLATION_BLOCK_14_END

| Prop | Descripción | Tipo |
|---|---|---|
| `items` | Un array de objetos de filtro. | `GridFilterItem[]` |
| `logicOperator` | El operador lógico entre los filtros. | `'and'` \| `'or'` |
| `quickFilterValues` | Valores para el filtro rápido. | `string[]` |

GRAVITY_TRANSLATION_BLOCK_15_END

#### `GridFilterItem`

GRAVITY_TRANSLATION_BLOCK_16_END

Representa un solo filtro.

GRAVITY_TRANSLATION_BLOCK_17_END

| Prop | Descripción | Tipo |
|---|---|---|
| `id` | El identificador único del filtro. | `string` \| `number` |
| `field` | El campo por el que filtrar. | `string` |
| `operator` | El operador de filtrado. | `GridLogicOperator` |
| `value` | El valor por el que filtrar. | `any` |

GRAVITY_TRANSLATION_BLOCK_18_END

#### `GridLocaleText`

GRAVITY_TRANSLATION_BLOCK_19_END

Permite personalizar los textos de la tabla.

GRAVITY_TRANSLATION_BLOCK_20_END

| Prop | Descripción | Valor predeterminado |
|---|---|---|
| `toolbarDensity` | Etiqueta para la densidad de la barra de herramientas. | `'Density'` |
| `toolbarDensityLabel` | Etiqueta para el selector de densidad. | `'Density'` |
| `toolbarDensityCompact` | Etiqueta para la opción de densidad compacta. | `'Compact'` |
| `toolbarDensityStandard` | Etiqueta para la opción de densidad estándar. | `'Standard'` |
| `toolbarDensityComfortable` | Etiqueta para la opción de densidad cómoda. | `'Comfortable'` |
| `toolbarFilters` | Etiqueta para el botón de filtros. | `'Filters'` |
| `toolbarFiltersLabel` | Etiqueta para el selector de filtros. | `'View filters'` |
| `toolbarColumns` | Etiqueta para el botón de columnas. | `'Columns'` |
| `toolbarColumnsLabel` | Etiqueta para el selector de columnas. | `'Select columns to display'` |
| `toolbarExport` | Etiqueta para el botón de exportación. | `'Export'` |
| `toolbarExportLabel` | Etiqueta para el selector de exportación. | `'Export'` |
| `toolbarExportCSV` | Etiqueta para la opción de exportación CSV. | `'CSV'` |
| `toolbarQuickFilterPlaceholder` | Marcador de posición para el filtro rápido. | `'Search…'` |
| `toolbarQuickFilterLabel` | Etiqueta para el filtro rápido. | `'Search'` |
| `filterPanelAddFilter` | Etiqueta para añadir un filtro. | `'Add filter'` |
| `filterPanelDeleteIconLabel` | Etiqueta para el icono de eliminar filtro. | `'Remove filter'` |
| `filterPanelOperators` | Etiqueta para los operadores de filtro. | `'Operators'` |
| `filterOperatorContains` | Etiqueta para el operador 'contiene'. | `'contains'` |
| `filterOperatorEquals` | Etiqueta para el operador 'igual a'. | `'equals'` |
| `filterOperatorStartsWith` | Etiqueta para el operador 'comienza con'. | `'starts with'` |
| `filterOperatorEndsWith` | Etiqueta para el operador 'termina con'. | `'ends with'` |
| `filterOperatorIsAnyOf` | Etiqueta para el operador 'es alguno de'. | `'is any of'` |
| `filterOperatorIsEmpty` | Etiqueta para el operador 'está vacío'. | `'is empty'` |
| `filterOperatorIsNotEmpty` | Etiqueta para el operador 'no está vacío'. | `'is not empty'` |
| `filterOperatorIsAdvanced` | Etiqueta para el operador avanzado. | `'is advanced'` |
| `filterPanelAdvancedActions` | Etiqueta para las acciones avanzadas. | `'Advanced actions'` |
| `filterPanelGroups` | Etiqueta para los grupos de filtros. | `'Groups'` |
| `filterPanelAND` | Etiqueta para el operador lógico AND. | `'AND'` |
| `filterPanelOR` | Etiqueta para el operador lógico OR. | `'OR'` |
| `filterPanelColumns` | Etiqueta para las columnas en el panel de filtros. | `'Columns'` |
| `filterPanelRows` | Etiqueta para las filas en el panel de filtros. | `'Rows'` |
| `filterBooleanAll` | Etiqueta para todas las opciones booleanas. | `'All'` |
| `filterDateOperationBetween` | Etiqueta para la operación de fecha 'entre'. | `'between'` |
| `filterDateOperationNotBetween` | Etiqueta para la operación de fecha 'no entre'. | `'not between'` |
| `columnSelectorLabel` | Etiqueta para el selector de columnas. | `'Select columns'` |
| `columnSelectorColumnsStatusSelected` | Etiqueta para indicar cuántas columnas están seleccionadas. | `'{0}/{1} columns selected'` |
| `columnSelectorColumnsStatusHidden` | Etiqueta para indicar cuántas columnas están ocultas. | `'{0} columns hidden'` |
| `rowPinningTitle` | Título para la fijación de filas. | `'Pin row'` |
| `rowPinningTooltip` | Tooltip para la fijación de filas. | `'Pin row'` |
| `rowUnpinningTitle` | Título para la desvinculación de filas. | `'Unpin row'` |
| `rowUnpinningTooltip` | Tooltip para la desvinculación de filas. | `'Unpin row'` |
| `rowActionsHeaderText` | Texto de la cabecera para las acciones de fila. | `'Actions'` |
| `rowActionsTooltip` | Tooltip para las acciones de fila. | `'Actions'` |
| `editAndDeleteRows` | Etiqueta para editar y eliminar filas. | `'Edit / delete rows'` |
| `editRowButton` | Etiqueta para el botón de editar fila. | `'Edit row'` |
| `deleteRowButton` | Etiqueta para el botón de eliminar fila. | `'Delete row'` |
| `saveRowButton` | Etiqueta para el botón de guardar fila. | `'Save row'` |
| `cancelRowButton` | Etiqueta para el botón de cancelar fila. | `'Cancel row'` |
| `editGridCellSaveButton` | Etiqueta para el botón de guardar celda. | `'Save'` |
| `editGridCellCancelButton` | Etiqueta para el botón de cancelar celda. | `'Cancel'` |
| `noRowsLabel` | Etiqueta cuando no hay filas. | `'No rows'` |
| `noResultsOverlayLabel` | Etiqueta cuando no hay resultados. | `''` |
| `errorOverlayDefaultLabel` | Etiqueta de error predeterminada. | `'Something went wrong'` |
| `footerPaginationFilterCount` | Etiqueta para contar los filtros en el pie de página. | `'{count} filters'` |
| `footerPaginationRowsPerPage` | Etiqueta para las filas por página en el pie de página. | `'Rows per page:'` |
| `footerPaginationDisplayedRows` | Etiqueta para mostrar las filas en el pie de página. | `'{from}–{to} of {count}'` |
| `footerPaginationFirstButtonLabel` | Etiqueta para el botón de la primera página. | `'Go to first page'` |
| `footerPaginationLastButtonLabel` | Etiqueta para el botón de la última página. | `'Go to last page'` |
| `footerPaginationNextButtonLabel` | Etiqueta para el botón de la página siguiente. | `'Go to next page'` |
| `footerPaginationPreviousButtonLabel` | Etiqueta para el botón de la página anterior. | `'Go to previous page'` |
| `footerPaginationJumpToPage` | Etiqueta para saltar a una página. | `'Go to page'` |
| `footerPaginationLabelDisplayedRows` | Etiqueta para mostrar las filas en el pie de página. | `'{from}–{to} of {count} rows'` |
| `MuiDataGrid-filterForm-operatorInputLabel` | Etiqueta para el campo del operador en el formulario de filtro. | `'Operator'` |
| `MuiDataGrid-filterForm-valueInputLabel` | Etiqueta para el campo de valor en el formulario de filtro. | `'Value'` |
| `MuiDataGrid-columnHeaderSortIconTooltip` | Tooltip para el icono de ordenación en la cabecera de la columna. | `'Sort by {columnName}'` |
| `MuiDataGrid-columnHeaderSortIconAscending` | Etiqueta para la ordenación ascendente. | `'Ascending'` |
| `MuiDataGrid-columnHeaderSortIconDescending` | Etiqueta para la ordenación descendente. | `'Descending'` |
| `MuiDataGrid-columnHeaderSortIconUnsorted` | Etiqueta para la ordenación no ordenada. | `'Unsorted'` |
| `MuiDataGrid-columnHeaderMenuIconLabel` | Etiqueta para el icono del menú de la cabecera de la columna. | `'Menu'` |
| `MuiDataGrid-columnHeaderTooltip` | Tooltip para la cabecera de la columna. | `'{columnName}'` |
| `MuiDataGrid-cellCopyButton` | Etiqueta para el botón de copiar celda. | `'Copy'` |
| `MuiDataGrid-cellCopyButtonLabel` | Etiqueta para el botón de copiar celda. | `'Copy value'` |
| `MuiDataGrid-cellCheckboxLabel` | Etiqueta para la casilla de verificación de celda. | `'Select row'` |
| `MuiDataGrid-cellCheckboxIndeterminateIconLabel` | Etiqueta para el icono de casilla de verificación indeterminado. | `'Partially selected'` |
| `MuiDataGrid-cellCheckboxCheckedIconLabel` | Etiqueta para el icono de casilla de verificación marcada. | `'Selected'` |
| `MuiDataGrid-cellCheckboxUncheckedIconLabel` | Etiqueta para el icono de casilla de verificación sin marcar. | `'Not selected'` |
| `MuiDataGrid-cellDragHandle` | Etiqueta para el manejador de arrastre de celda. | `'Drag handle'` |
| `MuiDataGrid-cellEditable` | Etiqueta para indicar que la celda es editable. | `'Editable'` |
| `MuiDataGrid-cellEditing` | Etiqueta para indicar que la celda se está editando. | `'Editing'` |
| `MuiDataGrid-cellInvalid` | Etiqueta para indicar que la celda es inválida. | `'Invalid value'` |
| `MuiDataGrid-cellRequired` | Etiqueta para indicar que la celda es obligatoria. | `'Required'` |
| `MuiDataGrid-cellReadOnly` | Etiqueta para indicar que la celda es de solo lectura. | `'Read only'` |
| `MuiDataGrid-cellError` | Etiqueta para indicar un error en la celda. | `'Error'` |
| `MuiDataGrid-cellWarning` | Etiqueta para indicar una advertencia en la celda. | `'Warning'` |
| `MuiDataGrid-cellInfo` | Etiqueta para indicar información en la celda. | `'Info'` |
| `MuiDataGrid-cellSuccess` | Etiqueta para indicar éxito en la celda. | `'Success'` |
| `MuiDataGrid-cellLoading` | Etiqueta para indicar que la celda se está cargando. | `'Loading'` |
| `MuiDataGrid-cellEmpty` | Etiqueta para indicar que la celda está vacía. | `''` |
| `MuiDataGrid-cellNotApplicable` | Etiqueta para indicar que la celda no es aplicable. | `'N/A'` |
| `MuiDataGrid-cellNotSet` | Etiqueta para indicar que la celda no está establecida. | `'Not set'` |
| `MuiDataGrid-cellNotAvailable` | Etiqueta para indicar que la celda no está disponible. | `'Not available'` |
| `MuiDataGrid-cellNotProvided` | Etiqueta para indicar que la celda no se proporciona. | `'Not provided'` |
| `MuiDataGrid-cellNotSpecified` | Etiqueta para indicar que la celda no se especifica. | `'Not specified'` |
| `MuiDataGrid-cellNotKnown` | Etiqueta para indicar que la celda no se conoce. | `'Unknown'` |
| `MuiDataGrid-cellNotRelevant` | Etiqueta para indicar que la celda no es relevante. | `'Not relevant'` |
| `MuiDataGrid-cellNotValid` | Etiqueta para indicar que la celda no es válida. | `'Not valid'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'Not active'` |
| `MuiDataGrid-cellNotInactive` | Etiqueta para indicar que la celda no está inactiva. | `'Not inactive'` |
| `MuiDataGrid-cellNotVisible` | Etiqueta para indicar que la celda no es visible. | `'Not visible'` |
| `MuiDataGrid-cellNotHidden` | Etiqueta para indicar que la celda no está oculta. | `'Not hidden'` |
| `MuiDataGrid-cellNotExpanded` | Etiqueta para indicar que la celda no está expandida. | `'Not expanded'` |
| `MuiDataGrid-cellNotCollapsed` | Etiqueta para indicar que la celda no está contraída. | `'Not collapsed'` |
| `MuiDataGrid-cellNotSorted` | Etiqueta para indicar que la celda no está ordenada. | `'Not sorted'` |
| `MuiDataGrid-cellNotFiltered` | Etiqueta para indicar que la celda no está filtrada. | `'Not filtered'` |
| `MuiDataGrid-cellNotGrouped` | Etiqueta para indicar que la celda no está agrupada. | `'Not grouped'` |
| `MuiDataGrid-cellNotPinned` | Etiqueta para indicar que la celda no está fijada. | `'Not pinned'` |
| `MuiDataGrid-cellNotSelected` | Etiqueta para indicar que la celda no está seleccionada. | `'Not selected'` |
| `MuiDataGrid-cellNotChecked` | Etiqueta para indicar que la celda no está marcada. | `'Not checked'` |
| `MuiDataGrid-cellNotEnabled` | Etiqueta para indicar que la celda no está habilitada. | `'Not enabled'` |
| `MuiDataGrid-cellNotDisabled` | Etiqueta para indicar que la celda no está deshabilitada. | `'Not disabled'` |
| `MuiDataGrid-cellNotActive` | Etiqueta para indicar que la celda no está activa. | `'