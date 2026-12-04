`ListItemView` est la vue d'une ligne de liste : elle agence le contenu d'une ligne — l'icône, la
description, le contenu final — et dessine les états que son propriétaire lui transmet.

```tsx
import {ListItemView} from '@gravity-ui/uikit';
```

Le [List](../List/README.md) dessine ses lignes avec cette vue et l'expose sous le nom de `List.ItemView`, avec
uniquement les props de la mise en page. Utilisez `ListItemView` lui-même pour construire une ligne en dehors d'une liste — une
ligne d'un menu personnalisé, un élément d'un arbre — ou lorsqu'une ligne a besoin des props d'imbrication et de
repliement qu'une liste ne transmet pas.

- [Utilisation de base](#basic-usage)
- [Tailles](#sizes)
- [Slots](#slots)
- [États](#states)
- [Sélection](#selection)
- [Imbrication et repliement](#nesting-and-collapsing)
- [Poignée de glisser-déposer](#drag-handle)
- [Autre élément](#another-element)
- [API CSS](#css-api)
- [Propriétés](#properties)

## Utilisation de base

La vue est un élément de type bloc aussi large que son conteneur : la largeur d'une ligne est la largeur de la liste
qui l'entoure.

```tsx
import {Envelope} from '@gravity-ui/icons';
import {Icon, ListItemView} from '@gravity-ui/uikit';

function Mailbox() {
  return (
    <ListItemView startContent={<Icon data={Envelope} size={16} />} onClick={openMailbox}>
      Boîte de réception
    </ListItemView>
  );
}
```

<ListItemViewExample />

La vue n'a pas de rôle ARIA propre : une ligne obtient son rôle de la liste à laquelle elle appartient (`option` dans une
liste déroulante, `row` dans une grille), et `role` ainsi que le reste des props DOM atteignent l'élément racine tel qu'il est transmis. À l'intérieur d'une `<List>`, les props proviennent de `getItemProps()`.

## Tailles

La prop `size` définit la densité d'une ligne — `s`, `m`, `l` ou `xl`. Elle détermine la hauteur minimale,
les espacements, le rayon des coins et la taille des contrôles de la ligne ; `xl` passe également le texte en
`body-2`. Les hauteurs correspondent à celles des contrôles — 24, 28, 36 et 44px — et, comme pour les contrôles, les
espacements de bloc proviennent de la hauteur : une seule ligne remplit exactement la ligne, chaque ligne suivante
ajoute sa hauteur de ligne. Les espacements en ligne augmentent avec la taille — 8, 12, 16 et 16px. Une ligne
sans `size` a la hauteur, les espacements et le rayon de `m` avec les contrôles de la vue de base ; à l'intérieur d'une `<List>`, chaque ligne obtient la taille de la liste.

<ListItemViewSizes />

## Slots

Le contenu d'une ligne est ses enfants, et le reste est dans les props : `startContent` pour une icône de tête ou un avatar, `description` pour la deuxième ligne, `endContent` pour ce qui termine la ligne — une étiquette, un raccourci, une action.

<ListItemViewSlots />

```tsx
<ListItemView
  startContent={<Icon data={Star} size={16} />}
  description="Marqué par vous"
  endContent={<Label>3</Label>}
>
  Favoris
</ListItemView>
```

## États

Une ligne affiche quatre états, et chacun d'eux est une prop — la vue ne conserve aucun état propre :

- `active` — le curseur du clavier : une liste le déplace avec les touches fléchées ;
- `hovered` — la surbrillance au survol, forcée par les props. Sans la prop, la ligne se met en surbrillance sur `:hover` ; `hovered={false}` supprime cela, ce qu'une liste fait pendant un glisser-déposer en cours ;
- `disabled` — la ligne est estompée et cesse de réagir au pointeur, y compris à son propre `onClick` ;
- `selected` — voir [Sélection](#selection).

<ListItemViewStates />

## Sélection

`selectionStyle` indique comment une ligne sélectionnée est affichée : `highlight` teinte la ligne, `check` réserve un emplacement pour une coche devant le contenu, `none` n'affiche rien pour indiquer la sélection — pour une ligne qui l'indique dans son propre contenu. La prop n'a pas de valeur par défaut : une ligne `selected` sans elle ressemble à n'importe quelle autre. À l'intérieur d'une `<List>`, la liste choisit elle-même le style — `check` pour une sélection multiple, `highlight` pour une seule.

<ListItemViewSelection />

L'emplacement de la coche est réservé pour chaque ligne d'une liste, sélectionnée ou non, afin que le contenu des lignes ne saute pas lors du changement de sélection.

## Imbrication et repliement

`nestedLevel` décale une ligne en fonction de la profondeur d'un arbre, et `collapsible` donne à une ligne le basculeur de sa branche : `collapsed` est son état et `onCollapseChange` son gestionnaire. Un clic sur la ligne elle-même bascule également la branche, sauf si la ligne a son propre `onClick`.

Le basculeur est une décoration : il porte `aria-hidden` et est hors de l'ordre de tabulation, de sorte que la ligne elle-même est le seul moyen d'accéder à la branche. L'`aria-expanded` de la ligne est à vous de définir.

<ListItemViewNesting />

## Poignée de glisser-déposer

`dragHandle` remplit l'emplacement le plus externe d'une ligne, devant le retrait, le basculeur de repliement et la coche, de sorte que la poignée d'une liste réorganisable reste sur le bord de la ligne, quoi qu'il en soit du reste du contenu de la ligne. La vue ne sait rien du glisser-déposer : les props de la bibliothèque résident sur l'élément que vous passez.

<ListItemViewDragHandle />

```tsx
<ListItemView
  dragHandle={
    <span {...dragHandleProps} aria-label="Glisser pour réorganiser">
      <Icon data={Grip} size={12} />
    </span>
  }
>
  {track.title}
</ListItemView>
```

## Autre élément

`component` rend la ligne comme un autre élément — un lien, un bouton — et `componentProps` sont les props de cet élément : `href`, `type`, les gestionnaires. Avec `isContainer`, la vue ne met en page rien et vous laisse le balisage de la ligne, en conservant les états et l'élément.

<ListItemViewCustomElement />

## API CSS

| Nom                                         | Description                          |
| :------------------------------------------ | :----------------------------------- |
| `--g-list-item-view-min-height`             | La hauteur minimale d'une ligne      |
| `--g-list-item-view-border-radius`          | Le rayon des coins                   |
| `--g-list-item-view-padding-inline`         | Le padding en ligne                  |
| `--g-list-item-view-padding-block`          | Le padding en bloc                   |
| `--g-list-item-view-line-height`            | La hauteur de ligne du contenu       |
| `--g-list-item-view-controls-gap`           | L'espacement entre les slots         |
| `--g-list-item-view-controls-size`          | La taille des contrôles d'une ligne  |
| `--g-list-item-view-controls-border-radius` | Le rayon des coins des contrôles     |
| `--g-list-item-view-controls-icon-size`     | La taille des icônes du contrôle     |
| `--g-list-item-view-spacer-size`            | L'indentation d'un niveau d'imbrication |
| `--g-list-item-view-background-color`       | L'arrière-plan d'une ligne           |
| `--g-list-item-view-background-color-hover` | L'arrière-plan d'une ligne survolée  |
| `--g-list-item-view-text-color`             | La couleur du contenu                |
| `--g-list-item-view-description-color`      | La couleur de la description         |

Les variables s'appliquent à une ligne de toute taille : `size` ne fournit que la géométrie par défaut — la hauteur minimale, le rayon, les paddings et les contrôles — pour une variable qui n'est pas définie. Le padding de bloc par défaut suit la hauteur minimale et la hauteur de ligne ; `--g-list-item-view-padding-block` le fixe. L'en-tête de section d'une liste (`List.SectionHeader`) suit la même hauteur minimale et le même padding en ligne, les variables incluses, de sorte que les lignes et les en-têtes d'une liste conservent un bord.

## Propriétés

| Nom             | Description                                                                                 |                  Type                  | Défaut |
| :-------------- | :------------------------------------------------------------------------------------------ | :------------------------------------: | :-----: |
| children        | Le contenu de la ligne                                                                      |           `React.ReactNode`            |         |
| size            | La densité de la ligne                                                                      |        `'s'` `'m'` `'l'` `'xl'`        |         |
| startContent    | Le contenu de début : une icône, un avatar                                                  |           `React.ReactNode`            |         |
| description     | La deuxième ligne de la ligne                                                                |           `React.ReactNode`            |         |
| endContent      | Le contenu de fin : une étiquette, un raccourci, une action                                 |           `React.ReactNode`            |         |
| dragHandle      | Le contenu du slot le plus externe : la poignée de déplacement d'une ligne réorganisable    |           `React.ReactNode`            |         |
| active          | Le curseur du clavier sur la ligne                                                          |               `boolean`                |         |
| hovered         | La surbrillance au survol, forcée par les props (`false` supprime le `:hover` de la ligne) |               `boolean`                |         |
| disabled        | Si la ligne est désactivée                                                                  |               `boolean`                |         |
| selected        | Si la ligne est sélectionnée                                                                |               `boolean`                |         |
| selectionStyle  | Comment une ligne sélectionnée est affichée                                                 |    `'highlight'` `'check'` `'none'`    |         |
| collapsible     | Si la ligne a le basculeur de sa branche                                                    |               `boolean`                |         |
| collapsed       | Si la branche de la ligne est repliée                                                       |               `boolean`                |         |
| onCollapseChange | Le gestionnaire du basculeur (un clic sur la ligne sans `onClick` bascule également la branche) |     `(collapsed: boolean) => void`     |         |
| nestedLevel     | La profondeur de la ligne dans un arbre : l'indentation devant elle                         |                `number`                |   `0`   |
| onClick         | Le gestionnaire d'un clic sur la ligne (un clic sur un descendant focusable n'en est pas un) | `React.MouseEventHandler<HTMLElement>` |         |
| component       | L'élément sur lequel la ligne est rendu                                                     |          `React.ElementType`           | `'div'` |
| componentProps  | Les props de cet élément                                                                    |   `React.ComponentProps<component>`    |         |
| isContainer     | Rend les enfants tels quels, sans la mise en page des slots                                |               `boolean`                | `false` |
| className       | La classe CSS de la ligne                                                                   |                `string`                |         |
| style           | Le style en ligne de la ligne                                                               |         `React.CSSProperties`          |         |

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_1_END

## `Table`

Le composant `Table` est un wrapper pour le composant `Table` de Material UI. Il offre une expérience de tableau plus riche avec des fonctionnalités telles que la pagination, le tri, le filtrage et la sélection de lignes.

GRAVITY_TRANSLATION_BLOCK_2_END

### Props

Le composant `Table` accepte les props suivantes :

| Nom de la prop | Type | Description | Valeur par défaut | Obligatoire |
|---|---|---|---|---|
| `columns` | `Array<TableColumn>` | Un tableau d'objets décrivant les colonnes du tableau. | `[]` | Oui |
| `data` | `Array<Object>` | Un tableau d'objets représentant les données à afficher dans le tableau. | `[]` | Oui |
| `options` | `TableOptions` | Un objet de configuration pour les fonctionnalités du tableau. | `{}` | Non |
| `components` | `TableComponents` | Un objet pour remplacer les composants par défaut du tableau. | `{}` | Non |
| `getRowId` | `(row: Object) => string | number` | Une fonction pour obtenir un identifiant unique pour chaque ligne. | `(row) => row.id` | Non |
| `onRowClick` | `(row: Object, event: React.MouseEvent) => void` | Une fonction de rappel à appeler lorsqu'une ligne est cliquée. | `undefined` | Non |
| `onSelectionChange` | `(selectedRows: Array<Object>) => void` | Une fonction de rappel à appeler lorsque la sélection des lignes change. | `undefined` | Non |
| `sx` | `SystemStyleObject` | Styles personnalisés à appliquer au composant `Table`. | `undefined` | Non |

GRAVITY_TRANSLATION_BLOCK_3_END

#### `TableColumn`

| Nom de la prop | Type | Description | Valeur par défaut | Obligatoire |
|---|---|---|---|---|
| `field` | `string` | Le nom de la propriété de l'objet de données à afficher dans cette colonne. | `undefined` | Oui |
| `headerName` | `string` | Le nom de l'en-tête de la colonne. | `undefined` | Oui |
| `width` | `number` | La largeur de la colonne en pixels. | `150` | Non |
| `sortable` | `boolean` | Indique si la colonne est triable. | `false` | Non |
| `filterable` | `boolean` | Indique si la colonne est filtrable. | `false` | Non |
| `renderCell` | `(params: GridRenderCellParams) => React.ReactNode` | Une fonction pour personnaliser le rendu des cellules de la colonne. | `undefined` | Non |
| `renderHeader` | `(params: GridHeaderParams) => React.ReactNode` | Une fonction pour personnaliser le rendu de l'en-tête de la colonne. | `undefined` | Non |
| `align` | `'left' | 'center' | 'right'` | L'alignement du contenu de la cellule. | `'left'` | Non |
| `headerAlign` | `'left' | 'center' | 'right'` | L'alignement de l'en-tête de la colonne. | `undefined` | Non |
| `hide` | `boolean` | Indique si la colonne doit être masquée. | `false` | Non |
| `disableColumnMenu` | `boolean` | Indique si le menu de la colonne doit être désactivé. | `false` | Non |
| `description` | `string` | Une description de la colonne qui s'affiche dans l'info-bulle. | `undefined` | Non |

GRAVITY_TRANSLATION_BLOCK_4_END

#### `TableOptions`

| Nom de la prop | Type | Description | Valeur par défaut | Obligatoire |
|---|---|---|---|---|
| `pagination` | `boolean` | Indique si la pagination doit être activée. | `false` | Non |
| `pageSize` | `number` | Le nombre de lignes par page. | `10` | Non |
| `sorting` | `boolean` | Indique si le tri doit être activé. | `false` | Non |
| `filtering` | `boolean` | Indique si le filtrage doit être activé. | `false` | Non |
| `selection` | `boolean` | Indique si la sélection de lignes doit être activée. | `false` | Non |
| `toolbar` | `boolean` | Indique si la barre d'outils doit être affichée. | `false` | Non |
| `density` | `'standard' | 'compact' | 'comfortable'` | La densité de l'espacement des lignes. | `'standard'` | Non |
| `rowHeight` | `number` | La hauteur de chaque ligne. | `52` | Non |
| `headerHeight` | `number` | La hauteur de l'en-tête. | `56` | Non |

GRAVITY_TRANSLATION_BLOCK_5_END

#### `TableComponents`

| Nom de la prop | Type | Description | Valeur par défaut | Obligatoire |
|---|---|---|---|---|
| `Row` | `React.ElementType` | Le composant à utiliser pour chaque ligne. | `TableRow` | Non |
| `Cell` | `React.ElementType` | Le composant à utiliser pour chaque cellule. | `TableCell` | Non |
| `HeaderRow` | `React.ElementType` | Le composant à utiliser pour la ligne d'en-tête. | `TableHeadRow` | Non |
| `HeaderCell` | `React.ElementType` | Le composant à utiliser pour chaque cellule d'en-tête. | `TableHeadCell` | Non |
| `Pagination` | `React.ElementType` | Le composant à utiliser pour la pagination. | `TablePagination` | Non |
| `Toolbar` | `React.ElementType` | Le composant à utiliser pour la barre d'outils. | `TableToolbar` | Non |

GRAVITY_TRANSLATION_BLOCK_6_END

### `GridRenderCellParams`

| Nom de la prop | Type | Description |
|---|---|---|
| `value` | `any` | La valeur de la cellule. |
| `row` | `Object` | L'objet de données de la ligne. |
| `column` | `TableColumn` | L'objet de configuration de la colonne. |
| `api` | `GridApi` | L'API du tableau. |
| `id` | `string | number` | L'identifiant de la ligne. |
| `field` | `string` | Le nom du champ de la colonne. |
| `formattedValue` | `any` | La valeur formatée de la cellule. |
| `isEditable` | `boolean` | Indique si la cellule est modifiable. |
| `hasFocus` | `boolean` | Indique si la cellule a le focus. |
| `error` | `boolean` | Indique si la cellule contient une erreur. |

GRAVITY_TRANSLATION_BLOCK_7_END

### `GridHeaderParams`

| Nom de la prop | Type | Description |
|---|---|---|
| `column` | `TableColumn` | L'objet de configuration de la colonne. |
| `api` | `GridApi` | L'API du tableau. |
| `displayName` | `string` | Le nom d'affichage de la colonne. |

GRAVITY_TRANSLATION_BLOCK_8_END

### `GridApi`

L'API du tableau fournit des méthodes pour interagir avec le tableau par programmation.

| Nom de la méthode | Description |
|---|---|
| `setPage` | Définit la page actuelle. |
| `setPageSize` | Définit la taille de la page. |
| `setSortModel` | Définit le modèle de tri. |
| `setFilterModel` | Définit le modèle de filtre. |
| `selectRow` | Sélectionne une ligne. |
| `deselectRow` | Désélectionne une ligne. |
| `selectAllRows` | Sélectionne toutes les lignes. |
| `deselectAllRows` | Désélectionne toutes les lignes. |
| `getRow` | Obtient une ligne par son ID. |
| `getRowId` | Obtient l'ID d'une ligne. |
| `updateRows` | Met à jour plusieurs lignes. |
| `setRowMode` | Définit le mode d'une ligne (par exemple, `edit`). |
| `setCellMode` | Définit le mode d'une cellule (par exemple, `edit`). |
| `showColumn` | Affiche une colonne. |
| `hideColumn` | Masque une colonne. |
| `setColumnVisibilityModel` | Définit le modèle de visibilité des colonnes. |
| `exportDataAsCsv` | Exporte les données du tableau au format CSV. |
| `exportDataAsPrint` | Exporte les données du tableau pour l'impression. |

GRAVITY_TRANSLATION_BLOCK_9_END

### Exemples

#### Tableau de base

```jsx
import { Table } from '@your-ui-library/components';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'Prénom', width: 150 },
  { field: 'lastName', headerName: 'Nom', width: 150 },
  { field: 'age', headerName: 'Âge', type: 'number', width: 110 },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
];

function BasicTable() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <Table columns={columns} data={rows} />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_10_END

#### Tableau avec pagination et tri

```jsx
import { Table } from '@your-ui-library/components';

const columns = [
  { field: 'id', headerName: 'ID', width: 90, sortable: true },
  { field: 'firstName', headerName: 'Prénom', width: 150, sortable: true },
  { field: 'lastName', headerName: 'Nom', width: 150, sortable: true },
  { field: 'age', headerName: 'Âge', type: 'number', width: 110, sortable: true },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
  { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
  { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
  { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
  { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];

function PaginatedTable() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <Table
        columns={columns}
        data={rows}
        options={{
          pagination: true,
          pageSize: 5,
          sorting: true,
        }}
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_11_END

#### Tableau avec sélection de lignes

```jsx
import { Table } from '@your-ui-library/components';
import React from 'react';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'Prénom', width: 150 },
  { field: 'lastName', headerName: 'Nom', width: 150 },
  { field: 'age', headerName: 'Âge', type: 'number', width: 110 },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
];

function SelectableTable() {
  const [selectedRows, setSelectedRows] = React.useState([]);

  const handleSelectionChange = (newSelectedRows) => {
    setSelectedRows(newSelectedRows);
  };

  return (
    <div style={{ height: 400, width: '100%' }}>
      <Table
        columns={columns}
        data={rows}
        options={{ selection: true }}
        onSelectionChange={handleSelectionChange}
      />
      <pre>Selected Rows: {JSON.stringify(selectedRows, null, 2)}</pre>
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_12_END

#### Tableau avec rendu de cellules personnalisé

```jsx
import { Table } from '@your-ui-library/components';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'Prénom', width: 150 },
  {
    field: 'age',
    headerName: 'Âge',
    type: 'number',
    width: 110,
    renderCell: (params) => {
      return (
        <span style={{ color: params.value < 18 ? 'red' : 'green' }}>
          {params.value}
        </span>
      );
    },
  },
];

const rows = [
  { id: 1, firstName: 'Jon', age: 35 },
  { id: 2, firstName: 'Arya', age: 16 },
];

function CustomCellTable() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <Table columns={columns} data={rows} />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_13_END

#### Tableau avec barre d'outils

```jsx
import { Table } from '@your-ui-library/components';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'Prénom', width: 150 },
  { field: 'lastName', headerName: 'Nom', width: 150 },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon' },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei' },
];

function TableWithToolbar() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <Table columns={columns} data={rows} options={{ toolbar: true }} />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_14_END