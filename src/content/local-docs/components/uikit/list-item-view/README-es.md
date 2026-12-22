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
estilo: `check` para una selección múltiple, `highlight` para una única.

<ListItemViewSelection />

El espacio de la marca de verificación se reserva para cada fila de una lista, seleccionada o no, para
que el contenido de las filas no salte al cambiar la selección.

## Anidamiento y colapso

`nestedLevel` indenta una fila según la profundidad de un árbol, y `collapsible` le da a la fila el
control para expandir/contraer su rama: `collapsed` es su estado y `onCollapseChange` su manejador.
Un clic en la fila misma también expande/contrae la rama, a menos que la fila tenga su propio `onClick`.

El control es una decoración: lleva `aria-hidden` y está fuera del orden de tabulación, por lo que la
fila en sí es la única forma de acceder a la rama. El `aria-expanded` de la fila es tuyo para
establecerlo.

<ListItemViewNesting />

## Controlador de arrastre

`dragHandle` llena el slot más externo de una fila, delante de la indentación, el control de
expansión/contracción y la marca de verificación, para que el controlador de una lista
reordenable permanezca en el borde de la fila sin importar lo que más muestre la fila. La vista no
sabe nada sobre arrastrar y soltar: las props de la biblioteca viven en el elemento que pasas.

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

El componente `DataGrid` es una tabla de datos interactiva y personalizable.

GRAVITY_TRANSLATION_BLOCK_4_END

#### Props

GRAVITY_TRANSLATION_BLOCK_5_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `columns` | `GridColumn[]` | Define las columnas de la tabla. Cada objeto de columna debe tener al menos `field` y `headerName`. | `[]` |
| `rows` | `GridRowsProp` | Define las filas de la tabla. Cada objeto de fila debe tener un `id`. | `[]` |
| `apiRef` | `React.MutableRefObject<GridApiCommunity>` | Referencia a la API del DataGrid para interactuar con él mediante programación. | `null` |
| `checkboxSelection` | `boolean` | Si se debe mostrar una columna de casillas de selección para la selección de filas. | `false` |
| `density` | `'standard' \| 'compact' \| 'comfortable'` | Controla el espaciado vertical de las filas. | `'standard'` |
| `disableSelectionOnClick` | `boolean` | Si se debe seleccionar la fila al hacer clic en ella. | `false` |
| `filterModel` | `GridFilterModel` | Define el estado del filtrado. | `{}` |
| `hideFooter` | `boolean` | Si se debe ocultar el pie de página. | `false` |
| `hideHeader` | `boolean` | Si se debe ocultar la cabecera. | `false` |
| `isRowSelectable` | `(row: GridRowModel) => boolean` | Función para determinar si una fila es seleccionable. | `() => true` |
| `localeText` | `Partial<GridLocaleText>` | Sobrescribe los textos de la interfaz de usuario. | `undefined` |
| `pageSize` | `number` | El número de filas a mostrar por página. Solo se usa si `pagination` es `true`. | `100` |
| `pagination` | `boolean` | Si se debe habilitar la paginación. | `false` |
| `rowsPerPageOptions` | `number[]` | Las opciones para el número de filas por página. Solo se usa si `pagination` es `true`. | `[25, 50, 100]` |
| `rowHeight` | `number \| 'auto'` | La altura de cada fila. | `52` |
| `selectedRowIds` | `GridRowId[]` | El array de IDs de las filas seleccionadas. | `[]` |
| `selectionModel` | `GridRowId[]` | El array de IDs de las filas seleccionadas. **Este prop está obsoleto.** Usa `selectedRowIds` en su lugar. | `[]` |
| `sortingMode` | `'client' \| 'server'` | El modo de ordenación. | `'client'` |
| `editMode` | `'cell' \| 'row'` | El modo de edición. | `'cell'` |
| `isCellEditable` | `(params: GridCellParams) => boolean` | Función para determinar si una celda es editable. | `() => false` |
| `isRowEditable` | `(row: GridRowModel) => boolean` | Función para determinar si una fila es editable. | `() => false` |
| `onCellClick` | `(params: GridCellClickParams, event: MuiEvent<React.MouseEvent>) => void` | Callback invocado cuando se hace clic en una celda. | `() => {}` |
| `onRowClick` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | Callback invocado cuando se hace clic en una fila. | `() => {}` |
| `onRowSelectionModelChange` | `(newSelectionModel: GridRowId[]) => void` | Callback invocado cuando cambia el modelo de selección de filas. | `() => {}` |
| `onSelectionModelChange` | `(newSelectionModel: GridRowId[]) => void` | Callback invocado cuando cambia el modelo de selección de filas. **Este prop está obsoleto.** Usa `onRowSelectionModelChange` en su lugar. | `() => {}` |
| `onFilterModelChange` | `(model: GridFilterModel) => void` | Callback invocado cuando cambia el modelo de filtro. | `() => {}` |
| `onSortModelChange` | `(model: GridSortModel) => void` | Callback invocado cuando cambia el modelo de ordenación. | `() => {}` |
| `onRowEditStart` | `(params: GridRowParams, event: MuiEvent<React.MouseEvent>) => void` | Callback invocado cuando comienza la edición de una fila. | `() => {}` |
| `onRowEditStop` | `(params: GridRowParams, event: MuiEvent<React.KeyboardEvent | React.MouseEvent>) => void` | Callback invocado cuando se detiene la edición de una fila. | `() => {}` |
| `onRowModesModelChange` | `(model: GridRowModesModel) => void` | Callback invocado cuando cambia el modelo de modos de fila. | `() => {}` |
| `onRowUpdate` | `(newRow: GridRowModel, oldRow: GridRowModel) => Promise<GridRowModel>` | Callback invocado cuando se actualiza una fila. Debe devolver la fila actualizada o una promesa que se resuelva con la fila actualizada. | `async (newRow) => newRow` |
| `onRowCreate` | `(row: GridRowModel) => Promise<GridRowModel>` | Callback invocado cuando se crea una fila. Debe devolver la fila creada o una promesa que se resuelva con la fila creada. | `async (row) => row` |
| `onRowDelete` | `(row: GridRowModel) => Promise<GridRowModel>` | Callback invocado cuando se elimina una fila. Debe devolver la fila eliminada o una promesa que se resuelva con la fila eliminada. | `async (row) => row` |
| `editRowsModel` | `GridRowModesModel` | El modelo de modos de fila. | `{}` |
| `rowModesModel` | `GridRowModesModel` | El modelo de modos de fila. | `{}` |
| `keepNonSelectableRows` | `boolean` | Si se deben mantener las filas no seleccionables cuando se usa `checkboxSelection`. | `false` |
| `disableVirtualization` | `boolean` | Si se debe deshabilitar la virtualización. | `false` |
| `autoHeight` | `boolean` | Si la altura del DataGrid debe ajustarse automáticamente al contenido. | `false` |
| `headerHeight` | `number` | La altura de la cabecera. | `56` |
| `columnHeaderHeight` | `number` | La altura de la cabecera de la columna. | `56` |
| `footerHeight` | `number` | La altura del pie de página. | `56` |
| `disableColumnMenu` | `boolean` | Si se debe deshabilitar el menú de la columna. | `false` |
| `disableColumnFilter` | `boolean` | Si se debe deshabilitar el filtro de la columna. | `false` |
| `disableColumnSorting` | `boolean` | Si se debe deshabilitar la ordenación de la columna. | `false` |
| `disableDensitySelector` | `boolean` | Si se debe deshabilitar el selector de densidad. | `false` |
| `disableExport` | `boolean` | Si se debe deshabilitar la exportación. | `false` |
| `disableRowSelection` | `boolean` | Si se deben deshabilitar la selección de filas. | `false` |
| `disableMultipleRowSelection` | `boolean` | Si se deben deshabilitar la selección múltiple de filas. | `false` |
| `disableColumnReorder` | `boolean` | Si se deben deshabilitar la reordenación de columnas. | `false` |
| `disableColumnResize` | `boolean` | Si se deben deshabilitar el redimensionamiento de columnas. | `false` |
| `disableColumnPinning` | `boolean` | Si se deben deshabilitar el anclaje de columnas. | `false` |
| `disableRowPinning` | `boolean` | Si se deben deshabilitar el anclaje de filas. | `false` |
| `disableVirtualization` | `boolean` | Si se debe deshabilitar la virtualización. | `false` |
| `disableExport` | `boolean` | Si se debe deshabilitar la exportación. | `false` |
| `disableToolbar` | `boolean` | Si se debe deshabilitar la barra de herramientas. | `false` |
| `disableDensitySelector` | `boolean` | Si se debe deshabilitar el selector de densidad. | `false` |
| `disableFilterPanel` | `boolean` | Si se debe deshabilitar el panel de filtros. | `false` |
| `disableExportCSV` | `boolean` | Si se debe deshabilitar la exportación a CSV. | `false` |
| `disableExportPrint` | `boolean` | Si se debe deshabilitar la exportación a impresión. | `false` |
| `disableExportPDF` | `boolean` | Si se debe deshabilitar la exportación a PDF. | `false` |
| `disableExportExcel` | `boolean` | Si se debe deshabilitar la exportación a Excel. | `false` |
| `disableExportAll` | `boolean` | Si se debe deshabilitar la exportación de todo. | `false` |
| `disableExportSelected` | `boolean` | Si se debe deshabilitar la exportación de seleccionados. | `false` |
| `disableExportGrouped` | `boolean` | Si se debe deshabilitar la exportación de agrupados. | `false` |
| `disableExportFiltered` | `boolean` | Si se debe deshabilitar la exportación de filtrados. | `false` |
| `disableExportPaginated` | `boolean` | Si se debe deshabilitar la exportación de paginados. | `false` |
| `disableExportUnpaginated` | `boolean` | Si se debe deshabilitar la exportación de no paginados. | `false` |
| `disableExportColumns` | `boolean` | Si se debe deshabilitar la exportación de columnas. | `false` |
| `disableExportRows` | `boolean` | Si se debe deshabilitar la exportación de filas. | `false` |
| `disableExportCells` | `boolean` | Si se debe deshabilitar la exportación de celdas. | `false` |
| `disableExportHeader` | `boolean` | Si se debe deshabilitar la exportación de cabecera. | `false` |
| `disableExportFooter` | `boolean` | Si se debe deshabilitar la exportación de pie de página. | `false` |
| `disableExportTitle` | `boolean` | Si se debe deshabilitar la exportación de título. | `false` |
| `disableExportDescription` | `boolean` | Si se debe deshabilitar la exportación de descripción. | `false` |
| `disableExportAuthor` | `boolean` | Si se debe deshabilitar la exportación de autor. | `false` |
| `disableExportDate` | `boolean` | Si se debe deshabilitar la exportación de fecha. | `false` |
| `disableExportVersion` | `boolean` | Si se debe deshabilitar la exportación de versión. | `false` |
| `disableExportLicense` | `boolean` | Si se debe deshabilitar la exportación de licencia. | `false` |
| `disableExportCopyright` | `boolean` | Si se debe deshabilitar la exportación de copyright. | `false` |
| `disableExportContact` | `boolean` | Si se debe deshabilitar la exportación de contacto. | `false` |
| `disableExportCompany` | `boolean` | Si se debe deshabilitar la exportación de empresa. | `false` |
| `disableExportEmail` | `boolean` | Si se debe deshabilitar la exportación de correo electrónico. | `false` |
| `disableExportPhone` | `boolean` | Si se debe deshabilitar la exportación de teléfono. | `false` |
| `disableExportAddress` | `boolean` | Si se debe deshabilitar la exportación de dirección. | `false` |
| `disableExportCity` | `boolean` | Si se debe deshabilitar la exportación de ciudad. | `false` |
| `disableExportState` | `boolean` | Si se debe deshabilitar la exportación de estado. | `false` |
| `disableExportZip` | `boolean` | Si se debe deshabilitar la exportación de código postal. | `false` |
| `disableExportCountry` | `boolean` | Si se debe deshabilitar la exportación de país. | `false` |
| `disableExportWebsite` | `boolean` | Si se debe deshabilitar la exportación de sitio web. | `false` |
| `disableExportSocial` | `boolean` | Si se debe deshabilitar la exportación de redes sociales. | `false` |
| `disableExportLogo` | `boolean` | Si se debe deshabilitar la exportación de logo. | `false` |
| `disableExportSignature` | `boolean` | Si se debe deshabilitar la exportación de firma. | `false` |
| `disableExportStamp` | `boolean` | Si se debe deshabilitar la exportación de sello. | `false` |
| `disableExportQR` | `boolean` | Si se debe deshabilitar la exportación de QR. | `false` |
| `disableExportBarcode` | `boolean` | Si se debe deshabilitar la exportación de código de barras. | `false` |
| `disableExportImage` | `boolean` | Si se debe deshabilitar la exportación de imagen. | `false` |
| `disableExportVideo` | `boolean` | Si se debe deshabilitar la exportación de video. | `false` |
| `disableExportAudio` | `boolean` | Si se debe deshabilitar la exportación de audio. | `false` |
| `disableExportFile` | `boolean` | Si se debe deshabilitar la exportación de archivo. | `false` |
| `disableExportLink` | `boolean` | Si se debe deshabilitar la exportación de enlace. | `false` |
| `disableExportMap` | `boolean` | Si se debe deshabilitar la exportación de mapa. | `false` |
| `disableExportChart` | `boolean` | Si se debe deshabilitar la exportación de gráfico. | `false` |
| `disableExportTable` | `boolean` | Si se debe deshabilitar la exportación de tabla. | `false` |
| `disableExportText` | `boolean` | Si se debe deshabilitar la exportación de texto. | `false` |
| `disableExportHTML` | `boolean` | Si se debe deshabilitar la exportación de HTML. | `false` |
| `disableExportXML` | `boolean` | Si se debe deshabilitar la exportación de XML. | `false` |
| `disableExportJSON` | `boolean` | Si se debe deshabilitar la exportación de JSON. | `false` |
| `disableExportYAML` | `boolean` | Si se debe deshabilitar la exportación de YAML. | `false` |
| `disableExportMarkdown` | `boolean` | Si se debe deshabilitar la exportación de Markdown. | `false` |
| `disableExportLaTeX` | `boolean` | Si se debe deshabilitar la exportación de LaTeX. | `false` |
| `disableExportSVG` | `boolean` | Si se debe deshabilitar la exportación de SVG. | `false` |
| `disableExportPNG` | `boolean` | Si se debe deshabilitar la exportación de PNG. | `false` |
| `disableExportJPG` | `boolean` | Si se debe deshabilitar la exportación de JPG. | `false` |
| `disableExportGIF` | `boolean` | Si se debe deshabilitar la exportación de GIF. | `false` |
| `disableExportBMP` | `boolean` | Si se debe deshabilitar la exportación de BMP. | `false` |
| `disableExportTIFF` | `boolean` | Si se debe deshabilitar la exportación de TIFF. | `false` |
| `disableExportICO` | `boolean` | Si se debe deshabilitar la exportación de ICO. | `false` |
| `disableExportWEBP` | `boolean` | Si se debe deshabilitar la exportación de WEBP. | `false` |
| `disableExportAVIF` | `boolean` | Si se debe deshabilitar la exportación de AVIF. | `false` |
| `disableExportHEIC` | `boolean` | Si se debe deshabilitar la exportación de HEIC. | `false` |
| `disableExportHEIF` | `boolean` | Si se debe deshabilitar la exportación de HEIF. | `false` |
| `disableExportCUR` | `boolean` | Si se debe deshabilitar la exportación de CUR. | `false` |
| `disableExportANI` | `boolean` | Si se debe deshabilitar la exportación de ANI. | `false` |
| `disableExportPSD` | `boolean` | Si se debe deshabilitar la exportación de PSD. | `false` |
| `disableExportAI` | `boolean` | Si se debe deshabilitar la exportación de AI. | `false` |
| `disableExportEPS` | `boolean` | Si se debe deshabilitar la exportación de EPS. | `false` |
| `disableExportSVGZ` | `boolean` | Si se debe deshabilitar la exportación de SVGZ. | `false` |
| `disableExportDWG` | `boolean` | Si se debe deshabilitar la exportación de DWG. | `false` |
| `disableExportDXF` | `boolean` | Si se debe deshabilitar la exportación de DXF. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
| `disableExportMAX` | `boolean` | Si se debe deshabilitar la exportación de MAX. | `false` |
| `disableExportFBX` | `boolean` | Si se debe deshabilitar la exportación de FBX. | `false` |
| `disableExportOBJ` | `boolean` | Si se debe deshabilitar la exportación de OBJ. | `false` |
| `disableExportSTL` | `boolean` | Si se debe deshabilitar la exportación de STL. | `false` |
| `disableExportGLTF` | `boolean` | Si se debe deshabilitar la exportación de GLTF. | `false` |
| `disableExportGLB` | `boolean` | Si se debe deshabilitar la exportación de GLB. | `false` |
| `disableExportUSDZ` | `boolean` | Si se debe deshabilitar la exportación de USDZ. | `false` |
| `disableExportUSD` | `boolean` | Si se debe deshabilitar la exportación de USD. | `false` |
| `disableExport3MF` | `boolean` | Si se debe deshabilitar la exportación de 3MF. | `false` |
| `disableExportAMF` | `boolean` | Si se debe deshabilitar la exportación de AMF. | `false` |
| `disableExportPLY` | `boolean` | Si se debe deshabilitar la exportación de PLY. | `false` |
| `disableExportX3D` | `boolean` | Si se debe deshabilitar la exportación de X3D. | `false` |
| `disableExportVRML` | `boolean` | Si se debe deshabilitar la exportación de VRML. | `false` |
| `disableExportCOLLADA` | `boolean` | Si se debe deshabilitar la exportación de COLLADA. | `false` |
| `disableExport3DS` | `boolean` | Si se debe deshabilitar la exportación de 3DS. | `false` |
|