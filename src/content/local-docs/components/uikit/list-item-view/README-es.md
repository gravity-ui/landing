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
  a sí misma en `:hover`; `hovered={false}` suprime eso, que es lo que hace una lista mientras se
  está arrastrando;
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
| collapsible      | Si la fila tiene el conmutador de su rama                                                |               `boolean`                |         |
| collapsed        | Si la rama de la fila está colapsada                                                  |               `boolean`                |         |
| onCollapseChange | El manejador del conmutador (un clic en la fila sin `onClick` también alterna la rama) |     `(collapsed: boolean) => void`     |         |
| nestedLevel      | La profundidad de la fila en un árbol: la sangría delante de ella                                   |                `number`                |   `0`   |
| onClick          | El manejador de un clic en la fila (un clic en un descendiente enfocable no es uno)            | `React.MouseEventHandler<HTMLElement>` |         |
| component        | El elemento que se renderiza como la fila                                                          |          `React.ElementType`           | `'div'` |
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

### `Table`

GRAVITY_TRANSLATION_BLOCK_3_END

El componente `Table` se utiliza para mostrar datos en un formato tabular.

GRAVITY_TRANSLATION_BLOCK_4_END

#### Props

GRAVITY_TRANSLATION_BLOCK_5_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido de la tabla, que generalmente son componentes `Table.Head`, `Table.Body` y `Table.Row`. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al elemento raíz de la tabla. | `''` |
| `component` | `React.ElementType` | El componente HTML subyacente para usar para el elemento raíz de la tabla. | `'table'` |
| `sx` | `SystemProps` | Permite la personalización de estilos a través de objetos de sistema de estilos. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_6_END

El resto de las props llegan al elemento raíz de la fila: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_7_END

### `Table.Head`

GRAVITY_TRANSLATION_BLOCK_8_END

El componente `Table.Head` se utiliza para renderizar la sección de encabezado de una tabla.

GRAVITY_TRANSLATION_BLOCK_9_END

#### Props

GRAVITY_TRANSLATION_BLOCK_10_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido del encabezado de la tabla, que generalmente son componentes `Table.Row`. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al elemento `thead`. | `''` |
| `component` | `React.ElementType` | El componente HTML subyacente para usar para el elemento `thead`. | `'thead'` |
| `sx` | `SystemProps` | Permite la personalización de estilos a través de objetos de sistema de estilos. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_11_END

El resto de las props llegan al elemento `thead`: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_12_END

### `Table.Body`

GRAVITY_TRANSLATION_BLOCK_13_END

El componente `Table.Body` se utiliza para renderizar la sección del cuerpo de una tabla.

GRAVITY_TRANSLATION_BLOCK_14_END

#### Props

GRAVITY_TRANSLATION_BLOCK_15_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido del cuerpo de la tabla, que generalmente son componentes `Table.Row`. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al elemento `tbody`. | `''` |
| `component` | `React.ElementType` | El componente HTML subyacente para usar para el elemento `tbody`. | `'tbody'` |
| `sx` | `SystemProps` | Permite la personalización de estilos a través de objetos de sistema de estilos. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_16_END

El resto de las props llegan al elemento `tbody`: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_17_END

### `Table.Row`

GRAVITY_TRANSLATION_BLOCK_18_END

El componente `Table.Row` se utiliza para renderizar una fila dentro de una tabla.

GRAVITY_TRANSLATION_BLOCK_19_END

#### Props

GRAVITY_TRANSLATION_BLOCK_20_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido de la fila de la tabla, que generalmente son componentes `Table.Cell`. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al elemento `tr`. | `''` |
| `component` | `React.ElementType` | El componente HTML subyacente para usar para el elemento `tr`. | `'tr'` |
| `sx` | `SystemProps` | Permite la personalización de estilos a través de objetos de sistema de estilos. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_21_END

El resto de las props llegan al elemento `tr`: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_22_END

### `Table.Cell`

GRAVITY_TRANSLATION_BLOCK_23_END

El componente `Table.Cell` se utiliza para renderizar una celda dentro de una fila de tabla.

GRAVITY_TRANSLATION_BLOCK_24_END

#### Props

GRAVITY_TRANSLATION_BLOCK_25_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido de la celda de la tabla. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al elemento `td` o `th`. | `''` |
| `component` | `React.ElementType` | El componente HTML subyacente para usar para el elemento `td` o `th`. | `'td'` |
| `sx` | `SystemProps` | Permite la personalización de estilos a través de objetos de sistema de estilos. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_26_END

El resto de las props llegan al elemento `td` o `th`: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_27_END

### `Table.Pagination`

GRAVITY_TRANSLATION_BLOCK_28_END

El componente `Table.Pagination` se utiliza para añadir controles de paginación a una tabla.

GRAVITY_TRANSLATION_BLOCK_29_END

#### Props

GRAVITY_TRANSLATION_BLOCK_30_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `count` | `number` | El número total de páginas. | `0` |
| `defaultPage` | `number` | La página predeterminada seleccionada. | `1` |
| `disabled` | `boolean` | Si la paginación está deshabilitada. | `false` |
| `hideNextButton` | `boolean` | Si se debe ocultar el botón "Siguiente". | `false` |
| `hidePrevButton` | `boolean` | Si se debe ocultar el botón "Anterior". | `false` |
| `onChangePage` | `(event: React.ChangeEvent<unknown>, page: number) => void` | Función de callback que se llama cuando cambia la página. | `() => {}` |
| `page` | `number` | La página actualmente seleccionada. | `0` |
| `rowsPerPage` | `number` | El número de filas por página. | `10` |
| `sx` | `SystemProps` | Permite la personalización de estilos a través de objetos de sistema de estilos. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_31_END

### `Table.Toolbar`

GRAVITY_TRANSLATION_BLOCK_32_END

El componente `Table.Toolbar` se utiliza para añadir una barra de herramientas a una tabla, que puede contener acciones como búsqueda, filtrado o selección de columnas.

GRAVITY_TRANSLATION_BLOCK_33_END

#### Props

GRAVITY_TRANSLATION_BLOCK_34_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido de la barra de herramientas de la tabla. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al elemento de la barra de herramientas. | `''` |
| `component` | `React.ElementType` | El componente HTML subyacente para usar para el elemento de la barra de herramientas. | `'div'` |
| `sx` | `SystemProps` | Permite la personalización de estilos a través de objetos de sistema de estilos. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_35_END

El resto de las props llegan al elemento de la barra de herramientas: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_36_END

### `Table.FilterButton`

GRAVITY_TRANSLATION_BLOCK_37_END

El componente `Table.FilterButton` se utiliza para añadir un botón de filtro a la barra de herramientas de la tabla.

GRAVITY_TRANSLATION_BLOCK_38_END

#### Props

GRAVITY_TRANSLATION_BLOCK_39_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido del botón de filtro. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al botón de filtro. | `''` |
| `component` | `React.ElementType` | El componente HTML subyacente para usar para el botón de filtro. | `'button'` |
| `sx` | `SystemProps` | Permite la personalización de estilos a través de objetos de sistema de estilos. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_40_END

El resto de las props llegan al elemento del botón de filtro: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_41_END

### `Table.SearchField`

GRAVITY_TRANSLATION_BLOCK_42_END

El componente `Table.SearchField` se utiliza para añadir un campo de búsqueda a la barra de herramientas de la tabla.

GRAVITY_TRANSLATION_BLOCK_43_END

#### Props

GRAVITY_TRANSLATION_BLOCK_44_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `className` | `string` | Clases CSS adicionales para aplicar al campo de búsqueda. | `''` |
| `component` | `React.ElementType` | El componente HTML subyacente para usar para el campo de búsqueda. | `'input'` |
| `onChange` | `(event: React.ChangeEvent<HTMLInputElement>) => void` | Función de callback que se llama cuando cambia el valor del campo de búsqueda. | `() => {}` |
| `placeholder` | `string` | El texto de marcador de posición para el campo de búsqueda. | `''` |
| `sx` | `SystemProps` | Permite la personalización de estilos a través de objetos de sistema de estilos. | `undefined` |
| `value` | `string` | El valor actual del campo de búsqueda. | `''` |

GRAVITY_TRANSLATION_BLOCK_45_END

El resto de las props llegan al elemento del campo de búsqueda: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_46_END

### `Table.ColumnSelector`

GRAVITY_TRANSLATION_BLOCK_47_END

El componente `Table.ColumnSelector` se utiliza para añadir un selector de columnas a la barra de herramientas de la tabla, lo que permite a los usuarios mostrar u ocultar columnas.

GRAVITY_TRANSLATION_BLOCK_48_END

#### Props

GRAVITY_TRANSLATION_BLOCK_49_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `columns` | `Array<{ id: string; label: string; }>` | Una matriz de objetos de columna, cada uno con un `id` y una `label`. | `[]` |
| `onChange` | `(selectedColumns: string[]) => void` | Función de callback que se llama cuando cambia la selección de columnas. | `() => {}` |
| `selectedColumns` | `string[]` | Una matriz de los `id` de las columnas seleccionadas actualmente. | `[]` |
| `sx` | `SystemProps` | Permite la personalización de estilos a través de objetos de sistema de estilos. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_50_END

## Uso

GRAVITY_TRANSLATION_BLOCK_51_END

Aquí tienes un ejemplo de cómo utilizar el componente `Table`:

GRAVITY_TRANSLATION_BLOCK_52_END

```jsx
import { Table } from '@your-ui-library/components';

const data = [
  { id: 1, name: 'John Doe', age: 30, city: 'New York' },
  { id: 2, name: 'Jane Smith', age: 25, city: 'Los Angeles' },
  { id: 3, name: 'Peter Jones', age: 40, city: 'Chicago' },
];

function MyTable() {
  return (
    <Table>
      <Table.Head>
        <Table.Row>
          <Table.Cell>Name</Table.Cell>
          <Table.Cell>Age</Table.Cell>
          <Table.Cell>City</Table.Cell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {data.map((row) => (
          <Table.Row key={row.id}>
            <Table.Cell>{row.name}</Table.Cell>
            <Table.Cell>{row.age}</Table.Cell>
            <Table.Cell>{row.city}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_53_END

### Con paginación

GRAVITY_TRANSLATION_BLOCK_54_END

```jsx
import { Table, TablePagination } from '@your-ui-library/components';
import React, { useState } from 'react';

const data = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `Name ${i + 1}`,
  age: 20 + i,
  city: `City ${i + 1}`,
}));

function PaginatedTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const startIndex = page * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedData = data.slice(startIndex, endIndex);

  return (
    <>
      <Table>
        <Table.Head>
          <Table.Row>
            <Table.Cell>Name</Table.Cell>
            <Table.Cell>Age</Table.Cell>
            <Table.Cell>City</Table.Cell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {paginatedData.map((row) => (
            <Table.Row key={row.id}>
              <Table.Cell>{row.name}</Table.Cell>
              <Table.Cell>{row.age}</Table.Cell>
              <Table.Cell>{row.city}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
      <TablePagination
        count={data.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_55_END

### Con barra de herramientas

GRAVITY_TRANSLATION_BLOCK_56_END

```jsx
import { Table, TableToolbar, TableFilterButton, TableSearchField, TableColumnSelector } from '@your-ui-library/components';
import React, { useState } from 'react';

const data = [
  { id: 1, name: 'John Doe', age: 30, city: 'New York' },
  { id: 2, name: 'Jane Smith', age: 25, city: 'Los Angeles' },
  { id: 3, name: 'Peter Jones', age: 40, city: 'Chicago' },
];

const columns = [
  { id: 'name', label: 'Name' },
  { id: 'age', label: 'Age' },
  { id: 'city', label: 'City' },
];

function TableWithToolbar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedColumns, setSelectedColumns] = useState(['name', 'age', 'city']);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleColumnChange = (newSelectedColumns) => {
    setSelectedColumns(newSelectedColumns);
  };

  const filteredData = data.filter((row) =>
    row.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const visibleColumns = columns.filter(col => selectedColumns.includes(col.id));

  return (
    <>
      <TableToolbar>
        <TableFilterButton />
        <TableSearchField
          placeholder="Search..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <TableColumnSelector
          columns={columns}
          selectedColumns={selectedColumns}
          onChange={handleColumnChange}
        />
      </TableToolbar>
      <Table>
        <Table.Head>
          <Table.Row>
            {visibleColumns.map((col) => (
              <Table.Cell key={col.id}>{col.label}</Table.Cell>
            ))}
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {filteredData.map((row) => (
            <Table.Row key={row.id}>
              {visibleColumns.map((col) => (
                <Table.Cell key={col.id}>{row[col.id]}</Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_57_END