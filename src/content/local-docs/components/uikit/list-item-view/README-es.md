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

El componente `Table` es un contenedor para la tabla.

GRAVITY_TRANSLATION_BLOCK_4_END

#### Props

GRAVITY_TRANSLATION_BLOCK_5_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido de la tabla. Debe ser un `Table.Head`, `Table.Body` y opcionalmente `Table.Caption`. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al elemento raíz de la tabla. | `undefined` |
| `density` | `'compact' | 'default' | 'spacious'` | La densidad de la tabla. Controla el espaciado vertical. | `'default'` |
| `footer` | `React.ReactNode` | Contenido para el pie de página de la tabla. | `undefined` |
| `header` | `React.ReactNode` | Contenido para el encabezado de la tabla. | `undefined` |
| `id` | `string` | El atributo `id` para el elemento `<table>`. | `undefined` |
| `stickyFooter` | `boolean` | Si el pie de página debe ser fijo. | `false` |
| `stickyHeader` | `boolean` | Si el encabezado debe ser fijo. | `false` |

GRAVITY_TRANSLATION_BLOCK_6_END

El resto de las props llegan al elemento raíz de la fila: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_7_END

### `Table.Head`

GRAVITY_TRANSLATION_BLOCK_8_END

El componente `Table.Head` es un contenedor para el encabezado de la tabla.

GRAVITY_TRANSLATION_BLOCK_9_END

#### Props

GRAVITY_TRANSLATION_BLOCK_10_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido del encabezado de la tabla. Debe ser un `Table.Row`. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al elemento `<thead>`. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_11_END

### `Table.Body`

GRAVITY_TRANSLATION_BLOCK_12_END

El componente `Table.Body` es un contenedor para el cuerpo de la tabla.

GRAVITY_TRANSLATION_BLOCK_13_END

#### Props

GRAVITY_TRANSLATION_BLOCK_14_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido del cuerpo de la tabla. Debe ser uno o más `Table.Row`. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al elemento `<tbody>`. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_15_END

### `Table.Row`

GRAVITY_TRANSLATION_BLOCK_16_END

El componente `Table.Row` es un contenedor para una fila de la tabla.

GRAVITY_TRANSLATION_BLOCK_17_END

#### Props

GRAVITY_TRANSLATION_BLOCK_18_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido de la fila de la tabla. Debe ser uno o más `Table.Cell` o `Table.HeaderCell`. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al elemento `<tr>`. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_19_END

El resto de las props llegan al elemento raíz de la fila: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_20_END

### `Table.HeaderCell`

GRAVITY_TRANSLATION_BLOCK_21_END

El componente `Table.HeaderCell` es un contenedor para una celda de encabezado de la tabla.

GRAVITY_TRANSLATION_BLOCK_22_END

#### Props

GRAVITY_TRANSLATION_BLOCK_23_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido de la celda de encabezado de la tabla. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al elemento `<th>`. | `undefined` |
| `scope` | `'col' | 'row'` | El atributo `scope` para la celda de encabezado. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_24_END

El resto de las props llegan al elemento raíz de la celda: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_25_END

### `Table.Cell`

GRAVITY_TRANSLATION_BLOCK_26_END

El componente `Table.Cell` es un contenedor para una celda de la tabla.

GRAVITY_TRANSLATION_BLOCK_27_END

#### Props

GRAVITY_TRANSLATION_BLOCK_28_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido de la celda de la tabla. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al elemento `<td>`. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_29_END

El resto de las props llegan al elemento raíz de la celda: `role`, `id`, `tabIndex`, `aria-*`, `data-*`, los manejadores del puntero y del teclado.

GRAVITY_TRANSLATION_BLOCK_30_END

### `Table.Caption`

GRAVITY_TRANSLATION_BLOCK_31_END

El componente `Table.Caption` es un contenedor para el pie de página de la tabla.

GRAVITY_TRANSLATION_BLOCK_32_END

#### Props

GRAVITY_TRANSLATION_BLOCK_33_END

| Prop | Tipo | Descripción | Valor predeterminado |
|---|---|---|---|
| `children` | `React.ReactNode` | El contenido del pie de página de la tabla. | `undefined` |
| `className` | `string` | Clases CSS adicionales para aplicar al elemento `<caption>`. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_34_END

## Ejemplos

GRAVITY_TRANSLATION_BLOCK_35_END

### Tabla básica

GRAVITY_TRANSLATION_BLOCK_36_END

```jsx
import { Table } from '@your-ui/table';

const BasicTable = () => (
  <Table>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Encabezado 1</Table.HeaderCell>
        <Table.HeaderCell>Encabezado 2</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>Celda 1.1</Table.Cell>
        <Table.Cell>Celda 1.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 2.1</Table.Cell>
        <Table.Cell>Celda 2.2</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
);
```

GRAVITY_TRANSLATION_BLOCK_37_END

### Tabla con pie de página

GRAVITY_TRANSLATION_BLOCK_38_END

```jsx
import { Table } from '@your-ui/table';

const TableWithFooter = () => (
  <Table footer={<div>Pie de página de la tabla</div>}>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Encabezado 1</Table.HeaderCell>
        <Table.HeaderCell>Encabezado 2</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>Celda 1.1</Table.Cell>
        <Table.Cell>Celda 1.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 2.1</Table.Cell>
        <Table.Cell>Celda 2.2</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
);
```

GRAVITY_TRANSLATION_BLOCK_39_END

### Tabla con pie de página fijo

GRAVITY_TRANSLATION_BLOCK_40_END

```jsx
import { Table } from '@your-ui/table';

const StickyFooterTable = () => (
  <Table stickyFooter footer={<div>Pie de página fijo de la tabla</div>}>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Encabezado 1</Table.HeaderCell>
        <Table.HeaderCell>Encabezado 2</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>Celda 1.1</Table.Cell>
        <Table.Cell>Celda 1.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 2.1</Table.Cell>
        <Table.Cell>Celda 2.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 3.1</Table.Cell>
        <Table.Cell>Celda 3.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 4.1</Table.Cell>
        <Table.Cell>Celda 4.2</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
);
```

GRAVITY_TRANSLATION_BLOCK_41_END

### Tabla con encabezado fijo

GRAVITY_TRANSLATION_BLOCK_42_END

```jsx
import { Table } from '@your-ui/table';

const StickyHeaderTable = () => (
  <Table stickyHeader>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Encabezado 1</Table.HeaderCell>
        <Table.HeaderCell>Encabezado 2</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>Celda 1.1</Table.Cell>
        <Table.Cell>Celda 1.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 2.1</Table.Cell>
        <Table.Cell>Celda 2.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 3.1</Table.Cell>
        <Table.Cell>Celda 3.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 4.1</Table.Cell>
        <Table.Cell>Celda 4.2</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
);
```

GRAVITY_TRANSLATION_BLOCK_43_END

### Tabla con pie de página y encabezado fijos

GRAVITY_TRANSLATION_BLOCK_44_END

```jsx
import { Table } from '@your-ui/table';

const StickyHeaderAndFooterTable = () => (
  <Table stickyHeader stickyFooter footer={<div>Pie de página fijo</div>}>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Encabezado 1</Table.HeaderCell>
        <Table.HeaderCell>Encabezado 2</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>Celda 1.1</Table.Cell>
        <Table.Cell>Celda 1.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 2.1</Table.Cell>
        <Table.Cell>Celda 2.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 3.1</Table.Cell>
        <Table.Cell>Celda 3.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 4.1</Table.Cell>
        <Table.Cell>Celda 4.2</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
);
```

GRAVITY_TRANSLATION_BLOCK_45_END

### Tabla con pie de página

GRAVITY_TRANSLATION_BLOCK_46_END

```jsx
import { Table } from '@your-ui/table';

const TableWithCaption = () => (
  <Table caption="Este es el pie de página de la tabla">
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Encabezado 1</Table.HeaderCell>
        <Table.HeaderCell>Encabezado 2</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>Celda 1.1</Table.Cell>
        <Table.Cell>Celda 1.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 2.1</Table.Cell>
        <Table.Cell>Celda 2.2</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
);
```

GRAVITY_TRANSLATION_BLOCK_47_END

### Tabla con densidad compacta

GRAVITY_TRANSLATION_BLOCK_48_END

```jsx
import { Table } from '@your-ui/table';

const CompactTable = () => (
  <Table density="compact">
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Encabezado 1</Table.HeaderCell>
        <Table.HeaderCell>Encabezado 2</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>Celda 1.1</Table.Cell>
        <Table.Cell>Celda 1.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 2.1</Table.Cell>
        <Table.Cell>Celda 2.2</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
);
```

GRAVITY_TRANSLATION_BLOCK_49_END

### Tabla con densidad espaciosa

GRAVITY_TRANSLATION_BLOCK_50_END

```jsx
import { Table } from '@your-ui/table';

const SpaciousTable = () => (
  <Table density="spacious">
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Encabezado 1</Table.HeaderCell>
        <Table.HeaderCell>Encabezado 2</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>Celda 1.1</Table.Cell>
        <Table.Cell>Celda 1.2</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Celda 2.1</Table.Cell>
        <Table.Cell>Celda 2.2</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
);
```

GRAVITY_TRANSLATION_BLOCK_51_END