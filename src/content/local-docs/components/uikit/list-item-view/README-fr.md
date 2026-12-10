`ListItemView` est la vue d'une ligne de liste : elle agence le contenu d'une ligne — l'icône, la
description, le contenu final — et dessine les états que son propriétaire lui transmet.

```tsx
import {ListItemView} from '@gravity-ui/uikit';
```

Le [List](../List/README.md) dessine ses lignes avec cette vue et l'expose comme `List.ItemView`, avec
uniquement les props de la mise en page. Utilisez `ListItemView` lui-même pour construire une ligne en dehors d'une liste — une
ligne d'un menu personnalisé, un élément d'un arbre — ou lorsqu'une ligne a besoin des props d'imbrication et de repliement qu'une liste ne transmet pas.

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
les marges intérieures, le rayon des coins et la taille des contrôles de la ligne ; `xl` passe également le
texte à `body-2`. Les hauteurs correspondent à celles des contrôles — 24, 28, 36 et 44px — et, comme pour les contrôles, les marges intérieures du bloc proviennent de la hauteur : une seule ligne remplit exactement la ligne, chaque ligne suivante ajoute sa hauteur de ligne. Les marges intérieures augmentent avec la taille — 8, 12, 16 et 16px. Une ligne sans `size` a la hauteur, les marges intérieures et le rayon de `m` avec les contrôles de la vue de base ; à l'intérieur d'une `<List>`, chaque ligne obtient la taille de la liste.

<ListItemViewSizes />

## Slots

Le contenu d'une ligne est ses enfants, et le reste est dans les props : `startContent` pour une icône de début ou un avatar, `description` pour la deuxième ligne, `endContent` pour ce qui termine la ligne — une étiquette, un raccourci, une action.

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
- `hovered` — la surbrillance au survol, forcée par les props. Sans la prop, la ligne se met en surbrillance au `:hover` ; `hovered={false}` supprime cela, ce qu'une liste fait pendant un glisser-déposer en cours ;
- `disabled` — la ligne est estompée et cesse de réagir au pointeur, y compris à son propre `onClick` ;
- `selected` — voir [Sélection](#selection).

<ListItemViewStates />

## Sélection

`selectionStyle` indique comment une ligne sélectionnée est affichée : `highlight` teinte la ligne, `check` réserve un emplacement pour une coche devant le contenu, `none` n'affiche rien pour indiquer la sélection — pour une ligne qui l'indique dans son propre contenu. La prop n'a pas de valeur par défaut : une ligne `selected` sans elle ressemble à n'importe quelle autre. À l'intérieur d'une `<List>`, la liste choisit elle-même le style — `check` pour une sélection multiple, `highlight` pour une seule.

<ListItemViewSelection />

L'emplacement de la coche est réservé pour chaque ligne d'une liste, sélectionnée ou non, afin que le contenu des lignes ne saute pas lors du changement de sélection.

## Imbrication et repliement

`nestedLevel` décale une ligne en fonction de la profondeur d'un arbre, et `collapsible` donne à une ligne le basculeur de sa branche : `collapsed` est son état et `onCollapseChange` son gestionnaire. Un clic sur la ligne elle-même bascule également la branche, sauf si la ligne a son propre `onClick`.

Le basculeur est une décoration : il porte `aria-hidden` et est hors de l'ordre de tabulation, de sorte que la ligne elle-même est le seul moyen d'accéder à la branche. L'`aria-expanded` de la ligne vous appartient.

<ListItemViewNesting />

## Poignée de glisser-déposer

`dragHandle` remplit l'emplacement le plus externe d'une ligne, devant le décalage, le basculeur de repliement et la coche, de sorte que la poignée d'une liste réorganisable reste sur le bord de la ligne, quoi qu'il en soit du reste du contenu de la ligne. La vue ne sait rien du glisser-déposer : les props de la bibliothèque résident sur l'élément que vous passez.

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

## `DataGrid`

Le composant `DataGrid` est un tableau de données puissant et personnalisable.

GRAVITY_TRANSLATION_BLOCK_2_END

### Props

| Nom de la prop | Type | Description | Valeur par défaut |
|---|---|---|---|
| `columns` | `Array<GridColumn>` | Définit les colonnes du tableau. Chaque objet colonne doit avoir au moins un `field` et un `headerName`. | `[]` |
| `rows` | `Array<GridRowData>` | Définit les lignes du tableau. Chaque objet ligne doit avoir un `id` unique. | `[]` |
| `apiRef` | `React.MutableRefObject<GridApi>` | Une référence à l'API du tableau de données. Permet de contrôler le tableau de données de manière programmatique. | `null` |
| `checkboxSelection` | `boolean` | Si `true`, affiche une colonne de cases à cocher pour la sélection des lignes. | `false` |
| `disableSelectionOnClick` | `boolean` | Si `true`, empêche la sélection des lignes lors du clic sur la ligne. | `false` |
| `density` | `'standard'` \| `'compact'` \| `'comfortable'` | Contrôle la densité du tableau de données. | `'standard'` |
| `editMode` | `'row'` \| `'cell'` | Définit le mode d'édition du tableau de données. | `'cell'` |
| `isRowSelectable` | `(row: GridRowData) => boolean` | Une fonction qui détermine si une ligne est sélectionnable. | `() => true` |
| `onRowClick` | `(params: GridRowParams) => void` | Callback déclenché lorsqu'une ligne est cliquée. | `() => {}` |
| `onRowSelectionModelChange` | `(newSelectionModel: GridRowSelectionModel) => void` | Callback déclenché lorsque le modèle de sélection des lignes change. | `() => {}` |
| `pageSize` | `number` | Le nombre de lignes à afficher par page. Nécessite la prop `pagination`. | `100` |
| `rowsPerPageOptions` | `Array<number>` | Options pour le nombre de lignes par page. Nécessite la prop `pagination`. | `[25, 50, 100]` |
| `pagination` | `boolean` | Si `true`, active la pagination. | `false` |
| `sortingMode` | `'client'` \| `'server'` | Définit le mode de tri. | `'client'` |
| `filterMode` | `'client'` \| `'server'` | Définit le mode de filtrage. | `'client'` |
| `columnVisibilityModel` | `GridColumnVisibilityModel` | Contrôle la visibilité des colonnes. | `{}` |
| `onColumnVisibilityChange` | `(model: GridColumnVisibilityModel) => void` | Callback déclenché lorsque la visibilité d'une colonne change. | `() => {}` |
| `headerHeight` | `number` | La hauteur de la ligne d'en-tête. | `56` |
| `rowHeight` | `number` | La hauteur de chaque ligne. | `52` |
| `autoHeight` | `boolean` | Si `true`, le tableau de données s'ajuste à la hauteur du contenu. | `false` |
| `hideFooter` | `boolean` | Si `true`, masque le pied de page du tableau de données (y compris la pagination). | `false` |
| `localeText` | `GridLocaleText` | Permet de personnaliser les textes affichés dans le tableau de données. | `frFR` (par défaut) |

GRAVITY_TRANSLATION_BLOCK_3_END

### `GridColumn`

| Nom de la propriété | Type | Description | Valeur par défaut |
|---|---|---|---|
| `field` | `string` | L'identifiant unique de la colonne. Utilisé pour accéder aux données de la ligne. | `null` |
| `headerName` | `string` | Le nom de l'en-tête de la colonne. | `null` |
| `width` | `number` | La largeur de la colonne en pixels. | `null` |
| `minWidth` | `number` | La largeur minimale de la colonne en pixels. | `null` |
| `maxWidth` | `number` | La largeur maximale de la colonne en pixels. | `null` |
| `flex` | `number` | Permet à la colonne de s'étirer pour remplir l'espace disponible. | `null` |
| `sortable` | `boolean` | Si `true`, la colonne est triable. | `true` |
| `filterable` | `boolean` | Si `true`, la colonne est filtrable. | `true` |
| `hide` | `boolean` | Si `true`, la colonne est cachée. | `false` |
| `renderCell` | `(params: GridCellParams) => React.ReactNode` | Une fonction de rendu personnalisée pour les cellules de la colonne. | `null` |
| `renderHeader` | `(params: GridHeaderParams) => React.ReactNode` | Une fonction de rendu personnalisée pour l'en-tête de la colonne. | `null` |
| `renderEditCell` | `(params: GridEditCellParams) => React.ReactNode` | Une fonction de rendu personnalisée pour les cellules en mode édition. | `null` |
| `editable` | `boolean` | Si `true`, la cellule est éditable. | `false` |
| `type` | `'string'` \| `'number'` \| `'date'` \| `'boolean'` \| `'singleSelect'` | Le type de données de la colonne. Affecte le tri et le filtrage. | `'string'` |
| `valueFormatter` | `(value: any) => string` | Une fonction pour formater la valeur de la cellule. | `null` |
| `valueParser` | `(value: any) => any` | Une fonction pour parser la valeur de la cellule avant de la sauvegarder. | `null` |
| `valueOptions` | `Array<string \| number \| { value: any; label: string }>` | Options pour les colonnes de type `singleSelect`. | `null` |

GRAVITY_TRANSLATION_BLOCK_4_END

### `GridRowData`

Un objet représentant une ligne de données. Doit avoir une propriété `id` unique.

```typescript
interface GridRowData {
  id: number | string;
  [key: string]: any;
}
```

GRAVITY_TRANSLATION_BLOCK_5_END

### `GridApi`

L'API du `DataGrid` fournit des méthodes pour interagir avec le tableau de données de manière programmatique.

```typescript
interface GridApi {
  setRowMode: (id: GridRowId, mode: GridRowMode) => void;
  setEditCell: (id: GridRowId, field: string) => void;
  stopEditing: (id: GridRowId, field: string) => void;
  getRow: (id: GridRowId) => GridRowData | undefined;
  getRowId: (row: GridRowData) => GridRowId;
  updateRows: (rows: GridRowData[]) => void;
  setRowChildren: (rowId: GridRowId, children: GridRowId[]) => void;
  setRowSelectionModel: (model: GridRowSelectionModel) => void;
  getRowSelectionModel: () => GridRowSelectionModel;
  selectRow: (id: GridRowId, selection: boolean, multipy?: boolean) => void;
  selectAllRows: (selection: boolean) => void;
  getSelectedRows: () => GridRowData[];
  getAllRowIds: () => GridRowId[];
  getSortedRowIds: () => GridRowId[];
  getFilteredRowIds: () => GridRowId[];
  setFilterModel: (model: GridFilterModel) => void;
  getFilterModel: () => GridFilterModel;
  setSortModel: (model: GridSortModel) => void;
  getSortModel: () => GridSortModel;
  setColumnVisibilityModel: (model: GridColumnVisibilityModel) => void;
  getColumnVisibilityModel: () => GridColumnVisibilityModel;
  setColumnWidth: (field: string, width: number) => void;
  setColumnPinning: (field: string, side: 'left' | 'right' | null) => void;
  hideColumn: (field: string) => void;
  showColumn: (field: string) => void;
  exportDataAsCsv: (options?: GridCsvExportOptions) => void;
  exportDataAsPrint: (options?: GridPrintExportOptions) => void;
  // ... autres méthodes
}
```

GRAVITY_TRANSLATION_BLOCK_6_END

### `GridCellParams`

Les paramètres passés à la fonction `renderCell`.

```typescript
interface GridCellParams {
  api: GridApi;
  colDef: GridColumn;
  field: string;
  id: GridRowId;
  row: GridRowData;
  value: any;
  formattedValue: string;
  isEditable: boolean;
  hasFocus: boolean;
  // ... autres propriétés
}
```

GRAVITY_TRANSLATION_BLOCK_7_END

### `GridEditCellParams`

Les paramètres passés à la fonction `renderEditCell`.

```typescript
interface GridEditCellParams extends GridCellParams {
  // ... propriétés spécifiques à l'édition
}
```

GRAVITY_TRANSLATION_BLOCK_8_END

### `GridRowParams`

Les paramètres passés à la fonction `onRowClick`.

```typescript
interface GridRowParams {
  api: GridApi;
  row: GridRowData;
  id: GridRowId;
  // ... autres propriétés
}
```

GRAVITY_TRANSLATION_BLOCK_9_END

### `GridCsvExportOptions`

Options pour l'exportation des données au format CSV.

```typescript
interface GridCsvExportOptions {
  delimiter?: string;
  fileName?: string;
  includeHeaders?: boolean;
  allColumns?: boolean;
  columnsToExport?: GridColumnVisibilityModel;
}
```

GRAVITY_TRANSLATION_BLOCK_10_END

### `GridPrintExportOptions`

Options pour l'exportation des données pour impression.

```typescript
interface GridPrintExportOptions {
  fileName?: string;
  includeHeaders?: boolean;
  allColumns?: boolean;
  columnsToExport?: GridColumnVisibilityModel;
}
```

GRAVITY_TRANSLATION_BLOCK_11_END

### `GridLocaleText`

Permet de personnaliser les textes affichés dans le tableau de données.

```typescript
interface GridLocaleText {
  // Textes généraux
  toolbarDensity: string;
  toolbarDensityLabel: string;
  toolbarDensityCompact: string;
  toolbarDensityStandard: string;
  toolbarDensityComfortable: string;
  toolbarExport: string;
  toolbarExportCSV: string;
  toolbarFilter: string;
  toolbarFilterLabel: string;
  toolbarColumns: string;
  toolbarColumnsLabel: string;
  // Textes de colonne
  columnsStatusHeader: string;
  columnsStatusDescription: string;
  // Textes de filtre
  filterOperatorIs: string;
  filterOperatorIsAnyOf: string;
  filterOperatorContains: string;
  filterOperatorStartsWith: string;
  filterOperatorEndsWith: string;
  filterOperatorIsSet: string;
  filterOperatorIsNotSet: string;
  filterOperatorIn: string;
  filterOperatorNotIn: string;
  filterPanelAddFilter: string;
  filterPanelDeleteIconAriaLabel: string;
  filterPanelOperators: string;
  filterPanelAll: string;
  filterPanelAny: string;
  filterPanelClose: string;
  // Textes de tri
  sortAscending: string;
  sortDescending: string;
  sortUnsorted: string;
  // Textes de pagination
  paginationForward: string;
  paginationBack: string;
  paginationLastPage: string;
  paginationFirstPage: string;
  paginationRowsPerPage: string;
  // Textes de sélection
  noRowsLabel: string;
  noResultsFoundLabel: string;
  // Textes d'édition
  saveRowActions: string;
  cancelRowActions: string;
  // Textes de sélection de lignes
  selectedRows: (count: number) => string;
  // Textes de confirmation
  okButton: string;
  cancelButton: string;
}
```

GRAVITY_TRANSLATION_BLOCK_12_END

### `frFR`

Objet contenant les textes localisés pour le français.

```typescript
export declare const frFR: GridLocaleText;
```

GRAVITY_TRANSLATION_BLOCK_13_END

### Exemples

#### Tableau de données simple

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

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
  { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
  { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
  { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
  { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];

export default function DataGridDemo() {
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

GRAVITY_TRANSLATION_BLOCK_14_END

#### Tableau de données avec personnalisation

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'firstName',
    headerName: 'Prénom',
    width: 150,
    editable: true,
  },
  {
    field: 'lastName',
    headerName: 'Nom',
    width: 150,
    editable: true,
  },
  {
    field: 'age',
    headerName: 'Âge',
    type: 'number',
    width: 110,
    editable: true,
  },
  {
    field: 'fullName',
    headerName: 'Nom complet',
    description: 'Ceci est une colonne calculée',
    sortable: false,
    width: 160,
    valueGetter: (params) =>
      `${params.row.firstName || ''} ${params.row.lastName || ''}`,
  },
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

export default function DataGridCustomizationDemo() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        editMode="row"
        checkboxSelection
        disableSelectionOnClick
      />
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_15_END

#### Tableau de données avec API

```jsx
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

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
];

export default function DataGridApiDemo() {
  const apiRef = React.useRef(null);

  const handleClick = () => {
    const selectedRows = apiRef.current.getSelectedRows();
    console.log(selectedRows);
  };

  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        checkboxSelection
        apiRef={apiRef}
      />
      <button onClick={handleClick}>Afficher les lignes sélectionnées</button>
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_16_END