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
les marges intérieures, le rayon des coins et la taille des contrôles de la ligne ; `xl` passe également le
texte à `body-2`. Les hauteurs correspondent à celles des contrôles — 24, 28, 36 et 44px — et, comme pour les
contrôles, les marges intérieures du bloc proviennent de la hauteur : une seule ligne remplit exactement la ligne, chaque ligne suivante ajoute sa hauteur de ligne. Les marges intérieures augmentent avec la taille — 8, 12, 16 et 16px. Une ligne sans `size` a la hauteur, les marges intérieures et le rayon de `m` avec les contrôles de la vue de base ; à l'intérieur d'une `<List>`, chaque ligne obtient la taille de la liste.

<ListItemViewSizes />

## Slots

Le contenu d'une ligne est ses enfants, et le reste est dans les props : `startContent` pour une icône de tête
ou un avatar, `description` pour la deuxième ligne, `endContent` pour ce qui termine la ligne — une
étiquette, un raccourci, une action.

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

`selectionStyle` indique comment une ligne sélectionnée est affichée : `highlight` teinte la ligne, `check` réserve un emplacement pour une coche devant le contenu, `none` n'affiche rien pour indiquer la sélection — pour une ligne qui l'indique dans son propre contenu. La prop n'a pas de valeur par défaut : une ligne `selected` sans elle ressemble à n'importe quelle autre. À l'intérieur d'une `<List>`, la liste choisit elle-même le style — `check` pour une sélection multiple, `highlight` pour une seule.

<ListItemViewSelection />

L'emplacement de la coche est réservé pour chaque ligne d'une liste, sélectionnée ou non, afin que le contenu des lignes ne saute pas lors du changement de sélection.

## Imbrication et repliement

`nestedLevel` décale une ligne en fonction de la profondeur d'un arbre, et `collapsible` donne à une ligne le sélecteur de sa branche : `collapsed` est son état et `onCollapseChange` son gestionnaire. Un clic sur la ligne elle-même bascule également la branche, sauf si la ligne a son propre `onClick`.

Le sélecteur est une décoration : il porte `aria-hidden` et est hors de l'ordre de tabulation, de sorte que la ligne elle-même est le seul moyen d'accéder à la branche. L'`aria-expanded` de la ligne vous appartient.

<ListItemViewNesting />

## Poignée de glisser-déposer

`dragHandle` remplit l'emplacement le plus externe d'une ligne, devant le retrait, le sélecteur de repliement et la coche, de sorte que la poignée d'une liste réorganisable reste sur le bord de la ligne, quoi qu'il en soit du reste du contenu de la ligne. La vue ne sait rien du glisser-déposer : les props de la bibliothèque résident sur l'élément que vous passez.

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

Le composant `DataGrid` est une implémentation de tableau de données hautement personnalisable et performante.

GRAVITY_TRANSLATION_BLOCK_2_END

### `DataGrid` Props

| Nom de la prop | Type | Description | Valeur par défaut |
|---|---|---|---|
| `columnVisibilityModel` | `GridColumnVisibilityModel` | Un objet qui contrôle la visibilité des colonnes. | `null` |
| `columns` | `GridColumns` | Un tableau d'objets `GridColDef` qui définissent les colonnes du tableau. | `[]` |
| `components` | `DataGridComponents` | Un objet qui permet de remplacer les composants par défaut du tableau. | `null` |
| `componentsProps` | `DataGridComponentsProps` | Un objet qui permet de passer des props aux composants du tableau. | `null` |
| `density` | `'standard'` \| `'compact'` \| `'comfortable'` | La densité du tableau. | `'standard'` |
| `editMode` | `'cell'` \| `'row'` | Le mode d'édition du tableau. | `'cell'` |
| `error` | `string` | Un message d'erreur à afficher dans le tableau. | `null` |
| `filterModel` | `GridFilterModel` | Un objet qui contrôle le filtrage des lignes. | `null` |
| `getDetailPanelContent` | `GridGetDetailPanelContent` | Une fonction qui retourne le contenu du panneau de détails pour une ligne donnée. | `null` |
| `getDetailPanelHeight` | `GridGetDetailPanelHeight` | Une fonction qui retourne la hauteur du panneau de détails pour une ligne donnée. | `null` |
| `hideFooter` | `boolean` | Si `true`, le pied de page du tableau sera masqué. | `false` |
| `hideHeader` | `boolean` | Si `true`, l'en-tête du tableau sera masqué. | `false` |
| `initialState` | `DataGridInitialState` | L'état initial du tableau. | `null` |
| `isRowSelectable` | `GridIsRowSelectable` | Une fonction qui détermine si une ligne est sélectionnable. | `null` |
| `localeText` | `GridLocaleText` | Un objet qui permet de personnaliser le texte affiché dans le tableau. | `null` |
| `loading` | `boolean` | Si `true`, un indicateur de chargement sera affiché. | `false` |
| `onCellClick` | `GridCallbackDetails` | Callback déclenché lorsqu'une cellule est cliquée. | `null` |
| `onCellDoubleClick` | `GridCallbackDetails` | Callback déclenché lorsqu'une cellule est double-cliquée. | `null` |
| `onColumnHeaderClick` | `GridCallbackDetails` | Callback déclenché lorsqu'un en-tête de colonne est cliqué. | `null` |
| `onColumnHeaderDoubleClick` | `GridCallbackDetails` | Callback déclenché lorsqu'un en-tête de colonne est double-cliqué. | `null` |
| `onColumnHeaderFocus` | `GridCallbackDetails` | Callback déclenché lorsqu'un en-tête de colonne obtient le focus. | `null` |
| `onColumnHeaderOut` | `GridCallbackDetails` | Callback déclenché lorsqu'une souris sort d'un en-tête de colonne. | `null` |
| `onColumnHeaderOver` | `GridCallbackDetails` | Callback déclenché lorsqu'une souris survole un en-tête de colonne. | `null` |
| `onColumnOrderChange` | `GridCallbackDetails` | Callback déclenché lorsque l'ordre des colonnes change. | `null` |
| `onColumnPin` | `GridCallbackDetails` | Callback déclenché lorsqu'une colonne est épinglée. | `null` |
| `onColumnResize` | `GridCallbackDetails` | Callback déclenché lorsqu'une colonne est redimensionnée. | `null` |
| `onColumnUnsort` | `GridCallbackDetails` | Callback déclenché lorsqu'une colonne est désortée. | `null` |
| `onColumnVisibilityChange` | `GridCallbackDetails` | Callback déclenché lorsque la visibilité d'une colonne change. | `null` |
| `onColumnWidthChange` | `GridCallbackDetails` | Callback déclenché lorsque la largeur d'une colonne change. | `null` |
| `onRowActivated` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne est activée. | `null` |
| `onRowClick` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne est cliquée. | `null` |
| `onRowDoubleClick` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne est double-cliquée. | `null` |
| `onRowEditStart` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne commence à être éditée. | `null` |
| `onRowEditStop` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne arrête d'être éditée. | `null` |
| `onRowFocus` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne obtient le focus. | `null` |
| `onRowOut` | `GridCallbackDetails` | Callback déclenché lorsqu'une souris sort d'une ligne. | `null` |
| `onRowOver` | `GridCallbackDetails` | Callback déclenché lorsqu'une souris survole une ligne. | `null` |
| `onRowPin` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne est épinglée. | `null` |
| `onRowSelectionStateChange` | `GridCallbackDetails` | Callback déclenché lorsque l'état de sélection d'une ligne change. | `null` |
| `onRowSpacingChange` | `GridCallbackDetails` | Callback déclenché lorsque l'espacement d'une ligne change. | `null` |
| `onRowUnPin` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne est désépinglée. | `null` |
| `onSelectionModelChange` | `GridCallbackDetails` | Callback déclenché lorsque le modèle de sélection change. | `null` |
| `onSortModelChange` | `GridCallbackDetails` | Callback déclenché lorsque le modèle de tri change. | `null` |
| `page` | `number` | La page actuelle du tableau. | `0` |
| `pageSize` | `number` | Le nombre de lignes par page. | `100` |
| `rows` | `GridRows` | Un tableau d'objets qui représentent les lignes du tableau. | `[]` |
| `rowsPerPageOptions` | `number[]` | Un tableau d'options pour le nombre de lignes par page. | `[25, 50, 100]` |
| `rowSelection` | `boolean` \| `'multiple'` \| `'single'` | Si `true`, la sélection de ligne est activée. Peut être `'multiple'` ou `'single'` pour spécifier le mode de sélection. | `false` |
| `rowHeight` | `number` \| `'auto'` | La hauteur des lignes. Peut être `'auto'` pour ajuster automatiquement la hauteur. | `52` |
| `sortingMode` | `'client'` \| `'server'` | Le mode de tri du tableau. | `'client'` |
| `signature` | `string` | Une signature pour identifier le composant. | `null` |
| `slotProps` | `DataGridSlotProps` | Un objet qui permet de passer des props aux slots du tableau. | `null` |
| `slots` | `DataGridSlots` | Un objet qui permet de remplacer les slots par défaut du tableau. | `null` |
| `sortingOrder` | `GridSortDirection[]` | L'ordre de tri des colonnes. | `null` |
| `sx` | `SxProps` | Les styles à appliquer au composant. | `null` |
| `unstable_headerFilters` | `boolean` | Si `true`, les filtres d'en-tête de colonne sont activés. | `false` |
| `value` | `any` | La valeur du tableau. | `null` |

GRAVITY_TRANSLATION_BLOCK_3_END

### `DataGrid` Slots

| Nom du slot | Description | Composant par défaut |
|---|---|---|
| `columnHeader` | Le composant d'en-tête de colonne. | `GridColumnHeader` |
| `columnHeaderFilterIconButton` | Le bouton d'icône du filtre d'en-tête de colonne. | `GridColumnHeaderFilterIconButton` |
| `columnHeaderMenu` | Le menu d'en-tête de colonne. | `GridColumnHeaderMenu` |
| `columnHeaderSortingIcon` | L'icône de tri d'en-tête de colonne. | `GridColumnHeaderSortingIcon` |
| `detailPanel` | Le composant du panneau de détails. | `GridDetailPanel` |
| `footer` | Le composant du pied de page. | `DataGridFooter` |
| `header` | Le composant d'en-tête. | `DataGridHeader` |
| `noResultsOverlay` | La superposition lorsqu'aucun résultat n'est trouvé. | `GridNoResultsOverlay` |
| `noRowsOverlay` | La superposition lorsqu'il n'y a pas de lignes. | `GridNoRowsOverlay` |
| `row` | Le composant de ligne. | `GridRow` |
| `rowCheckbox` | La case à cocher de ligne. | `GridRowCheckbox` |
| `rowNumber` | Le numéro de ligne. | `GridRowNumber` |
| `toolbar` | Le composant de la barre d'outils. | `DataGridToolbar` |

GRAVITY_TRANSLATION_BLOCK_4_END

### `DataGrid` Component Props

| Nom de la prop | Type | Description | Valeur par défaut |
|---|---|---|---|
| `actions` | `GridActions` | Un objet qui contient des méthodes pour interagir avec le tableau. | `null` |
| `apiRef` | `GridApiRef` | Une référence à l'API du tableau. | `null` |
| `autoHeight` | `boolean` | Si `true`, la hauteur du tableau s'ajustera automatiquement au contenu. | `false` |
| `autoPageSize` | `boolean` | Si `true`, la taille de la page s'ajustera automatiquement au contenu. | `false` |
| `checkboxSelection` | `boolean` | Si `true`, une colonne de cases à cocher sera ajoutée pour la sélection de lignes. | `false` |
| `columnBuffer` | `number` | Le nombre de colonnes à rendre en dehors de la vue. | `2` |
| `columnGroupingModel` | `GridColumnGroupingModel` | Un tableau d'objets qui définissent les groupes de colonnes. | `[]` |
| `columnVisibilityModel` | `GridColumnVisibilityModel` | Un objet qui contrôle la visibilité des colonnes. | `null` |
| `columns` | `GridColumns` | Un tableau d'objets `GridColDef` qui définissent les colonnes du tableau. | `[]` |
| `components` | `DataGridComponents` | Un objet qui permet de remplacer les composants par défaut du tableau. | `null` |
| `componentsProps` | `DataGridComponentsProps` | Un objet qui permet de passer des props aux composants du tableau. | `null` |
| `csvOptions` | `GridCsvExportOptions` | Options pour l'exportation CSV. | `null` |
| `density` | `'standard'` \| `'compact'` \| `'comfortable'` | La densité du tableau. | `'standard'` |
| `disableAutoSize` | `boolean` | Si `true`, la taille automatique des colonnes sera désactivée. | `false` |
| `disableChildrenFiltering` | `boolean` | Si `true`, le filtrage des enfants sera désactivé. | `false` |
| `disableChildrenSorting` | `boolean` | Si `true`, le tri des enfants sera désactivé. | `false` |
| `disableColumnFilter` | `boolean` | Si `true`, le filtrage des colonnes sera désactivé. | `false` |
| `disableColumnMenu` | `boolean` | Si `true`, le menu des colonnes sera désactivé. | `false` |
| `disableColumnReorder` | `boolean` | Si `true`, la réorganisation des colonnes sera désactivée. | `false` |
| `disableColumnResize` | `boolean` | Si `true`, le redimensionnement des colonnes sera désactivé. | `false` |
| `disableColumnSelector` | `boolean` | Si `true`, le sélecteur de colonnes sera désactivé. | `false` |
| `disableColumnSorting` | `boolean` | Si `true`, le tri des colonnes sera désactivé. | `false` |
| `disableDensitySelector` | `boolean` | Si `true`, le sélecteur de densité sera désactivé. | `false` |
| `disableExport` | `boolean` | Si `true`, l'exportation sera désactivée. | `false` |
| `disableRowPinning` | `boolean` | Si `true`, l'épinglage des lignes sera désactivé. | `false` |
| `disableRowSelection` | `boolean` | Si `true`, la sélection de lignes sera désactivée. | `false` |
| `disableRowSpacing` | `boolean` | Si `true`, l'espacement des lignes sera désactivé. | `false` |
| `disableRowVirtualization` | `boolean` | Si `true`, la virtualisation des lignes sera désactivée. | `false` |
| `editMode` | `'cell'` \| `'row'` | Le mode d'édition du tableau. | `'cell'` |
| `error` | `string` | Un message d'erreur à afficher dans le tableau. | `null` |
| `experimentalFeatures` | `GridExperimentalFeatures` | Fonctionnalités expérimentales à activer. | `null` |
| `filterDebounceMs` | `number` | Le délai en millisecondes avant que le filtrage ne soit appliqué. | `300` |
| `filterModel` | `GridFilterModel` | Un objet qui contrôle le filtrage des lignes. | `null` |
| `getDetailPanelContent` | `GridGetDetailPanelContent` | Une fonction qui retourne le contenu du panneau de détails pour une ligne donnée. | `null` |
| `getDetailPanelHeight` | `GridGetDetailPanelHeight` | Une fonction qui retourne la hauteur du panneau de détails pour une ligne donnée. | `null` |
| `getEstimatedRowHeight` | `() => number` | Une fonction qui retourne la hauteur estimée d'une ligne. | `null` |
| `getRowId` | `GridRowIdGetter` | Une fonction qui retourne l'ID d'une ligne. | `null` |
| `hideFooter` | `boolean` | Si `true`, le pied de page du tableau sera masqué. | `false` |
| `hideHeader` | `boolean` | Si `true`, l'en-tête du tableau sera masqué. | `false` |
| `id` | `string` | L'ID du tableau. | `null` |
| `initialState` | `DataGridInitialState` | L'état initial du tableau. | `null` |
| `isRowSelectable` | `GridIsRowSelectable` | Une fonction qui détermine si une ligne est sélectionnable. | `null` |
| `localeText` | `GridLocaleText` | Un objet qui permet de personnaliser le texte affiché dans le tableau. | `null` |
| `logger` | `GridLogger` | Un objet pour enregistrer les messages du tableau. | `null` |
| `logLevel` | `GridLogLevel` | Le niveau de journalisation. | `'info'` |
| `loading` | `boolean` | Si `true`, un indicateur de chargement sera affiché. | `false` |
| `onActiveInteractionChange` | `GridCallbackDetails` | Callback déclenché lorsque l'interaction active change. | `null` |
| `onCellClick` | `GridCallbackDetails` | Callback déclenché lorsqu'une cellule est cliquée. | `null` |
| `onCellDoubleClick` | `GridCallbackDetails` | Callback déclenché lorsqu'une cellule est double-cliquée. | `null` |
| `onCellFocus` | `GridCallbackDetails` | Callback déclenché lorsqu'une cellule obtient le focus. | `null` |
| `onCellKeyDown` | `GridCallbackDetails` | Callback déclenché lorsqu'une touche est enfoncée dans une cellule. | `null` |
| `onCellModeChange` | `GridCallbackDetails` | Callback déclenché lorsque le mode d'une cellule change. | `null` |
| `onCellOut` | `GridCallbackDetails` | Callback déclenché lorsqu'une souris sort d'une cellule. | `null` |
| `onCellOver` | `GridCallbackDetails` | Callback déclenché lorsqu'une souris survole une cellule. | `null` |
| `onColumnHeaderAriaAttributesChange` | `GridCallbackDetails` | Callback déclenché lorsque les attributs ARIA d'un en-tête de colonne changent. | `null` |
| `onColumnHeaderClick` | `GridCallbackDetails` | Callback déclenché lorsqu'un en-tête de colonne est cliqué. | `null` |
| `onColumnHeaderDoubleClick` | `GridCallbackDetails` | Callback déclenché lorsqu'un en-tête de colonne est double-cliqué. | `null` |
| `onColumnHeaderFocus` | `GridCallbackDetails` | Callback déclenché lorsqu'un en-tête de colonne obtient le focus. | `null` |
| `onColumnHeaderOut` | `GridCallbackDetails` | Callback déclenché lorsqu'une souris sort d'un en-tête de colonne. | `null` |
| `onColumnHeaderOver` | `GridCallbackDetails` | Callback déclenché lorsqu'une souris survole un en-tête de colonne. | `null` |
| `onColumnOrderChange` | `GridCallbackDetails` | Callback déclenché lorsque l'ordre des colonnes change. | `null` |
| `onColumnPin` | `GridCallbackDetails` | Callback déclenché lorsqu'une colonne est épinglée. | `null` |
| `onColumnResize` | `GridCallbackDetails` | Callback déclenché lorsqu'une colonne est redimensionnée. | `null` |
| `onColumnResizeStart` | `GridCallbackDetails` | Callback déclenché lorsqu'un redimensionnement de colonne commence. | `null` |
| `onColumnResizeStop` | `GridCallbackDetails` | Callback déclenché lorsqu'un redimensionnement de colonne s'arrête. | `null` |
| `onColumnSorted` | `GridCallbackDetails` | Callback déclenché lorsqu'une colonne est triée. | `null` |
| `onColumnUnsort` | `GridCallbackDetails` | Callback déclenché lorsqu'une colonne est désortée. | `null` |
| `onColumnVisibilityChange` | `GridCallbackDetails` | Callback déclenché lorsque la visibilité d'une colonne change. | `null` |
| `onColumnWidthChange` | `GridCallbackDetails` | Callback déclenché lorsque la largeur d'une colonne change. | `null` |
| `onRowActivated` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne est activée. | `null` |
| `onRowClick` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne est cliquée. | `null` |
| `onRowDoubleClick` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne est double-cliquée. | `null` |
| `onRowEditStart` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne commence à être éditée. | `null` |
| `onRowEditStop` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne arrête d'être éditée. | `null` |
| `onRowFocus` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne obtient le focus. | `null` |
| `onRowOut` | `GridCallbackDetails` | Callback déclenché lorsqu'une souris sort d'une ligne. | `null` |
| `onRowOver` | `GridCallbackDetails` | Callback déclenché lorsqu'une souris survole une ligne. | `null` |
| `onRowPin` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne est épinglée. | `null` |
| `onRowPinningChange` | `GridCallbackDetails` | Callback déclenché lorsque l'épinglage d'une ligne change. | `null` |
| `onRowSelectionStateChange` | `GridCallbackDetails` | Callback déclenché lorsque l'état de sélection d'une ligne change. | `null` |
| `onRowSpacingChange` | `GridCallbackDetails` | Callback déclenché lorsque l'espacement d'une ligne change. | `null` |
| `onRowUnPin` | `GridCallbackDetails` | Callback déclenché lorsqu'une ligne est désépinglée. | `null` |
| `onSelectionModelChange` | `GridCallbackDetails` | Callback déclenché lorsque le modèle de sélection change. | `null` |
| `onSortModelChange` | `GridCallbackDetails` | Callback déclenché lorsque le modèle de tri change. | `null` |
| `page` | `number` | La page actuelle du tableau. | `0` |
| `pageSize` | `number` | Le nombre de lignes par page. | `100` |
| `pagination` | `boolean` | Si `true`, la pagination est activée. | `false` |
| `paginationMode` | `'client'` \| `'server'` | Le mode de pagination du tableau. | `'client'` |
| `preferencePanel` | `GridPreferencePanelSlots` | Les slots du panneau de préférences. | `null` |
| `preferencePanelText` | `GridPreferencePanelTexts` | Le texte du panneau de préférences. | `null` |
| `processRowUpdate` | `(newRow: GridRowModel, oldRow: GridRowModel) => GridRowModel` | Une fonction qui traite la mise à jour d'une ligne. | `null` |
| `rowCount` | `number` | Le nombre total de lignes. | `0` |
| `rows` | `GridRows` | Un tableau d'objets qui représentent les lignes du tableau. | `[]` |
| `rowsLoading` | `boolean` | Si `true`, un indicateur de chargement des lignes sera affiché. | `false` |
| `rowsPerPageOptions` | `number[]` | Un tableau d'options pour le nombre de lignes par page. | `[25, 50, 100]` |
| `rowSelection` | `boolean` \| `'multiple'` \| `'single'` | Si `true`, la sélection de ligne est activée. Peut être `'multiple'` ou `'single'` pour spécifier le mode de sélection. | `false` |
| `rowHeight` | `number` \| `'auto'` | La hauteur des lignes. Peut être `'auto'` pour ajuster automatiquement la hauteur. | `52` |
| `rowSpacingHeight` | `number` | L'espacement entre les lignes. | `0` |
| `scrollbarSize` | `number` | La taille de la barre de défilement. | `0` |
| `selectionModel` | `GridSelectionModel` | Le modèle de sélection des lignes. | `null` |
| `signature` | `string` | Une signature pour identifier le composant. | `null` |
| `slotProps` | `DataGridSlotProps` | Un objet qui permet de passer des props aux slots du tableau. | `null` |
| `slots` | `DataGridSlots` | Un objet qui permet de remplacer les slots par défaut du tableau. | `null` |
| `sortModel` | `GridSortModel` | Un tableau d'objets qui définissent le tri des colonnes. | `null` |
| `sortingMode` | `'client'` \| `'server'` | Le mode de tri du tableau. | `'client'` |
| `sortingOrder` | `GridSortDirection[]` | L'ordre de tri des colonnes. | `null` |
| `sx` | `SxProps` | Les styles à appliquer au composant. | `null` |
| `unstable_headerFilters` | `boolean` | Si `true`, les filtres d'en-tête de colonne sont activés. | `false` |
| `value` | `any` | La valeur du tableau. | `null` |
| `virtualization` | `boolean` | Si `true`, la virtualisation est activée. | `true` |

GRAVITY_TRANSLATION_BLOCK_5_END

### `GridColDef`

Les objets `GridColDef` définissent les colonnes du tableau.

GRAVITY_TRANSLATION_BLOCK_6_END

| Nom de la prop | Type | Description | Valeur par défaut |
|---|---|---|---|
| `align` | `'left'` \| `'center'` \| `'right'` | L'alignement du contenu de la cellule. | `'left'` |
| `cellClassName` | `string` \| `((params: GridCellParams) => string)` | Une classe CSS à appliquer à la cellule. | `null` |
| `description` | `string` | La description de la colonne. | `null` |
| `editable` | `boolean` | Si `true`, la cellule est éditable. | `false` |
| `field` | `string` | Le nom du champ de la colonne. | `null` |
| `filterOperators` | `GridFilterOperator[]` | Les opérateurs de filtre disponibles pour la colonne. | `null` |
| `filterable` | `boolean` | Si `true`, la colonne est filtrable. | `true` |
| `getApplyQuickFilterFn` | `(filterItem: GridFilterItem, column: GridColDef) => GridFilterFn | null` | Une fonction qui retourne une fonction de filtre rapide. | `null` |
| `getActions` | `(params: GridRowParams) => GridActionsColDef[]` | Une fonction qui retourne les actions à afficher dans la colonne. | `null` |
| `getEstimatedColumnWidth` | `(params: GridHeaderParams) => number` | Une fonction qui retourne la largeur estimée de la colonne. | `null` |
| `getRenderCell` | `(params: GridCellParams) => React.ReactNode` | Une fonction qui retourne le contenu de la cellule. | `null` |
| `getRenderHeader` | `(params: GridHeaderParams) => React.ReactNode` | Une fonction qui retourne le contenu de l'en-tête de colonne. | `null` |
| `headerAlign` | `'left'` \| `'center'` \| `'right'` | L'alignement de l'en-tête de colonne. | `null` |
| `headerClassName` | `string` \| `((params: GridHeaderParams) => string)` | Une classe CSS à appliquer à l'en-tête de colonne. | `null` |
| `hide` | `boolean` | Si `true`, la colonne est masquée. | `false` |
| `hideable` | `boolean` | Si `true`, la colonne peut être masquée. | `true` |
| `id` | `GridValidRowKey` | L'ID de la colonne. | `null` |
| `maxWidth` | `number` | La largeur maximale de la colonne. | `null` |
| `minWidth` | `number` | La largeur minimale de la colonne. | `100` |
| `renderCell` | `(params: GridCellParams) => React.ReactNode` | Une fonction qui retourne le contenu de la cellule. | `null` |
| `renderHeader` | `(params: GridHeaderParams) => React.ReactNode` | Une fonction qui retourne le contenu de l'en-tête de colonne. | `null` |
| `renderHeaderFilterIcon` | `(params: GridHeaderFilterIconParams) => React.ReactNode` | Une fonction qui retourne l'icône du filtre d'en-tête de colonne. | `null` |
| `renderHeaderMenuIcon` | `(params: GridHeaderMenuIconParams) => React.ReactNode` | Une fonction qui retourne l'icône du menu d'en-tête de colonne. | `null` |
| `renderHeaderSortIcon` | `(params: GridHeaderSortIconParams) => React.ReactNode` | Une fonction qui retourne l'icône de tri d'en-tête de colonne. | `null` |
| `resizable` | `boolean` | Si `true`, la colonne est redimensionnable. | `true` |
| `sortable` | `boolean` | Si `true`, la colonne est triable. | `true` |
| `type` | `'string'` \| `'number'` \| `'date'` \| `'dateTime'` \| `'boolean'` \| `'singleSelect'` | Le type de données de la colonne. | `'string'` |
| `valueGetter` | `(params: GridValueGetterParams) => any` | Une fonction qui retourne la valeur de la cellule. | `null` |
| `valueFormatter` | `(value: any) => string` | Une fonction qui formate la valeur de la cellule. | `null` |
| `valueParser` | `(value: any) => any` | Une fonction qui parse la valeur de la cellule. | `null` |
| `valueSetter` | `(value: any, row: GridRowModel) => GridRowModel` | Une fonction qui définit la valeur de la cellule. | `null` |
| `width` | `number` | La largeur de la colonne. | `null` |

GRAVITY_TRANSLATION_BLOCK_7_END

### `GridRowParams`

Les objets `GridRowParams` contiennent des informations sur une ligne.

GRAVITY_TRANSLATION_BLOCK_8_END

| Nom de la prop | Type | Description |
|---|---|---|
| `api` | `GridApi` | L'API du tableau. |
| `columns` | `GridColumns` | Le tableau des colonnes. |
| `density` | `'standard'` \| `'compact'` \| `'comfortable'` | La densité du tableau. |
| `formattedValue` | `any` | La valeur formatée de la cellule. |
| `id` | `GridValidRowKey` | L'ID de la ligne. |
| `isFirstVisible` | `boolean` | Si `true`, la ligne est la première visible. |
| `isLastVisible` | `boolean` | Si `true`, la ligne est la dernière visible. |
| `row` | `GridRowModel` | Les données de la ligne. |
| `rowIndex` | `number` | L'index de la ligne. |
| `selected` | `boolean` | Si `true`, la ligne est sélectionnée. |
| `value` | `any` | La valeur de la cellule. |

GRAVITY_TRANSLATION_BLOCK_9_END

### `GridCellParams`

Les objets `GridCellParams` contiennent des informations sur une cellule.

GRAVITY_TRANSLATION_BLOCK_10_END

| Nom de la prop | Type | Description |
|---|---|---|
| `api` | `GridApi` | L'API du tableau. |
| `cellMode` | `'view'` \| `'edit'` | Le mode de la cellule. |
| `colDef` | `GridColDef` | La définition de la colonne. |
| `error` | `string` | Une erreur associée à la cellule. |
| `field` | `string` | Le nom du champ de la colonne. |
| `formattedValue` | `any` | La valeur formatée de la cellule. |
| `id` | `GridValidRowKey` | L'ID de la ligne. |
| `isEditable` | `boolean` | Si `true`, la cellule est éditable. |
| `isFirstVisible` | `boolean` | Si `true`, la cellule est la première visible. |
| `isLastVisible` | `boolean` | Si `true`, la cellule est la dernière visible. |
| `row` | `GridRowModel` | Les données de la ligne. |
| `rowIndex` | `number` | L'index de la ligne. |
| `value` | `any` | La valeur de la cellule. |

GRAVITY_TRANSLATION_BLOCK_11_END

### `GridHeaderParams`

Les objets `GridHeaderParams` contiennent des informations sur un en-tête de colonne.

GRAVITY_TRANSLATION_BLOCK_12_END

| Nom de la prop | Type | Description |
|---|---|---|
| `api` | `GridApi` | L'API du tableau. |
| `colDef` | `GridColDef` | La définition de la colonne. |
| `columnGroup` | `GridColumnGroup` | Le groupe de colonnes. |
| `columns` | `GridColumns` | Le tableau des colonnes. |
| `hasChildren` | `boolean` | Si `true`, l'en-tête de colonne a des enfants. |
| `isSorting` | `boolean` | Si `true`, la colonne est triée. |
| `title` | `string` | Le titre de l'en-tête de colonne. |

GRAVITY_TRANSLATION_BLOCK_13_END

### `GridApi`

L'objet `GridApi` fournit des méthodes pour interagir avec le tableau.

GRAVITY_TRANSLATION_BLOCK_14_END

| Nom de la méthode | Description |
|---|---|
| `activateCell` | Active une cellule. |
| `addColumn` | Ajoute une colonne. |
| `addRow` | Ajoute une ligne. |
| `batchColumns` | Applique des modifications en lot aux colonnes. |
| `cancelCellEdit` | Annule l'édition d'une cellule. |
| `cancelRowEdit` | Annule l'édition d'une ligne. |
| `clearPreferences` | Efface les préférences utilisateur. |
| `commitCellEdit` | Valide l'édition d'une cellule. |
| `commitRowEdit` | Valide l'édition d'une ligne. |
| `contains` | Vérifie si le tableau contient un élément. |
| `deleteColumn` | Supprime une colonne. |
| `deleteRow` | Supprime une ligne. |
| `editCell` | Modifie une cellule. |
| `editRow` | Modifie une ligne. |
| `exportDataAsCsv` | Exporte les données du tableau au format CSV. |
| `exportDataAsPrint` | Exporte les données du tableau pour impression. |
| `filterRows` | Filtre les lignes du tableau. |
| `forEachNode` | Itère sur chaque nœud du tableau. |
| `getActionsCell` | Obtient les actions d'une cellule. |
| `getAllColumns` | Obtient toutes les colonnes du tableau. |
| `getAllRowIds` | Obtient tous les IDs de ligne du tableau. |
| `getCellBox` | Obtient la boîte d'une cellule. |
| `getCellMode` | Obtient le mode d'une cellule. |
| `getColumn` | Obtient une colonne par son ID. |
| `getColumnGroup` | Obtient un groupe de colonnes par son ID. |
| `getColumnHeaderElement` | Obtient l'élément d'en-tête de colonne. |
| `getColumnHeaderIndex` | Obtient l'index d'un en-tête de colonne. |
| `getColumnWidth` | Obtient la largeur d'une colonne. |
| `getColumns` | Obtient les colonnes visibles du tableau. |
| `getComputedColumnWidth` | Obtient la largeur calculée d'une colonne. |
| `getDetailPanelContent` | Obtient le contenu du panneau de détails. |
| `getDetailPanelHeight` | Obtient la hauteur du panneau de détails. |
| `getElements` | Obtient tous les éléments du tableau. |
| `getEvent` | Obtient un événement du tableau. |
| `getFilterModel` | Obtient le modèle de filtre du tableau. |
| `getFocusedCell` | Obtient la cellule focalisée. |
| `getFooter` | Obtient le pied de page du tableau. |
| `getGridRowHeight` | Obtient la hauteur d'une ligne. |
| `getHeaderFilterIcon` | Obtient l'icône du filtre d'en-tête. |
| `getHeaderMenuIcon` | Obtient l'icône du menu d'en-tête. |
| `getHeaderSortIcon` | Obtient l'icône de tri d'en-tête. |
| `getIdealColumnWidth` | Obtient la largeur idéale d'une colonne. |
| `getInfiniteRowModel` | Obtient le modèle de ligne infini. |
| `getLocaleText` | Obtient le texte localisé du tableau. |
| `getPersistedPreferences` | Obtient les préférences utilisateur persistantes. |
| `getPreferencePanel` | Obtient le panneau de préférences. |
| `getPreferencePanelText` | Obtient le texte du panneau de préférences. |
| `getPublicFilteredRows` | Obtient les lignes filtrées publiquement. |
| `getPublicSortedRows` | Obtient les lignes triées publiquement. |
| `getRow` | Obtient une ligne par son ID. |
| `getRowBox` | Obtient la boîte d'une ligne. |
| `getRowChildren` | Obtient les enfants d'une ligne. |
| `getRowCount` | Obtient le nombre total de lignes. |
| `getRowEditing` | Obtient l'état d'édition d'une ligne. |
| `getRowId` | Obtient l'ID d'une ligne. |
| `getRowIndex` | Obtient l'index d'une ligne. |
| `getRowMode` | Obtient le mode d'une ligne. |
| `getRowParams` | Obtient les paramètres d'une ligne. |
| `getRowPosition` | Obtient la position d'une ligne. |
| `getRowState` | Obtient l'état d'une ligne. |
| `getRows` | Obtient les lignes du tableau. |
| `getScrollbarSize` | Obtient la taille de la barre de défilement. |
| `getSelectionModel` | Obtient le modèle de sélection du tableau. |
| `getSortedRowIds` | Obtient les IDs de ligne triés. |
| `getSortModel` | Obtient le modèle de tri du tableau. |
| `getSortedColumns` | Obtient les colonnes triées. |
| `getState` | Obtient l'état du tableau. |
| `getVirtualization` | Obtient l'état de la virtualisation. |
| `hideColumn` | Masque une colonne. |
| `hidePreferences` | Masque le panneau de préférences. |
| `insertColumn` | Insère une colonne. |
| `insertRow` | Insère une ligne. |
| `isAnyColumnVisible` | Vérifie si une colonne est visible. |
| `isCellEditable` | Vérifie si une cellule est éditable. |
| `isCellFocused` | Vérifie si une cellule est focalisée. |
| `isColumnVisible` | Vérifie si une colonne est visible. |
| `isDate` | Vérifie si une valeur est une date. |
| `isDeepEqual` | Vérifie si deux valeurs sont profondément égales. |
| `isEvent` | Vérifie si une valeur est un événement. |
| `isFilterActive` | Vérifie si le filtrage est actif. |
| `isGroupExpanded` | Vérifie si un groupe est développé. |
| `isId` | Vérifie si une valeur est un ID. |
| `isKeyboardEvent` | Vérifie si un événement est un événement clavier. |
| `isObject` | Vérifie si une valeur est un objet. |
| `isRowExpanded` | Vérifie si une ligne est développée. |
| `isRowInvalid` | Vérifie si une ligne est invalide. |
| `isRowSelectable` | Vérifie si une ligne est sélectionnable. |
| `isRowVisible` | Vérifie si une ligne est visible. |
| `isSelectionEnabled` | Vérifie si la sélection est activée. |
| `isSortActive` | Vérifie si le tri est actif. |
| `isThemeProp` | Vérifie si une prop est une prop de thème. |
| `loadPreferences` | Charge les préférences utilisateur. |
| `lookupColumn` | Recherche une colonne par son ID. |
| `lookupRow` | Recherche une ligne par son ID. |
| `pinColumn` | Épingle une colonne. |
| `pinRow` | Épingle une ligne. |
| `prependColumn` | Ajoute une colonne au début. |
| `prependRow` | Ajoute une ligne au début. |
| `publishEvent` | Publie un événement. |
| `query` | Interroge le tableau. |
| `refitColumns` | Ajuste les colonnes à la largeur du tableau. |
| `registerStrategy` | Enregistre une stratégie. |
| `removeColumn` | Supprime une colonne. |
| `removeRow` | Supprime une ligne. |
| `renderPreview` | Rend un aperçu. |
| `resetColumn` | Réinitialise une colonne. |
| `resetColumnFilters` | Réinitialise les filtres de colonnes. |
| `resetColumnSorting` | Réinitialise le tri des colonnes. |
| `resetPreferences` | Réinitialise les préférences utilisateur. |
| `resizeColumn` | Redimensionne une colonne. |
| `restorePreferences` | Restaure les préférences utilisateur. |
| `rowToModel` | Convertit une ligne en modèle. |
| `savePreferences` | Sauvegarde les préférences utilisateur. |
| `scrollCellIntoView` | Fait défiler une cellule dans la vue. |
| `scrollRowIntoView` | Fait défiler une ligne dans la vue. |
| `selectCell` | Sélectionne une cellule. |
| `selectRow` | Sélectionne une ligne. |
| `setCellMode` | Définit le mode d'une cellule. |
| `setColumnIndex` | Définit l'index d'une colonne. |
| `setColumnWidth` | Définit la largeur d'une colonne. |
| `setColumns` | Définit les colonnes du tableau. |
| `setDetailPanelExpanded` | Définit l'état développé du panneau de détails. |
| `setFilterModel` | Définit le modèle de filtre du tableau. |
| `setFocusedCell` | Définit la cellule focalisée. |
| `setGridRowHeight` | Définit la hauteur d'une ligne. |
| `setLocaleText` | Définit le texte localisé du tableau. |
| `setPage` | Définit la page actuelle du tableau. |
| `setPageSize` | Définit la taille de la page du tableau. |
| `setPreferencePanel` | Définit le panneau de préférences. |
| `setRowChildren` | Définit les enfants d'une ligne. |
| `setRowEditing` | Définit l'état d'édition d'une ligne. |
| `setRowPosition` | Définit la position d'une ligne. |
| `setRows` | Définit les lignes du tableau. |
| `setSelectionModel` | Définit le modèle de sélection du tableau. |
| `setSortModel` | Définit le modèle de tri du tableau. |
| `setVirtualization` | Définit l'état de la virtualisation. |
| `showColumn` | Affiche une colonne. |
| `showPreferences` | Affiche le panneau de préférences. |
| `sortColumn` | Trie une colonne. |
| `stopCellEdit` | Arrête l'édition d'une cellule. |
| `stopRowEdit` | Arrête l'édition d'une ligne. |
| `unapplyPreferences` | Annule l'application des préférences utilisateur. |
| `unpinColumn` | Désépingle une colonne. |
| `unpinRow` | Désépingle une ligne. |
| `updateCell` | Met à jour une cellule. |
| `updateColumns` | Met à jour les colonnes du tableau. |
| `updatePreferencePanel` | Met à jour le panneau de préférences. |
| `updateRow` | Met à jour une ligne. |
| `updateRows` | Met à jour les lignes du tableau. |

GRAVITY_TRANSLATION_BLOCK_15_END

### `GridApiRef`

L'interface `GridApiRef` est utilisée pour obtenir une référence à l'API du tableau.

GRAVITY_TRANSLATION_BLOCK_16_END

```jsx
import * as React from 'react';
import { DataGrid, GridApiRef } from '@mui/x-data-grid';

function MyComponent() {
  const apiRef = React.useRef<GridApiRef>(null);

  const handleClick = () => {
    if (apiRef.current) {
      apiRef.current.setPageSize(5);
    }
  };

  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid apiRef={apiRef} rows={[]} columns={[]} />
      <button onClick={handleClick}>Set page size to 5</button>
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_17_END

### `GridInitialState`

L'interface `GridInitialState` est utilisée pour définir l'état initial du tableau.

GRAVITY_TRANSLATION_BLOCK_18_END

| Nom de la prop | Type | Description |
|---|---|---|
| `columns` | `GridInitialStateColumns` | L'état initial des colonnes. |
| `filter` | `GridInitialStateFilter` | L'état initial du filtre. |
| `pagination` | `GridInitialStatePagination` | L'état initial de la pagination. |
| `sorting` | `GridInitialStateSorting` | L'état initial du tri. |
| `rowSelection` | `GridInitialStateRowSelection` | L'état initial de la sélection de lignes. |

GRAVITY_TRANSLATION_BLOCK_19_END

### `GridColumnVisibilityModel`

L'interface `GridColumnVisibilityModel` est utilisée pour contrôler la visibilité des colonnes.

GRAVITY_TRANSLATION_BLOCK_20_END

```json
{
  "columnField": "visible" | "hidden"
}
```

GRAVITY_TRANSLATION_BLOCK_21_END

### `GridFilterModel`

L'interface `GridFilterModel` est utilisée pour contrôler le filtrage des lignes.

GRAVITY_TRANSLATION_BLOCK_22_END

| Nom de la prop | Type | Description |
|---|---|---|
| `items` | `GridFilterItem[]` | Un tableau d'éléments de filtre. |
| `linkOperator` | `'AND'` \| `'OR'` | L'opérateur de lien entre les éléments de filtre. |
| `quickFilterValues` | `string[]` | Les valeurs de filtre rapide. |

GRAVITY_TRANSLATION_BLOCK_23_END

### `GridFilterItem`

L'interface `GridFilterItem` représente un élément de filtre.

GRAVITY_TRANSLATION_BLOCK_24_END

| Nom de la prop | Type | Description |
|---|---|---|
| `id` | `number` | L'ID de l'élément de filtre. |
| `field` | `string` | Le champ à filtrer. |
| `operator` | `string` | L'opérateur de filtre. |
| `value` | `any` | La valeur à utiliser pour le filtre. |

GRAVITY_TRANSLATION_BLOCK_25_END

### `GridSortModel`

L'interface `GridSortModel` est utilisée pour contrôler le tri des colonnes.

GRAVITY_TRANSLATION_BLOCK_26_END

```json
[
  {
    "field": "columnField",
    "sort": "asc" | "desc" | null
  }
]
```

GRAVITY_TRANSLATION_BLOCK_27_END

### `GridSelectionModel`

L'interface `GridSelectionModel` est utilisée pour représenter le modèle de sélection des lignes.

GRAVITY_TRANSLATION_BLOCK_28_END

```json
string[] | number[]
```

GRAVITY_TRANSLATION_BLOCK_29_END

### `DataGridComponents`

L'interface `DataGridComponents` est utilisée pour remplacer les composants par défaut du tableau.

GRAVITY_TRANSLATION_BLOCK_30_END

| Nom du composant | Type | Description |
|---|---|---|
| `ColumnHeader` | `React.ComponentType<GridColumnHeaderProps>` | Le composant d'en-tête de colonne. |
| `ColumnHeaderFilterIconButton` | `React.ComponentType<GridColumnHeaderFilterIconButtonProps>` | Le bouton d'icône du filtre d'en-tête de colonne. |
| `ColumnHeaderMenu` | `React.ComponentType<GridColumnHeaderMenuProps>` | Le menu d'en-tête de colonne. |
| `ColumnHeaderSortingIcon` | `React.ComponentType<GridColumnHeaderSortingIconProps>` | L'icône de tri d'en-tête de colonne. |
| `DetailPanel` | `React.ComponentType<GridDetailPanelProps>` | Le composant du panneau de détails. |
| `Footer` | `React.ComponentType<DataGridFooterProps>` | Le composant du pied de page. |
| `Header` | `React.ComponentType<DataGridHeaderProps>` | Le composant d'en-tête. |
| `NoResultsOverlay` | `React.ComponentType<GridOverlayProps>` | La superposition lorsqu'aucun résultat n'est trouvé. |
| `NoRowsOverlay` | `React.ComponentType<GridOverlayProps>` | La superposition lorsqu'il n'y a pas de lignes. |
| `Row` | `React.ComponentType<GridRowProps>` | Le composant de ligne. |
| `RowCheckbox` | `React.ComponentType<GridRowCheckboxProps>` | La case à cocher de ligne. |
| `RowNumber` | `React.ComponentType<GridRowNumberProps>` | Le numéro de ligne. |
| `Toolbar` | `React.ComponentType<DataGridToolbarProps>` | Le composant de la barre d'outils. |

GRAVITY_TRANSLATION_BLOCK_31_END

### `DataGridComponentsProps`

L'interface `DataGridComponentsProps` est utilisée pour passer des props aux composants du tableau.

GRAVITY_TRANSLATION_BLOCK_32_END

| Nom de la prop | Type | Description |
|---|---|---|
| `columnHeader` | `GridColumnHeaderProps` | Props pour le composant d'en-tête de colonne. |
| `columnHeaderFilterIconButton` | `GridColumnHeaderFilterIconButtonProps` | Props pour le bouton d'icône du filtre d'en-tête de colonne. |
| `columnHeaderMenu` | `GridColumnHeaderMenuProps` | Props pour le menu d'en-tête de colonne. |
| `columnHeaderSortingIcon` | `GridColumnHeaderSortingIconProps` | Props pour l'icône de tri d'en-tête de colonne. |
| `detailPanel` | `GridDetailPanelProps` | Props pour le composant du panneau de détails. |
| `footer` | `DataGridFooterProps` | Props pour le composant du pied de page. |
| `header` | `DataGridHeaderProps` | Props pour le composant d'en-tête. |
| `noResultsOverlay` | `GridOverlayProps` | Props pour la superposition lorsqu'aucun résultat n'est trouvé. |
| `noRowsOverlay` | `GridOverlayProps` | Props pour la superposition lorsqu'il n'y a pas de lignes. |
| `row` | `GridRowProps` | Props pour le composant de ligne. |
| `rowCheckbox` | `GridRowCheckboxProps` | Props pour la case à cocher de ligne. |
| `rowNumber` | `GridRowNumberProps` | Props pour le numéro de ligne. |
| `toolbar` | `DataGridToolbarProps` | Props pour le composant de la barre d'outils. |

GRAVITY_TRANSLATION_BLOCK_33_END

### `DataGridSlotProps`

L'interface `DataGridSlotProps` est utilisée pour passer des props aux slots du tableau.

GRAVITY_TRANSLATION_BLOCK_34_END

| Nom du slot | Type | Description |
|---|---|---|
| `columnHeader` | `GridColumnHeaderProps` | Props pour le slot d'en-tête de colonne. |
| `columnHeaderFilterIconButton` | `GridColumnHeaderFilterIconButtonProps` | Props pour le slot de bouton d'icône du filtre d'en-tête de colonne. |
| `columnHeaderMenu` | `GridColumnHeaderMenuProps` | Props pour le slot de menu d'en-tête de colonne. |
| `columnHeaderSortingIcon` | `GridColumnHeaderSortingIconProps` | Props pour le slot d'icône de tri d'en-tête de colonne. |
| `detailPanel` | `GridDetailPanelProps` | Props pour le slot de panneau de détails. |
| `footer` | `DataGridFooterProps` | Props pour le slot de pied de page. |
| `header` | `DataGridHeaderProps` | Props pour le slot d'en-tête. |
| `noResultsOverlay` | `GridOverlayProps` | Props pour le slot de superposition lorsqu'aucun résultat n'est trouvé. |
| `noRowsOverlay` | `GridOverlayProps` | Props pour le slot de superposition lorsqu'il n'y a pas de lignes. |
| `row` | `GridRowProps` | Props pour le slot de ligne. |
| `rowCheckbox` | `GridRowCheckboxProps` | Props pour le slot de case à cocher de ligne. |
| `rowNumber` | `GridRowNumberProps` | Props pour le slot de numéro de ligne. |
| `toolbar` | `DataGridToolbarProps` | Props pour le slot de barre d'outils. |

GRAVITY_TRANSLATION_BLOCK_35_END

### `DataGridSlots`

L'interface `DataGridSlots` est utilisée pour remplacer les slots par défaut du tableau.

GRAVITY_TRANSLATION_BLOCK_36_END

| Nom du slot | Type | Description |
|---|---|---|
| `columnHeader` | `React.ComponentType<GridColumnHeaderProps>` | Le slot d'en-tête de colonne. |
| `columnHeaderFilterIconButton` | `React.ComponentType<GridColumnHeaderFilterIconButtonProps>` | Le slot de bouton d'icône du filtre d'en-tête de colonne. |
| `columnHeaderMenu` | `React.ComponentType<GridColumnHeaderMenuProps>` | Le slot de menu d'en-tête de colonne. |
| `columnHeaderSortingIcon` | `React.ComponentType<GridColumnHeaderSortingIconProps>` | Le slot d'icône de tri d'en-tête de colonne. |
| `detailPanel` | `React.ComponentType<GridDetailPanelProps>` | Le slot de panneau de détails. |
| `footer` | `React.ComponentType<DataGridFooterProps>` | Le slot de pied de page. |
| `header` | `React.ComponentType<DataGridHeaderProps>` | Le slot d'en-tête. |
| `noResultsOverlay` | `React.ComponentType<GridOverlayProps>` | Le slot de superposition lorsqu'aucun résultat n'est trouvé. |
| `noRowsOverlay` | `React.ComponentType<GridOverlayProps>` | Le slot de superposition lorsqu'il n'y a pas de lignes. |
| `row` | `React.ComponentType<GridRowProps>` | Le slot de ligne. |
| `rowCheckbox` | `React.ComponentType<GridRowCheckboxProps>` | Le slot de case à cocher de ligne. |
| `rowNumber` | `React.ComponentType<GridRowNumberProps>` | Le slot de numéro de ligne. |
| `toolbar` | `React.ComponentType<DataGridToolbarProps>` | Le slot de barre d'outils. |

GRAVITY_TRANSLATION_BLOCK_37_END

### `GridLocaleText`

L'interface `GridLocaleText` est utilisée pour personnaliser le texte affiché dans le tableau.

GRAVITY_TRANSLATION_BLOCK_38_END

| Nom de la clé | Type | Description |
|---|---|---|
| `noResults` | `string` | Message affiché lorsqu'aucun résultat n'est trouvé. |
| `noRows` | `string` | Message affiché lorsqu'il n'y a pas de lignes. |
| `filter` | `string` | Texte du bouton de filtre. |
| `filterOperator` | `string` | Texte de l'opérateur de filtre. |
| `filterValue` | `string` | Texte de la valeur de filtre. |
| `filterAnd` | `string` | Texte de l'opérateur "ET". |
| `filterOr` | `string` | Texte de l'opérateur "OU". |
| `filterShowSearch` | `string` | Texte du bouton "Afficher la recherche". |
| `filterHideSearch` | `string` | Texte du bouton "Masquer la recherche". |
| `filterSelectAll` | `string` | Texte de la case à cocher "Tout sélectionner". |
| `filterApplySearch` | `string` | Texte du bouton "Appliquer la recherche". |
| `filterCancel` | `string` | Texte du bouton "Annuler". |
| `filterClearAll` | `string` | Texte du bouton "Tout effacer". |
| `filterColumn` | `string` | Texte du sélecteur de colonne. |
| `filterValues` | `string` | Texte du sélecteur de valeurs. |
| `filterBooleanTrue` | `string` | Texte pour la valeur booléenne "Vrai". |
| `filterBooleanFalse` | `string` | Texte pour la valeur booléenne "Faux". |
| `filterEmptyOperator` | `string` | Texte pour l'opérateur vide. |
| `filterString` | `string` | Texte pour le filtre de chaîne. |
| `filterNumber` | `string` | Texte pour le filtre numérique. |
| `filterDate` | `string` | Texte pour le filtre de date. |
| `filterDateOccurring` | `string` | Texte pour le filtre de date "survenant". |
| `filterDateToday` | `string` | Texte pour le filtre de date "aujourd'hui". |
| `filterDateTomorrow` | `string` | Texte pour le filtre de date "demain". |
| `filterDateYesterday` | `string` | Texte pour le filtre de date "hier". |
| `filterDateThisMonth` | `string` | Texte pour le filtre de date "ce mois-ci". |
| `filterDateLastMonth` | `string` | Texte pour le filtre de date "le mois dernier". |
| `filterDateNextMonth` | `string` | Texte pour le filtre de date "le mois prochain". |
| `filterDateThisYear` | `string` | Texte pour le filtre de date "cette année". |
| `filterDateLastYear` | `string` | Texte pour le filtre de date "l'année dernière". |
| `filterDateNextYear` | `string` | Texte pour le filtre de date "l'année prochaine". |
| `filterDateCustom` | `string` | Texte pour le filtre de date "personnalisé". |
| `filterDateInvalidDate` | `string` | Texte pour une date invalide. |
| `filterDateTooLarge` | `string` | Texte pour une date trop grande. |
| `filterDateTooSmall` | `string` | Texte pour une date trop petite. |
| `filterDateBefore` | `string` | Texte pour "avant". |
| `filterDateAfter` | `string` | Texte pour "après". |
| `filterDateOn` | `string` | Texte pour "le". |
| `filterDateNotInRange` | `string` | Texte pour "pas dans la plage". |
| `filterDateSelectDate` | `string` | Texte pour "Sélectionner une date". |
| `filterDateSelectDateRange` | `string` | Texte pour "Sélectionner une plage de dates". |
| `filterDateSelectMonth` | `string` | Texte pour "Sélectionner un mois". |
| `filterDateSelectYear` | `string` | Texte pour "Sélectionner une année". |
| `filterDateSelectDecade` | `string` | Texte pour "Sélectionner une décennie". |
| `filterDateSelectCentury` | `string` | Texte pour "Sélectionner un siècle". |
| `filterDateSelectYearRange` | `string` | Texte pour "Sélectionner une plage d'années". |
| `filterDateSelectDecadeRange` | `string` | Texte pour "Sélectionner une plage de décennies". |
| `filterDateSelectCenturyRange` | `string` | Texte pour "Sélectionner une plage de siècles". |
| `filterDateStart` | `string` | Texte pour "Début". |
| `filterDateEnd` | `string` | Texte pour "Fin". |
| `filterDateWeekStartDay` | `number` | Le premier jour de la semaine. |
| `filterDateWeekStartDayText` | `string` | Texte pour le premier jour de la semaine. |
| `filterDateWeekStartDayAriaLabel` | `string` | Label ARIA pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxLabel` | `string` | Label de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxPlaceholder` | `string` | Placeholder de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabel` | `string` | Label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelText` | `string` | Texte du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholder` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholder` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholder` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholder` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText` | `string` | Texte du placeholder du label ARIA de la boîte de sélection pour le premier jour de la semaine. |
| `filterDateWeekStartDaySelectBoxAriaLabelTextPlaceholderTextPlaceholderTextPlaceholderTextPlaceholderTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextTextText