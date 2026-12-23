`ListItemView` est la vue d'une ligne de liste : elle agence le contenu d'une ligne — l'icône, la
description, le contenu final — et dessine les états que son propriétaire lui transmet.

```tsx
import {ListItemView} from '@gravity-ui/uikit';
```

Le [List](../List/README.md) dessine ses lignes avec cette vue et l'expose sous le nom de `List.ItemView`, avec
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
      Inbox
    </ListItemView>
  );
}
```

<ListItemViewExample />

La vue n'a pas de rôle ARIA propre : une ligne obtient son rôle de la liste à laquelle elle appartient (`option` dans une
liste déroulante, `row` dans une grille), et `role` ainsi que le reste des props DOM atteignent l'élément racine tel qu'il est transmis. À l'intérieur d'une `<List>`, les props proviennent de `getItemProps()`.

## Tailles

La prop `size` définit la densité d'une ligne — `s`, `m`, `l` ou `xl`. Elle détermine la hauteur minimale,
les espacements, le rayon des coins et la taille des contrôles de la ligne ; `xl` passe également le texte en `body-2`. Les hauteurs correspondent à celles des contrôles — 24, 28, 36 et 44px — et, comme pour les contrôles, les espacements de bloc proviennent de la hauteur : une seule ligne remplit exactement la ligne, chaque ligne suivante ajoute sa hauteur de ligne. Les espacements en ligne augmentent avec la taille — 8, 12, 16 et 16px. Une ligne sans `size` a la hauteur, les espacements et le rayon de `m` avec les contrôles de la vue de base ; à l'intérieur d'une `<List>`, chaque ligne obtient la taille de la liste.

<ListItemViewSizes />

## Slots

Le contenu d'une ligne est ses enfants, et le reste est dans les props : `startContent` pour une icône de début ou un avatar, `description` pour la deuxième ligne, `endContent` pour ce qui termine la ligne — une étiquette, un raccourci, une action.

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

## États

Une ligne affiche quatre états, et chacun d'eux est une prop — la vue ne conserve aucun état propre :

- `active` — le curseur du clavier : une liste le déplace avec les touches fléchées ;
- `hovered` — la surbrillance au survol, forcée par les props. Sans la prop, la ligne se met en surbrillance au `:hover` ; `hovered={false}` supprime cela, ce qu'une liste fait pendant un glisser-déposer en cours ;
- `disabled` — la ligne est estompée et cesse de réagir au pointeur, y compris à son propre `onClick` ;
- `selected` — voir [Sélection](#selection).

<ListItemViewStates />

## Sélection

`selectionStyle` indique comment une ligne sélectionnée est affichée : `highlight` teinte la ligne, `check` réserve un emplacement pour une coche devant le contenu, `none` n'indique pas la sélection par quoi que ce soit — pour une ligne qui l'indique dans son propre contenu. La prop n'a pas de valeur par défaut : une ligne `selected` sans elle ressemble à n'importe quelle autre. À l'intérieur d'une `<List>`, la liste choisit elle-même le style — `check` pour une sélection multiple, `highlight` pour une seule.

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
    <span {...dragHandleProps} aria-label="Drag to reorder">
      <Icon data={Grip} size={12} />
    </span>
  }
>
  {track.title}
</ListItemView>
```

## Autre élément

`component` rend la ligne comme un autre élément — un lien, un bouton — et `componentProps` sont les props de cet élément : `href`, `type`, les gestionnaires. Avec `isContainer`, la vue ne met rien en page et vous laisse le balisage de la ligne, en conservant les états et l'élément.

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
| component       | L'élément rendu comme ligne                                                                 |          `React.ElementType`           | `'div'` |
| componentProps  | Les props de cet élément                                                                    |   `React.ComponentProps<component>`    |         |
| isContainer     | Rend les enfants tels quels, sans la mise en page des slots                                |               `boolean`                | `false` |
| className       | La classe CSS de la ligne                                                                   |                `string`                |         |
| style           | Le style en ligne de la ligne                                                               |         `React.CSSProperties`          |         |

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_1_END

## `DataGrid`

Le composant `DataGrid` est un tableau de données personnalisable et performant.

GRAVITY_TRANSLATION_BLOCK_2_END

### Props

| Nom de la prop | Type | Description | Valeur par défaut |
|---|---|---|---|
| `columns` | `Array<GridColumn>` | Un tableau d'objets décrivant les colonnes du tableau. Chaque objet colonne doit avoir au moins une propriété `field` (identifiant unique de la colonne) et une propriété `headerName` (nom de l'en-tête de la colonne). | `[]` |
| `rows` | `Array<GridRowData>` | Un tableau d'objets représentant les lignes du tableau. Chaque objet ligne doit avoir une propriété `id` (identifiant unique de la ligne). | `[]` |
| `apiRef` | `React.MutableRefObject<DataGridAPI>` | Une référence à l'API du tableau de données. Permet de contrôler le tableau de données de manière impérative. | `null` |
| `checkboxSelection` | `boolean` | Si `true`, affiche une colonne de cases à cocher pour la sélection des lignes. | `false` |
| `disableSelectionOnClick` | `boolean` | Si `true`, empêche la sélection des lignes lors du clic sur la ligne entière. La sélection ne se fera que via la case à cocher (si `checkboxSelection` est activé). | `false` |
| `density` | `'standard'` \| `'compact'` \| `'comfortable'` | Définit la densité du tableau. Affecte la hauteur des lignes et la taille de la police. | `'standard'` |
| `editMode` | `'row'` \| `'cell'` | Définit le mode d'édition du tableau. `'row'` permet d'éditer une ligne entière à la fois, tandis que `'cell'` permet d'éditer une cellule à la fois. | `'cell'` |
| `isRowSelectable` | `(row: GridRowData) => boolean` | Une fonction qui détermine si une ligne est sélectionnable. | `() => true` |
| `onRowClick` | `(params: GridRowParams, event: MuiEvent) => void` | Callback déclenché lorsqu'une ligne est cliquée. | `() => {}` |
| `onRowSelectionModelChange` | `(newSelectionModel: GridRowSelectionModel) => void` | Callback déclenché lorsque le modèle de sélection des lignes change. | `() => {}` |
| `pageSize` | `number` | Le nombre de lignes à afficher par page. Nécessite l'activation de la pagination. | `100` |
| `rowsPerPageOptions` | `Array<number>` | Un tableau d'options pour le nombre de lignes par page. Nécessite l'activation de la pagination. | `[100, 200, 500]` |
| `paginationMode` | `'client'` \| `'server'` | Définit si la pagination est gérée côté client ou côté serveur. | `'client'` |
| `sortingMode` | `'client'` \| `'server'` | Définit si le tri est géré côté client ou côté serveur. | `'client'` |
| `filterMode` | `'client'` \| `'server'` | Définit si le filtrage est géré côté client ou côté serveur. | `'client'` |
| `columnBuffer` | `number` | Le nombre de colonnes à rendre avant et après les colonnes visibles. Aide à améliorer les performances lors du défilement horizontal. | `2` |
| `rowBuffer` | `number` | Le nombre de lignes à rendre avant et après les lignes visibles. Aide à améliorer les performances lors du défilement vertical. | `2` |
| `autoHeight` | `boolean` | Si `true`, le tableau de données s'ajustera automatiquement à la hauteur de son contenu. | `false` |
| `hideFooter` | `boolean` | Si `true`, masque le pied de page du tableau (qui contient généralement la pagination). | `false` |
| `hideHeader` | `boolean` | Si `true`, masque l'en-tête du tableau. | `false` |
| `headerHeight` | `number` | La hauteur de l'en-tête du tableau en pixels. | `56` |
| `rowHeight` | `number` | La hauteur de chaque ligne du tableau en pixels. | `52` |
| `disableColumnMenu` | `boolean` | Si `true`, désactive le menu de la colonne (qui apparaît généralement au survol de l'en-tête de la colonne). | `false` |
| `disableColumnFilter` | `boolean` | Si `true`, désactive le filtre de colonne. | `false` |
| `disableColumnSorting` | `boolean` | Si `true`, désactive le tri de colonne. | `false` |
| `disableDensitySelector` | `boolean` | Si `true`, désactive le sélecteur de densité dans le pied de page. | `false` |
| `disableExport` | `boolean` | Si `true`, désactive le bouton d'exportation dans le pied de page. | `false` |
| `disableVirtualization` | `boolean` | Si `true`, désactive la virtualisation. Utile pour les petits tableaux où les performances ne sont pas un problème. | `false` |
| `localeText` | `GridLocaleText` | Permet de personnaliser les textes affichés dans le tableau de données (par exemple, les textes de pagination, de filtre, etc.). | `undefined` |
| `loading` | `boolean` | Si `true`, affiche un indicateur de chargement. | `false` |
| `keepNonSelectableRows` | `boolean` | Si `true`, les lignes non sélectionnables ne seront pas supprimées de la liste des lignes lorsque la sélection est activée. | `false` |
| `signature` | `string` | Une chaîne de caractères unique pour identifier le tableau de données. Utilisé pour la gestion de l'état interne. | `undefined` |
| `sx` | `SxProps<Theme>` | Permet de styliser le composant `DataGrid` en utilisant le système de style de Material UI. | `undefined` |
| `components` | `GridComponents` | Permet de remplacer les composants internes du `DataGrid` par des composants personnalisés. | `undefined` |
| `componentsProps` | `GridComponentsProps` | Permet de passer des props personnalisées aux composants internes du `DataGrid`. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_3_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_4_END

## `DataGridPro`

Le composant `DataGridPro` est une version améliorée du `DataGrid` avec des fonctionnalités supplémentaires telles que le tri, le filtrage et la sélection de colonnes, ainsi que la possibilité d'exporter les données.

GRAVITY_TRANSLATION_BLOCK_5_END

### Props

Le composant `DataGridPro` hérite de toutes les props du `DataGrid` et ajoute les props suivantes :

| Nom de la prop | Type | Description | Valeur par défaut |
|---|---|---|---|
| `autoPageSize` | `boolean` | Si `true`, le tableau de données ajustera automatiquement la taille de la page pour afficher toutes les lignes. | `false` |
| `columnGroupingModel` | `Array<GridColumnGroup>` | Un tableau d'objets décrivant les groupes de colonnes. Permet de créer des en-têtes de colonnes imbriqués. | `[]` |
| `csvOptions` | `GridCsvExportOptions` | Options pour l'exportation CSV. | `undefined` |
| `disableExport` | `boolean` | Si `true`, désactive le bouton d'exportation dans le pied de page. | `false` |
| `excelOptions` | `GridExcelExportOptions` | Options pour l'exportation Excel. | `undefined` |
| `filterFormProps` | `GridFilterFormProps` | Props pour le formulaire de filtre. | `undefined` |
| `getEstimatedRowHeight` | `(params: GridRowParams) => number` | Une fonction qui retourne la hauteur estimée d'une ligne. Utile pour optimiser la virtualisation lorsque les hauteurs de ligne varient. | `() => rowHeight` |
| `getTogglableColumns` | `() => GridColumnVisibilityModel` | Une fonction qui retourne un objet définissant les colonnes qui peuvent être activées ou désactivées. | `() => {}` |
| `isRowPinned` | `(rowId: GridRowId) => boolean` | Une fonction qui détermine si une ligne est épinglée. Les lignes épinglées restent visibles en haut ou en bas du tableau lors du défilement. | `() => false` |
| `onColumnVisibilityChange` | `(model: GridColumnVisibilityModel) => void` | Callback déclenché lorsque la visibilité d'une colonne change. | `() => {}` |
| `onRowPinningChange` | `(model: GridRowPinningState) => void` | Callback déclenché lorsque l'état d'épinglage d'une ligne change. | `() => {}` |
| `pinnedColumns` | `GridPinnedColumns` | Définit les colonnes qui doivent être épinglées à gauche ou à droite. | `undefined` |
| `rowPinning` | `GridRowPinningState` | Définit l'état d'épinglage des lignes. | `undefined` |
| `treeData` | `boolean` | Si `true`, active le mode arborescence pour afficher les données hiérarchiques. | `false` |
| `treeDataGetDetailPanelContent` | `(params: GridRowParams) => React.ReactNode` | Une fonction qui retourne le contenu du panneau de détails pour une ligne en mode arborescence. | `undefined` |
| `treeDataKey` | `string` | La clé utilisée pour identifier les relations parent-enfant dans les données en mode arborescence. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_6_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_7_END

## `DataGridPremium`

Le composant `DataGridPremium` est la version la plus complète du `DataGrid`, offrant toutes les fonctionnalités de `DataGridPro` ainsi que des fonctionnalités avancées telles que la planification de cellules, la mise en évidence des cellules et des lignes, et la gestion des dépendances entre les cellules.

GRAVITY_TRANSLATION_BLOCK_8_END

### Props

Le composant `DataGridPremium` hérite de toutes les props des composants `DataGrid` et `DataGridPro` et ajoute les props suivantes :

| Nom de la prop | Type | Description | Valeur par défaut |
|---|---|---|---|
| `cellFocusRing` | `boolean` | Si `true`, affiche un anneau de mise en évidence autour de la cellule active. | `true` |
| `cellSelection` | `boolean` | Si `true`, active la sélection de cellules. | `false` |
| `disableMultipleRowPinning` | `boolean` | Si `true`, désactive l'épinglage de plusieurs lignes. | `false` |
| `editRowsModel` | `GridEditRowsModel` | Un objet qui contrôle l'état d'édition des lignes. Permet de gérer l'édition de manière impérative. | `undefined` |
| `getCellClassName` | `(params: GridCellParams) => string` | Une fonction qui retourne une classe CSS personnalisée pour une cellule. | `() => ''` |
| `getDetailPanelContent` | `(params: GridRowParams) => React.ReactNode` | Une fonction qui retourne le contenu du panneau de détails pour une ligne. | `undefined` |
| `getDetailPanelHeight` | `(params: GridRowParams) => number` | Une fonction qui retourne la hauteur du panneau de détails pour une ligne. | `() => 500` |
| `getEstimatedRowHeight` | `(params: GridRowParams) => number` | Une fonction qui retourne la hauteur estimée d'une ligne. Utile pour optimiser la virtualisation lorsque les hauteurs de ligne varient. | `() => rowHeight` |
| `getTreeDataPath` | `(row: GridRowData) => GridArrayPath` | Une fonction qui retourne le chemin d'une ligne dans une structure arborescente. | `(row) => row.path` |
| `hideFooterPagination` | `boolean` | Si `true`, masque la pagination du pied de page. | `false` |
| `hideFooterRowCount` | `boolean` | Si `true`, masque le compteur de lignes dans le pied de page. | `false` |
| `hideFooterSelectedRowCount` | `boolean` | Si `true`, masque le compteur de lignes sélectionnées dans le pied de page. | `false` |
| `isCellEditable` | `(params: GridCellParams) => boolean` | Une fonction qui détermine si une cellule est éditable. | `() => false` |
| `isRowSticky` | `(rowId: GridRowId) => boolean` | Une fonction qui détermine si une ligne est "collante" (sticky). Les lignes collantes restent visibles en haut du tableau lors du défilement. | `() => false` |
| `onCellClick` | `(params: GridCellParams, event: MuiEvent) => void` | Callback déclenché lorsqu'une cellule est cliquée. | `() => {}` |
| `onCellEditCommit` | `(params: GridCellEditCommitParams) => void` | Callback déclenché lorsqu'une cellule est validée après édition. | `() => {}` |
| `onRowGroupingFieldChange` | `(field: string) => void` | Callback déclenché lorsque le champ de regroupement de lignes change. | `() => {}` |
| `onRowUpdateError` | `(error: Error, row: GridRowData) => void` | Callback déclenché en cas d'erreur lors de la mise à jour d'une ligne. | `() => {}` |
| `rowGroupingField` | `string` | Le champ à utiliser pour regrouper les lignes. | `undefined` |
| `rowSelectionToggleAllItems` | `boolean` | Si `true`, la sélection de toutes les lignes sera activée par défaut. | `false` |
| `showCellRightBorder` | `boolean` | Si `true`, affiche une bordure à droite de chaque cellule. | `false` |
| `showColumnRightBorder` | `boolean` | Si `true`, affiche une bordure à droite de chaque colonne. | `false` |
| `slotProps` | `GridSlotsProps` | Permet de passer des props personnalisées aux slots internes du `DataGridPremium`. Similaire à `componentsProps` mais plus spécifique aux slots. | `undefined` |
| `slots` | `GridSlots` | Permet de remplacer les slots internes du `DataGridPremium` par des slots personnalisés. Similaire à `components` mais plus spécifique aux slots. | `undefined` |
| `stickyRows` | `GridStickyRows` | Définit les lignes qui doivent être collantes (sticky). | `undefined` |

GRAVITY_TRANSLATION_BLOCK_9_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_10_END