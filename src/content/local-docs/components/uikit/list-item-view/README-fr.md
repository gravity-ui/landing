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

Le contenu d'une ligne est ses enfants, et le reste est dans les props : `startContent` pour une icône de début ou un avatar, `description` pour la deuxième ligne, `endContent` pour ce qui ferme la ligne — une étiquette, un raccourci, une action.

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

`selectionStyle` indique comment une ligne sélectionnée est affichée : `highlight` teinte la ligne, `check` réserve un emplacement pour une coche devant le contenu, `none` n'affiche rien pour indiquer la sélection — pour une ligne qui l'indique dans son propre contenu. La prop n'a pas de valeur par défaut : une ligne `selected` sans elle ressemble à n'importe quelle autre. À l'intérieur d'une `<List>`, la liste choisit elle-même le style — `check` pour une sélection multiple, `highlight` pour une sélection unique.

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
GRAVITY_TRANSLATION_BLOCK_0_END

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

Le composant `DataGrid` est une implémentation de tableau de données personnalisable et performante.

GRAVITY_TRANSLATION_BLOCK_2_END

### Props

| Nom de la prop | Type | Description | Valeur par défaut |
|---|---|---|---|
| `columns` | `Array<GridColumn>` | Définit les colonnes du tableau. Chaque objet colonne doit avoir au moins un `field` et un `headerName`. | `[]` |
| `rows` | `Array<GridRowData>` | Définit les lignes du tableau. Chaque objet ligne doit avoir un `id` unique. | `[]` |
| `apiRef` | `React.MutableRefObject<GridApi>` | Une référence à l'API du tableau de données. Permet d'interagir avec le tableau de données de manière programmatique. | `null` |
| `checkboxSelection` | `boolean` | Si `true`, affiche une colonne de cases à cocher pour la sélection des lignes. | `false` |
| `disableSelectionOnClick` | `boolean` | Si `true`, empêche la sélection des lignes lors du clic sur une cellule. | `false` |
| `hideFooter` | `boolean` | Si `true`, masque le pied de page du tableau. | `false` |
| `pageSize` | `number` | Le nombre de lignes à afficher par page. | `100` |
| `rowsPerPageOptions` | `Array<number>` | Options pour le nombre de lignes par page. | `[100, 200, 500]` |
| `paginationMode` | `'client' | 'server'` | Le mode de pagination à utiliser. `'client'` pour la pagination côté client, `'server'` pour la pagination côté serveur. | `'client'` |
| `sortingMode` | `'client' | 'server'` | Le mode de tri à utiliser. `'client'` pour le tri côté client, `'server'` pour le tri côté serveur. | `'client'` |
| `filterMode` | `'client' | 'server'` | Le mode de filtrage à utiliser. `'client'` pour le filtrage côté client, `'server'` pour le filtrage côté serveur. | `'client'` |
| `onRowClick` | `(params: GridRowParams) => void` | Callback déclenché lorsqu'une ligne est cliquée. | `() => {}` |
| `onCellClick` | `(params: GridCellParams) => void` | Callback déclenché lorsqu'une cellule est cliquée. | `() => {}` |
| `onSelectionModelChange` | `(newSelection: GridSelectionModel) => void` | Callback déclenché lorsque le modèle de sélection change. | `() => {}` |
| `localeText` | `GridLocaleText` | Objet pour personnaliser le texte affiché dans le tableau de données. | `frFR` (par défaut) |

GRAVITY_TRANSLATION_BLOCK_3_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_4_END

## `GridColumn`

Un objet `GridColumn` représente une colonne dans le `DataGrid`.

GRAVITY_TRANSLATION_BLOCK_5_END

### Props

| Nom de la prop | Type | Description | Valeur par défaut |
|---|---|---|---|
| `field` | `string` | L'identifiant unique de la colonne. Utilisé pour accéder aux données de la cellule. | `null` |
| `headerName` | `string` | Le nom de l'en-tête de la colonne. | `null` |
| `width` | `number` | La largeur de la colonne en pixels. | `null` |
| `editable` | `boolean` | Si `true`, la cellule de cette colonne est éditable. | `false` |
| `renderCell` | `(params: GridCellParams) => React.ReactNode` | Une fonction de rendu personnalisée pour les cellules de cette colonne. | `null` |
| `renderHeader` | `(params: GridHeaderParams) => React.ReactNode` | Une fonction de rendu personnalisée pour l'en-tête de cette colonne. | `null` |
| `sortable` | `boolean` | Si `true`, la colonne est triable. | `true` |
| `filterable` | `boolean` | Si `true`, la colonne est filtrable. | `true` |
| `hide` | `boolean` | Si `true`, la colonne est cachée. | `false` |

GRAVITY_TRANSLATION_BLOCK_6_END

## `GridRowData`

Un objet `GridRowData` représente une ligne dans le `DataGrid`.

GRAVITY_TRANSLATION_BLOCK_7_END

### Props

| Nom de la prop | Type | Description | Valeur par défaut |
|---|---|---|---|
| `id` | `string | number` | L'identifiant unique de la ligne. | `null` |

GRAVITY_TRANSLATION_BLOCK_8_END

Chaque ligne doit avoir un `id` unique. Les autres propriétés de l'objet ligne sont utilisées comme données pour les cellules de cette ligne.

GRAVITY_TRANSLATION_BLOCK_9_END

## `GridApi`

L'API du `DataGrid` fournit des méthodes pour interagir avec le tableau de données de manière programmatique.

GRAVITY_TRANSLATION_BLOCK_10_END

### Méthodes

| Nom de la méthode | Description |
|---|---|
| `setRowMode(id: GridRowId, mode: GridRowMode)` | Définit le mode d'une ligne spécifique (par exemple, `'edit'`). |
| `setCellMode(id: GridRowId, field: string, mode: GridCellMode)` | Définit le mode d'une cellule spécifique (par exemple, `'edit'`). |
| `getRowParams(id: GridRowId)` | Récupère les paramètres d'une ligne spécifique. |
| `getCellParams(id: GridRowId, field: string)` | Récupère les paramètres d'une cellule spécifique. |
| `selectRow(id: GridRowId, selection: boolean)` | Sélectionne ou désélectionne une ligne. |
| `selectAllRows()` | Sélectionne toutes les lignes. |
| `deselectAllRows()` | Désélectionne toutes les lignes. |
| `getRowIndex` | Récupère l'index d'une ligne. |
| `updateRows(rows: GridRowData[])` | Met à jour plusieurs lignes. |
| `updateRow` | Met à jour une seule ligne. |
| `deleteRow` | Supprime une ligne. |
| `addRow` | Ajoute une nouvelle ligne. |
| `setFilterModel` | Définit le modèle de filtre. |
| `setSortModel` | Définit le modèle de tri. |
| `setPageSize` | Définit la taille de la page. |
| `setPage` | Définit la page actuelle. |

GRAVITY_TRANSLATION_BLOCK_11_END

## `GridCellParams`

Un objet `GridCellParams` est passé aux fonctions de rendu des cellules et aux callbacks.

GRAVITY_TRANSLATION_BLOCK_12_END

### Props

| Nom de la prop | Type | Description |
|---|---|---|
| `api` | `GridApi` | L'API du tableau de données. |
| `row` | `GridRowData` | Les données de la ligne. |
| `colDef` | `GridColumn` | La définition de la colonne. |
| `value` | `any` | La valeur de la cellule. |
| `formattedValue` | `any` | La valeur formatée de la cellule. |
| `id` | `GridRowId` | L'identifiant de la ligne. |
| `field` | `string` | Le champ de la colonne. |
| `isEditable` | `boolean` | Indique si la cellule est éditable. |
| `hasFocus` | `boolean` | Indique si la cellule a le focus. |

GRAVITY_TRANSLATION_BLOCK_13_END

## `GridRowParams`

Un objet `GridRowParams` est passé au callback `onRowClick`.

GRAVITY_TRANSLATION_BLOCK_14_END

### Props

| Nom de la prop | Type | Description |
|---|---|---|
| `api` | `GridApi` | L'API du tableau de données. |
| `row` | `GridRowData` | Les données de la ligne. |
| `id` | `GridRowId` | L'identifiant de la ligne. |

GRAVITY_TRANSLATION_BLOCK_15_END

## `GridHeaderParams`

Un objet `GridHeaderParams` est passé aux fonctions de rendu des en-têtes de colonne.

GRAVITY_TRANSLATION_BLOCK_16_END

### Props

| Nom de la prop | Type | Description |
|---|---|---|
| `api` | `GridApi` | L'API du tableau de données. |
| `colDef` | `GridColumn` | La définition de la colonne. |
| `hasSort` | `boolean` | Indique si la colonne a un tri appliqué. |
| `sortDirection` | `'asc' | 'desc'` | La direction du tri. |

GRAVITY_TRANSLATION_BLOCK_17_END

## `GridSelectionModel`

Le modèle de sélection est un tableau d'identifiants de lignes sélectionnés.

GRAVITY_TRANSLATION_BLOCK_18_END

```typescript
type GridSelectionModel = Array<GridRowId>;
```

GRAVITY_TRANSLATION_BLOCK_19_END

## `GridLocaleText`

L'objet `GridLocaleText` permet de personnaliser les textes affichés dans le `DataGrid`.

GRAVITY_TRANSLATION_BLOCK_20_END

### Propriétés

| Nom de la propriété | Description | Valeur par défaut |
|---|---|---|
| `toolbarDensity` | Texte pour le sélecteur de densité. | `'Density'` |
| `toolbarDensityLabel` | Label pour le sélecteur de densité. | `'Density'` |
| `toolbarDensityCompact` | Texte pour la densité compacte. | `'Compact'` |
| `toolbarDensityStandard` | Texte pour la densité standard. | `'Standard'` |
| `toolbarDensityComfortable` | Texte pour la densité confortable. | `'Comfortable'` |
| `toolbarColumns` | Texte pour le sélecteur de colonnes. | `'Columns'` |
| `toolbarColumnsLabel` | Label pour le sélecteur de colonnes. | `'Select columns to display'` |
| `toolbarFilters` | Texte pour le bouton des filtres. | `'Filters'` |
| `toolbarFiltersLabel` | Label pour le bouton des filtres. | `'All filters'` |
| `toolbarFiltersTooltipActive` | Tooltip lorsque des filtres sont actifs. | `'Active filters'` |
| `toolbarExport` | Texte pour le bouton d'exportation. | `'Export'` |
| `toolbarExportLabel` | Label pour le bouton d'exportation. | `'Export'` |
| `toolbarExportCSV` | Texte pour l'option d'exportation CSV. | `'CSV'` |
| `columnsPanelTextFieldLabel` | Label du champ de texte pour filtrer les colonnes. | `'Find column'` |
| `columnsPanelShowAll` | Texte pour "Afficher tout". | `'Show all'` |
| `columnsPanelHideAll` | Texte pour "Masquer tout". | `'Hide all'` |
| `checkboxSelectionHeaderName` | Nom de l'en-tête pour la sélection par case à cocher. | `''` |
| `checkboxSelectionSelectAllRows` | Texte pour "Sélectionner toutes les lignes". | `'Select all rows'` |
| `checkboxSelectionSelectRow` | Texte pour "Sélectionner la ligne". | `'Select row'` |
| `errorInvalidRowChildren` | Message d'erreur pour les enfants de ligne invalides. | `'Invalid row children'` |
| `error.unexpected` | Message d'erreur général. | `'An unexpected error occurred.'` |
| `filterPanelAddFilter` | Texte pour "Ajouter un filtre". | `'Add filter'` |
| `filterPanelDeleteIconAriaLabel` | Label ARIA pour l'icône de suppression de filtre. | `'Remove filter'` |
| `filterPanelOperators` | Texte pour les opérateurs de filtre. | `'Operators'` |
| `filterPanelOperatorAnd` | Texte pour l'opérateur "ET". | `'And'` |
| `filterPanelOperatorOr` | Texte pour l'opérateur "OU". | `'Or'` |
| `filterPanelColumns` | Texte pour les colonnes de filtre. | `'Columns'` |
| `filterPanelRows` | Texte pour les lignes de filtre. | `'Rows'` |
| `filterPanelValue` | Texte pour la valeur de filtre. | `'Value'` |
| `filterPanelSelectOperator` | Texte pour "Sélectionner un opérateur". | `'Select an operator'` |
| `filterPanelAllOperators` | Texte pour "Tous les opérateurs". | `'All operators'` |
| `filterPanelCustomOperator` | Texte pour "Opérateur personnalisé". | `'Custom operator'` |
| `filterPanelEnterValue` | Texte pour "Entrer une valeur". | `'Enter value'` |
| `filterPanelInvalidFilterError` | Message d'erreur pour un filtre invalide. | `'Invalid filter'` |
| `filterPanelColumnsSearchFieldLabel` | Label du champ de recherche des colonnes. | `'Search column'` |
| `filterPanelApply` | Texte pour "Appliquer". | `'Apply'` |
| `filterPanelCancel` | Texte pour "Annuler". | `'Cancel'` |
| `filterPanelClearAll` | Texte pour "Tout effacer". | `'Clear all'` |
| `footerPaginationOf` | Texte pour "de" dans la pagination. | `'of'` |
| `footerPaginationRowsPerPage` | Texte pour "Lignes par page". | `'Rows per page:'` |
| `footerPaginationDisplayedRows` | Texte pour les lignes affichées. | `(from, to) => \`\${from} - \${to} of\` ` |
| `footerPaginationFirstButtonLabel` | Label du bouton "Première page". | `'Go to first page'` |
| `footerPaginationLastButtonLabel` | Label du bouton "Dernière page". | `'Go to last page'` |
| `footerPaginationNextButtonLabel` | Label du bouton "Page suivante". | `'Go to next page'` |
| `footerPaginationPreviousButtonLabel` | Label du bouton "Page précédente". | `'Go to previous page'` |
| `noRowsLabel` | Texte lorsque aucune ligne n'est trouvée. | `'No rows'` |
| `noResultsOverlayLabel` | Texte lorsque aucun résultat n'est trouvé. | `'No results'` |
| `rowPinningLeft` | Texte pour "Épingler à gauche". | `'Pin left'` |
| `rowPinningRight` | Texte pour "Épingler à droite". | `'Pin right'` |
| `rowPinningNone` | Texte pour "Ne pas épingler". | `'Do not pin'` |
| `rowReorderingHeaderName` | Nom de l'en-tête pour le réordonnancement des lignes. | `''` |
| `treeDataCollapseButtonLabel` | Label du bouton pour réduire un nœud d'arbre. | `'Collapse tree data node'` |
| `treeDataExpandButtonLabel` | Label du bouton pour développer un nœud d'arbre. | `'Expand tree data node'` |

GRAVITY_TRANSLATION_BLOCK_21_END

Vous pouvez importer et utiliser la locale française par défaut :

GRAVITY_TRANSLATION_BLOCK_22_END

```javascript
import { DataGrid } from '@mui/x-data-grid';
import { frFR } from '@mui/x-data-grid/locales';

function MyDataGrid() {
  return (
    <DataGrid
      localeText={frFR}
      // ... autres props
    />
  );
}
```

GRAVITY_TRANSLATION_BLOCK_23_END

Ou vous pouvez créer votre propre objet de localisation en fusionnant les valeurs par défaut avec vos traductions personnalisées.

GRAVITY_TRANSLATION_BLOCK_24_END

```javascript
import { DataGrid } from '@mui/x-data-grid';
import { frFR } from '@mui/x-data-grid/locales';

const customLocaleText = {
  ...frFR,
  noRowsLabel: 'Aucune donnée à afficher',
  footerPaginationRowsPerPage: 'Lignes par page :',
};

function MyDataGrid() {
  return (
    <DataGrid
      localeText={customLocaleText}
      // ... autres props
    />
  );
}
```

GRAVITY_TRANSLATION_BLOCK_25_END