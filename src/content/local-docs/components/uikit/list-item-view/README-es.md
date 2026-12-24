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
cada línea siguiente añade su altura de línea. Los rellenos en línea crecen con el tamaño — 8, 12, 16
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

`selectionStyle` indica cómo se muestra una fila seleccionada: `highlight` tiñe la fila, `check`
reserva un espacio para una marca de verificación delante del contenido, `none` muestra la selección
sin nada — para una fila que lo indica en su propio contenido. La prop no tiene valor predeterminado:
una fila `selected` sin ella se ve como cualquier otra. Dentro de un `<List>` la lista elige el
estilo por sí misma — `check` para una selección múltiple, `highlight` para una única.

<ListItemViewSelection />

El espacio de la marca de verificación se reserva para cada fila de una lista, seleccionada o no, para
que el contenido de las filas no salte al cambiar la selección.

## Anidamiento y colapso

`nestedLevel` indenta una fila según la profundidad de un árbol, y `collapsible` le da a la fila el
interruptor de su rama: `collapsed` es su estado y `onCollapseChange` su manejador. Un clic en la
fila misma también cambia el estado de la rama, a menos que la fila tenga su propio `onClick`.

El interruptor es una decoración: lleva `aria-hidden` y está fuera del orden de tabulación, por lo que
la fila en sí es la única forma de acceder a la rama. El `aria-expanded` de la fila es tuyo para
establecerlo.

<ListItemViewNesting />

## Controlador de arrastre

`dragHandle` llena el slot más externo de una fila, delante de la indentación, el interruptor de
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
props de ese elemento: `href`, `type`, los manejadores. Con `isContainer`, la vista no organiza nada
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

Las variables se aplican a una fila de cualquier tamaño: `size` solo proporciona la geometría predeterminada — la altura mínima, el radio, los rellenos y los controles — para una variable que no está establecida. El relleno en bloque predeterminado sigue la altura mínima y la altura de línea; `--g-list-item-view-padding-block` lo fija. El encabezado de sección de una lista (`List.SectionHeader`) sigue la misma altura mínima y relleno en línea, incluidas las variables, de modo que las filas y los encabezados de una lista mantengan un borde.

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

El componente `DataGrid` es un componente de tabla de datos que admite la paginación, la clasificación, el filtrado, la selección y la edición de celdas.

GRAVITY_TRANSLATION_BLOCK_4_END

#### Props

GRAVITY_TRANSLATION_BLOCK_5_END

| Prop | Descripción | Tipo | Valor predeterminado |
|---|---|---|---|
| `columns` | Una matriz de objetos de columna que definen las columnas de la tabla. | `GridColumn[]` | `[]` |
| `rows` | Una matriz de objetos de fila que definen los datos de la tabla. | `GridRow[]` | `[]` |
| `checkboxSelection` | Si se debe habilitar la selección de casillas de verificación. | `boolean` | `false` |
| `disableRowSelectionOnClick` | Si se debe deshabilitar la selección de filas al hacer clic. | `boolean` | `false` |
| `hideFooter` | Si se debe ocultar el pie de página. | `boolean` | `false` |
| `pageSize` | El tamaño de página predeterminado. | `number` | `100` |
| `rowsPerPageOptions` | Las opciones de tamaño de página disponibles. | `number[]` | `[100, 200, 500]` |
| `paginationMode` | El modo de paginación. | `'client'` \| `'server'` | `'client'` |
| `sortingMode` | El modo de clasificación. | `'client'` \| `'server'` | `'client'` |
| `filterMode` | El modo de filtrado. | `'client'` \| `'server'` | `'client'` |
| `editMode` | El modo de edición. | `'cell'` \| `'row'` | `'cell'` |
| `isRowSelectable` | Una función que determina si una fila es seleccionable. | `(row: GridRow) => boolean` | `undefined` |
| `onRowClick` | Un controlador de eventos que se llama cuando se hace clic en una fila. | `(row: GridRow, event: MuiEvent<React.MouseEvent>) => void` | `undefined` |
| `onRowSelectionModelChange` | Un controlador de eventos que se llama cuando cambia el modelo de selección de filas. | `(newSelectionModel: GridRowId[]) => void` | `undefined` |
| `onCellClick` | Un controlador de eventos que se llama cuando se hace clic en una celda. | `(params: GridCellParams, event: MuiEvent<React.MouseEvent>) => void` | `undefined` |
| `onEditCellCommit` | Un controlador de eventos que se llama cuando se confirma la edición de una celda. | `(params: GridCellEditCommitParams) => void` | `undefined` |
| `localeText` | Un objeto que anula los textos localizados. | `Partial<GridLocaleText>` | `undefined` |

GRAVITY_TRANSLATION_BLOCK_6_END

El resto de las props llegan al elemento raíz de la fila: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_7_END

### `GridColumn`

GRAVITY_TRANSLATION_BLOCK_8_END

Un objeto `GridColumn` define una columna de la tabla.

GRAVITY_TRANSLATION_BLOCK_9_END

#### Props

GRAVITY_TRANSLATION_BLOCK_10_END

| Prop | Descripción | Tipo | Valor predeterminado |
|---|---|---|---|
| `field` | El nombre del campo de la columna. | `string` | `required` |
| `headerName` | El nombre del encabezado de la columna. | `string` | `required` |
| `width` | El ancho de la columna. | `number` | `100` |
| `editable` | Si la columna es editable. | `boolean` | `false` |
| `renderCell` | Una función que renderiza el contenido de la celda. | `(params: GridCellParams) => React.ReactNode` | `undefined` |
| `renderEditCell` | Una función que renderiza el contenido de la celda de edición. | `(params: GridEditCellParams) => React.ReactNode` | `undefined` |
| `sortable` | Si la columna es clasificable. | `boolean` | `true` |
| `filterable` | Si la columna es filtrable. | `boolean` | `true` |
| `hide` | Si la columna está oculta. | `boolean` | `false` |
| `valueGetter` | Una función que obtiene el valor de la celda. | `(params: GridValueGetterParams) => any` | `undefined` |
| `valueFormatter` | Una función que formatea el valor de la celda. | `(value: any) => string` | `undefined` |
| `type` | El tipo de datos de la columna. | `'string'` \| `'number'` \| `'date'` \| `'boolean'` \| `'singleSelect'` | `'string'` |
| `align` | La alineación del contenido de la celda. | `'left'` \| `'center'` \| `'right'` | `'left'` |
| `headerAlign` | La alineación del contenido del encabezado de la columna. | `'left'` \| `'center'` \| `'right'` | `'left'` |

GRAVITY_TRANSLATION_BLOCK_11_END

### `GridRow`

GRAVITY_TRANSLATION_BLOCK_12_END

Un objeto `GridRow` define una fila de la tabla.

GRAVITY_TRANSLATION_BLOCK_13_END

#### Props

GRAVITY_TRANSLATION_BLOCK_14_END

| Prop | Descripción | Tipo | Valor predeterminado |
|---|---|---|---|
| `id` | El ID único de la fila. | `GridRowId` | `required` |

GRAVITY_TRANSLATION_BLOCK_15_END

El resto de las props se utilizan para definir los datos de la fila. Por ejemplo, si tiene una columna con `field: 'name'`, puede definir el nombre de la fila con `name: 'John Doe'`.

GRAVITY_TRANSLATION_BLOCK_16_END

### `GridCellParams`

GRAVITY_TRANSLATION_BLOCK_17_END

Un objeto `GridCellParams` contiene información sobre una celda.

GRAVITY_TRANSLATION_BLOCK_18_END

#### Props

GRAVITY_TRANSLATION_BLOCK_19_END

| Prop | Descripción | Tipo |
|---|---|---|
| `id` | El ID de la fila. | `GridRowId` |
| `field` | El nombre del campo de la columna. | `string` |
| `value` | El valor de la celda. | `any` |
| `row` | El objeto de fila. | `GridRow` |
| `api` | La API del DataGrid. | `GridApi` |
| `formattedValue` | El valor formateado de la celda. | `string` \| `null` |
| `isEditable` | Si la celda es editable. | `boolean` |
| `hasFocus` | Si la celda tiene el foco. | `boolean` |

GRAVITY_TRANSLATION_BLOCK_20_END

### `GridEditCellParams`

GRAVITY_TRANSLATION_BLOCK_21_END

Un objeto `GridEditCellParams` contiene información sobre una celda de edición.

GRAVITY_TRANSLATION_BLOCK_22_END

#### Props

GRAVITY_TRANSLATION_BLOCK_23_END

| Prop | Descripción | Tipo |
|---|---|---|
| `id` | El ID de la fila. | `GridRowId` |
| `field` | El nombre del campo de la columna. | `string` |
| `value` | El valor de la celda. | `any` |
| `row` | El objeto de fila. | `GridRow` |
| `api` | La API del DataGrid. | `GridApi` |
| `formattedValue` | El valor formateado de la celda. | `string` \| `null` |
| `hasFocus` | Si la celda tiene el foco. | `boolean` |
| `error` | Si la celda tiene un error. | `boolean` |
| `isValidating` | Si la celda se está validando. | `boolean` |

GRAVITY_TRANSLATION_BLOCK_24_END

### `GridCellEditCommitParams`

GRAVITY_TRANSLATION_BLOCK_25_END

Un objeto `GridCellEditCommitParams` contiene información sobre la confirmación de la edición de una celda.

GRAVITY_TRANSLATION_BLOCK_26_END

#### Props

GRAVITY_TRANSLATION_BLOCK_27_END

| Prop | Descripción | Tipo |
|---|---|---|
| `id` | El ID de la fila. | `GridRowId` |
| `field` | El nombre del campo de la columna. | `string` |
| `value` | El nuevo valor de la celda. | `any` |

GRAVITY_TRANSLATION_BLOCK_28_END

### `GridApi`

GRAVITY_TRANSLATION_BLOCK_29_END

La API `GridApi` proporciona métodos para interactuar con el componente `DataGrid`.

GRAVITY_TRANSLATION_BLOCK_30_END

#### Métodos

GRAVITY_TRANSLATION_BLOCK_31_END

| Método | Descripción |
|---|---|
| `setRowSelectionModel` | Establece el modelo de selección de filas. |
| `getRowSelectionModel` | Obtiene el modelo de selección de filas. |
| `selectRow` | Selecciona una fila. |
| `unselectRow` | Deselecciona una fila. |
| `getRow` | Obtiene una fila por su ID. |
| `setEditCell` | Establece una celda en modo de edición. |
| `stopEditing` | Detiene la edición de una celda. |
| `commitCellChange` | Confirma el cambio de una celda. |
| `setLocaleText` | Establece el texto localizado. |

GRAVITY_TRANSLATION_BLOCK_32_END

### `GridLocaleText`

GRAVITY_TRANSLATION_BLOCK_33_END

Un objeto `GridLocaleText` contiene los textos localizados para el componente `DataGrid`.

GRAVITY_TRANSLATION_BLOCK_34_END

#### Props

GRAVITY_TRANSLATION_BLOCK_35_END

| Prop | Descripción | Tipo |
|---|---|---|
| `toolbarDensity` | Texto para la densidad de la barra de herramientas. | `string` |
| `toolbarDensityLabel` | Etiqueta de texto para la densidad de la barra de herramientas. | `string` |
| `toolbarDensityCompact` | Texto para la densidad compacta de la barra de herramientas. | `string` |
| `toolbarDensityStandard` | Texto para la densidad estándar de la barra de herramientas. | `string` |
| `toolbarDensityComfortable` | Texto para la densidad cómoda de la barra de herramientas. | `string` |
| `toolbarExport` | Texto para exportar la barra de herramientas. | `string` |
| `toolbarExportLabel` | Etiqueta de texto para exportar la barra de herramientas. | `string` |
| `toolbarExportCSV` | Texto para exportar la barra de herramientas a CSV. | `string` |
| `toolbarQuickFilterPlaceholder` | Marcador de posición de texto para el filtro rápido de la barra de herramientas. | `string` |
| `toolbarColumns ITIS` | Texto para las columnas de la barra de herramientas. | `string` |
| `toolbarColumnsLabel` | Etiqueta de texto para las columnas de la barra de herramientas. | `string` |
| `toolbarColumnsShowChecked` | Texto para mostrar las columnas marcadas de la barra de herramientas. | `string` |
| `toolbarColumnsHideAll` | Texto para ocultar todas las columnas de la barra de herramientas. | `string` |
| `columnsManagementSearchTitle` | Título del texto para la búsqueda de gestión de columnas. | `string` |
| `columnsManagementFilterAriaLabel` | Etiqueta ARIA de texto para el filtro de gestión de columnas. | `string` |
| `columnsManagementFilterPlaceholder` | Marcador de posición de texto para el filtro de gestión de columnas. | `string` |
| `columnsManagementFilterTooltip` | Tooltip de texto para el filtro de gestión de columnas. | `string` |
| `columnsManagementGroupAriaLabel` | Etiqueta ARIA de texto para la agrupación de gestión de columnas. | `string` |
| `columnsManagementGroupTooltip` | Tooltip de texto para la agrupación de gestión de columnas. | `string` |
| `columnsManagementUnGroupAriaLabel` | Etiqueta ARIA de texto para desagrupar la gestión de columnas. | `string` |
| `columnsManagementUnGroupTooltip` | Tooltip de texto para desagrupar la gestión de columnas. | `string` |
| `columnsManagementColumnsListItemAriaLabel` | Etiqueta ARIA de texto para el elemento de lista de columnas de gestión de columnas. | `string` |
| `columnsManagementColumnsHeader` | Encabezado de texto para las columnas de gestión de columnas. | `string` |
| `columnsManagementColumnsShowChecked` | Texto para mostrar las columnas marcadas de gestión de columnas. | `string` |
| `columnsManagementColumnsHideAll` | Texto para ocultar todas las columnas de gestión de columnas. | `string` |
| `noRowsLabel` | Etiqueta de texto para cuando no hay filas. | `string` |
| `noResultsOverlayLabel` | Etiqueta de texto para cuando no hay resultados. | `string` |
| `errorOverlayDefaultLabel` | Etiqueta de texto predeterminada para la superposición de errores. | `string` |
| `booleanCellTrueText` | Texto para el valor booleano verdadero. | `string` |
| `booleanCellFalseText` | Texto para el valor booleano falso. | `string` |
| `hasFilter` | Texto para indicar que hay un filtro. | `string` |
| `hasFilterLabel` | Etiqueta de texto para indicar que hay un filtro. | `string` |
| `filterDialogTitle` | Título del cuadro de diálogo de filtro. | `string` |
| `filterDialogActionsCancel` | Texto de acciones del cuadro de diálogo de filtro: Cancelar. | `string` |
| `filterDialogActionsReset` | Texto de acciones del cuadro de diálogo de filtro: Restablecer. | `string` |
| `filterDialogActionsApply` | Texto de acciones del cuadro de diálogo de filtro: Aplicar. | `string` |
| `filterDialogColumnsLabel` | Etiqueta de texto para las columnas del cuadro de diálogo de filtro. | `string` |
| `filterDialogRowsLabel` | Etiqueta de texto para las filas del cuadro de diálogo de filtro. | `string` |
| `filterDialogBooleanOperator` | Operador booleano de texto para el cuadro de diálogo de filtro. | `string` |
| `filterDialogEmptyOperatorText` | Texto del operador vacío del cuadro de diálogo de filtro. | `string` |
| `filterDialogDateOperators` | Operadores de fecha de texto para el cuadro de diálogo de filtro. | `FilterOperators<Date>` |
| `filterDialogNumberOperators` | Operadores numéricos de texto para el cuadro de diálogo de filtro. | `FilterOperators<Number>` |
| `filterDialogTextOperators` | Operadores de texto de texto para el cuadro de diálogo de filtro. | `FilterOperators<String>` |
| `filterDialogValuesPlaceholder` | Marcador de posición de texto para los valores del cuadro de diálogo de filtro. | `string` |
| `filterDialogLinkOperatorAnd` | Operador de enlace de texto para el cuadro de diálogo de filtro: Y. | `string` |
| `filterDialogLinkOperatorOr` | Operador de enlace de texto para el cuadro de diálogo de filtro: O. | `string` |
| `filterDialogColumnsStatus` | Estado de las columnas de texto para el cuadro de diálogo de filtro. | `string` |
| `filterDialogColumnsStatusHidden` | Estado oculto de las columnas de texto para el cuadro de diálogo de filtro. | `string` |
| `filterDialogColumnsStatusVisible` | Estado visible de las columnas de texto para el cuadro de diálogo de filtro. | `string` |
| `filterPanelAddFilter` | Texto para agregar filtro al panel de filtro. | `string` |
| `filterPanelDeleteIconAriaLabel` | Etiqueta ARIA de texto para el icono de eliminar del panel de filtro. | `string` |
| `filterPanelOperators` | Operadores de texto para el panel de filtro. | `FilterOperators<any>` |
| `filterPanelColumns` | Columnas de texto para el panel de filtro. | `string` |
| `filterPanelRows` | Filas de texto para el panel de filtro. | `string` |
| `filterPanelSentenceBegin` | Texto de inicio de oración para el panel de filtro. | `string` |
| `filterPanelSentenceAnd` | Texto "y" para el panel de filtro. | `string` |
| `filterPanelSentenceOr` | Texto "o" para el panel de filtro. | `string` |
| `filterPanelSentenceContains` | Texto "contiene" para el panel de filtro. | `string` |
| `filterPanelSentenceEquals` | Texto "igual a" para el panel de filtro. | `string` |
| `filterPanelSentenceStartsWith` | Texto "comienza con" para el panel de filtro. | `string` |
| `filterPanelSentenceEndsWith` | Texto "termina con" para el panel de filtro. | `string` |
| `filterPanelSentenceIs` | Texto "es" para el panel de filtro. | `string` |
| `filterPanelSentenceIsNot` | Texto "no es" para el panel de filtro. | `string` |
| `filterPanelSentenceIn` | Texto "en" para el panel de filtro. | `string` |
| `filterPanelSentenceNotIn` | Texto "no en" para el panel de filtro. | `string` |
| `filterPanelSentenceBefore` | Texto "antes" para el panel de filtro. | `string` |
| `filterPanelSentenceAfter` | Texto "después" para el panel de filtro. | `string` |
| `filterPanelSentenceOnOrBefore` | Texto "en o antes" para el panel de filtro. | `string` |
| `filterPanelSentenceOnOrAfter` | Texto "en o después" para el panel de filtro. | `string` |
| `filterPanelSentenceToday` | Texto "hoy" para el panel de filtro. | `string` |
| `filterPanelSentenceYesterday` | Texto "ayer" para el panel de filtro. | `string` |
| `filterPanelSentenceTomorrow` | Texto "mañana" para el panel de filtro. | `string` |
| `filterPanelSentenceInvalidDate` | Texto de fecha inválida para el panel de filtro. | `string` |
| `filterPanelColumn` | Texto de columna para el panel de filtro. | `string` |
| `filterPanelOperator` | Texto de operador para el panel de filtro. | `string` |
| `filterPanelValue` | Texto de valor para el panel de filtro. | `string` |
| `filterPanelDeleteButtonTooltip` | Tooltip de texto para el botón de eliminar del panel de filtro. | `string` |
| `filterPanelShowFormattedValues` | Texto para mostrar valores formateados en el panel de filtro. | `string` |
| `filterPanelHideFormattedValues` | Texto para ocultar valores formateados en el panel de filtro. | `string` |
| `filterPanelTextFieldPlaceholder` | Marcador de posición de texto para el campo de texto del panel de filtro. | `string` |
| `filterPanelTextFieldLabel` | Etiqueta de texto para el campo de texto del panel de filtro. | `string` |
| `filterPanelDateTextFieldPlaceholder` | Marcador de posición de texto para el campo de texto de fecha del panel de filtro. | `string` |
| `filterPanelDateTextFieldLabel` | Etiqueta de texto para el campo de texto de fecha del panel de filtro. | `string` |
| `filterPanelNumberTextFieldPlaceholder` | Marcador de posición de texto para el campo de texto numérico del panel de filtro. | `string` |
| `filterPanelNumberTextFieldLabel` | Etiqueta de texto para el campo de texto numérico del panel de filtro. | `string` |
| `filterPanelSingleSelectPlaceholder` | Marcador de posición de texto para selección única del panel de filtro. | `string` |
| `filterPanelSingleSelectLabel` | Etiqueta de texto para selección única del panel de filtro. | `string` |
| `filterPanelBooleanSelectPlaceholder` | Marcador de posición de texto para selección booleana del panel de filtro. | `string` |
| `filterPanelBooleanSelectLabel` | Etiqueta de texto para selección booleana del panel de filtro. | `string` |
| `filterPanelSelectOperator` | Texto para seleccionar operador en el panel de filtro. | `string` |
| `filterPanelSelectColumns` | Texto para seleccionar columnas en el panel de filtro. | `string` |
| `filterPanelSelectRows` | Texto para seleccionar filas en el panel de filtro. | `string` |
| `filterPanelSelectValue` | Texto para seleccionar valor en el panel de filtro. | `string` |
| `filterPanelApplyButtonLabel` | Etiqueta de texto para el botón de aplicar del panel de filtro. | `string` |
| `filterPanelClearButtonLabel` | Etiqueta de texto para el botón de borrar del panel de filtro. | `string` |
| `filterPanelResetButtonLabel` | Etiqueta de texto para el botón de restablecer del panel de filtro. | `string` |
| `filterPanelRemoveButtonTooltip` | Tooltip de texto para el botón de eliminar del panel de filtro. | `string` |
| `filterPanelColumn` | Texto de columna para el panel de filtro. | `string` |
| `filterPanelOperator` | Texto de operador para el panel de filtro. | `string` |
| `filterPanelValue` | Texto de valor para el panel de filtro. | `string` |
| `filterPanelAddFilterButtonLabel` | Etiqueta de texto para el botón de agregar filtro del panel de filtro. | `string` |
| `filterPanelRemoveFilterButtonLabel` | Etiqueta de texto para el botón de eliminar filtro del panel de filtro. | `string` |
| `filterPanelAND` | Texto "Y" para el panel de filtro. | `string` |
| `filterPanelOR` | Texto "O" para el panel de filtro. | `string` |
| `filterPanelAll` | Texto "Todos" para el panel de filtro. | `string` |
| `filterPanelAny` | Texto "Cualquiera" para el panel de filtro. | `string` |
| `filterPanelTrue` | Texto "Verdadero" para el panel de filtro. | `string` |
| `filterPanelFalse` | Texto "Falso" para el panel de filtro. | `string` |
| `filterPanelEmpty` | Texto "Vacío" para el panel de filtro. | `string` |
| `filterPanelShowLabels` | Texto para mostrar etiquetas en el panel de filtro. | `string` |
| `filterPanelHideLabels` | Texto para ocultar etiquetas en el panel de filtro. | `string` |
| `filterPanelShowValues` | Texto para mostrar valores en el panel de filtro. | `string` |
| `filterPanelHideValues` | Texto para ocultar valores en el panel de filtro. | `string` |
| `filterPanelShowOperators` | Texto para mostrar operadores en el panel de filtro. | `string` |
| `filterPanelHideOperators` | Texto para ocultar operadores en el panel de filtro. | `string` |
| `filterPanelShowColumns` | Texto para mostrar columnas en el panel de filtro. | `string` |
| `filterPanelHideColumns` | Texto para ocultar columnas en el panel de filtro. | `string` |
| `filterPanelShowRows` | Texto para mostrar filas en el panel de filtro. | `string` |
| `filterPanelHideRows` | Texto para ocultar filas en el panel de filtro. | `string` |
| `filterPanelShowFilter` | Texto para mostrar filtro en el panel de filtro. | `string` |
| `filterPanelHideFilter` | Texto para ocultar filtro en el panel de filtro. | `string` |
| `filterPanelShowAddFilter` | Texto para mostrar agregar filtro en el panel de filtro. | `string` |
| `filterPanelHideAddFilter` | Texto para ocultar agregar filtro en el panel de filtro. | `string` |
| `filterPanelShowRemoveFilter` | Texto para mostrar eliminar filtro en el panel de filtro. | `string` |
| `filterPanelHideRemoveFilter` | Texto para ocultar eliminar filtro en el panel de filtro. | `string` |
| `filterPanelShowClearAll` | Texto para mostrar borrar todo en el panel de filtro. | `string` |
| `filterPanelHideClearAll` | Texto para ocultar borrar todo en el panel de filtro. | `string` |
| `filterPanelShowResetAll` | Texto para mostrar restablecer todo en el panel de filtro. | `string` |
| `filterPanelHideResetAll` | Texto para ocultar restablecer todo en el panel de filtro. | `string` |
| `filterPanelShowApply` | Texto para mostrar aplicar en el panel de filtro. | `string` |
| `filterPanelHideApply` | Texto para ocultar aplicar en el panel de filtro. | `string` |
| `filterPanelShowCancel` | Texto para mostrar cancelar en el panel de filtro. | `string` |
| `filterPanelHideCancel` | Texto para ocultar cancelar en el panel de filtro. | `string` |
| `filterPanelShowSave` | Texto para mostrar guardar en el panel de filtro. | `string` |
| `filterPanelHideSave` | Texto para ocultar guardar en el panel de filtro. | `string` |
| `filterPanelShowLoad` | Texto para mostrar cargar en el panel de filtro. | `string` |
| `filterPanelHideLoad` | Texto para ocultar cargar en el panel de filtro. | `string` |
| `filterPanelShowExport` | Texto para mostrar exportar en el panel de filtro. | `string` |
| `filterPanelHideExport` | Texto para ocultar exportar en el panel de filtro. | `string` |
| `filterPanelShowImport` | Texto para mostrar importar en el panel de filtro. | `string` |
| `filterPanelHideImport` | Texto para ocultar importar en el panel de filtro. | `string` |
| `filterPanelShowColumnsManagement` | Texto para mostrar gestión de columnas en el panel de filtro. | `string` |
| `filterPanelHideColumnsManagement` | Texto para ocultar gestión de columnas en el panel de filtro. | `string` |
| `filterPanelShowToolbar` | Texto para mostrar barra de herramientas en el panel de filtro. | `string` |
| `filterPanelHideToolbar` | Texto para ocultar barra de herramientas en el panel de filtro. | `string` |
| `filterPanelShowFooter` | Texto para mostrar pie de página en el panel de filtro. | `string` |
| `filterPanelHideFooter` | Texto para ocultar pie de página en el panel de filtro. | `string` |
| `filterPanelShowPagination` | Texto para mostrar paginación en el panel de filtro. | `string` |
| `filterPanelHidePagination` | Texto para ocultar paginación en el panel de filtro. | `string` |
| `filterPanelShowSelection` | Texto para mostrar selección en el panel de filtro. | `string` |
| `filterPanelHideSelection` | Texto para ocultar selección en el panel de filtro. | `string` |
| `filterPanelShowSort` | Texto para mostrar ordenación en el panel de filtro. | `string` |
| `filterPanelHideSort` | Texto para ocultar ordenación en el panel de filtro. | `string` |
| `filterPanelShowFilterPanel` | Texto para mostrar panel de filtro en el panel de filtro. | `string` |
| `filterPanelHideFilterPanel` | Texto para ocultar panel de filtro en el panel de filtro. | `string` |
| `filterPanelShowColumnMenu` | Texto para mostrar menú de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnMenu` | Texto para ocultar menú de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnChooser` | Texto para mostrar selector de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnChooser` | Texto para ocultar selector de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilter` | Texto para mostrar filtro de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilter` | Texto para ocultar filtro de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnGroup` | Texto para mostrar grupo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnGroup` | Texto para ocultar grupo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPosition` | Texto para mostrar posición de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPosition` | Texto para ocultar posición de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnIndex` | Texto para mostrar índice de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnIndex` | Texto para ocultar índice de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTooltip` | Texto para mostrar tooltip de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTooltip` | Texto para ocultar tooltip de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnCellTooltip` | Texto para mostrar tooltip de celda de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnCellTooltip` | Texto para ocultar tooltip de celda de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderClassName` | Texto para mostrar clase de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderClassName` | Texto para ocultar clase de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnClassName` | Texto para mostrar clase de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnClassName` | Texto para ocultar clase de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderStyle` | Texto para mostrar estilo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderStyle` | Texto para ocultar estilo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnStyle` | Texto para mostrar estilo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnStyle` | Texto para ocultar estilo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderId` | Texto para mostrar ID de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderId` | Texto para ocultar ID de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnId` | Texto para mostrar ID de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnId` | Texto para ocultar ID de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderName` | Texto para mostrar nombre de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderName` | Texto para ocultar nombre de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnName` | Texto para mostrar nombre de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnName` | Texto para ocultar nombre de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderResizable` | Texto para ocultar redimensionable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnResizable` | Texto para mostrar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnResizable` | Texto para ocultar redimensionable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderPin` | Texto para mostrar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderPin` | Texto para ocultar fijar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnPin` | Texto para mostrar fijar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnPin` | Texto para ocultar fijar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHide` | Texto para mostrar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHide` | Texto para ocultar ocultar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHide` | Texto para mostrar ocultar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHide` | Texto para ocultar ocultar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderReorder` | Texto para mostrar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderReorder` | Texto para ocultar reordenar encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnReorder` | Texto para mostrar reordenar columna en el panel de filtro. | `string` |
| `filterPanelHideColumnReorder` | Texto para ocultar reordenar columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderTitle` | Texto para mostrar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderTitle` | Texto para ocultar título de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnTitle` | Texto para mostrar título de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnTitle` | Texto para ocultar título de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderDescription` | Texto para mostrar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderDescription` | Texto para ocultar descripción de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnDescription` | Texto para mostrar descripción de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnDescription` | Texto para ocultar descripción de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderValue` | Texto para mostrar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderValue` | Texto para ocultar valor de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnValue` | Texto para mostrar valor de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnValue` | Texto para ocultar valor de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderType` | Texto para mostrar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderType` | Texto para ocultar tipo de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnType` | Texto para mostrar tipo de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnType` | Texto para ocultar tipo de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderWidth` | Texto para mostrar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderWidth` | Texto para ocultar ancho de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnWidth` | Texto para mostrar ancho de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnWidth` | Texto para ocultar ancho de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderAlign` | Texto para mostrar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderAlign` | Texto para ocultar alineación de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnAlign` | Texto para mostrar alineación de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnAlign` | Texto para ocultar alineación de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderEditable` | Texto para mostrar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderEditable` | Texto para ocultar editable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnEditable` | Texto para mostrar editable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnEditable` | Texto para ocultar editable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderSortable` | Texto para mostrar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderSortable` | Texto para ocultar clasificable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnSortable` | Texto para mostrar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnSortable` | Texto para ocultar clasificable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderFilterable` | Texto para mostrar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderFilterable` | Texto para ocultar filtrable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnFilterable` | Texto para mostrar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnFilterable` | Texto para ocultar filtrable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderHideable` | Texto para mostrar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHeaderHideable` | Texto para ocultar ocultable de encabezado de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHideable` | Texto para mostrar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelHideColumnHideable` | Texto para ocultar ocultable de columna en el panel de filtro. | `string` |
| `filterPanelShowColumnHeaderResizable` | Texto para mostrar redimensionable de encabezado de columna en el panel de filtro. |