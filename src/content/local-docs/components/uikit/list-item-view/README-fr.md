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
- `hovered` — la surbrillance au survol, forcée par les props. Sans la prop, la ligne se met en surbrillance sur `:hover` ; `hovered={false}` supprime cela, ce qu'une liste fait pendant qu'un glisser-déposer est en cours ;
- `disabled` — la ligne est estompée et cesse de réagir au pointeur, y compris à son propre `onClick` ;
- `selected` — voir [Sélection](#selection).

<ListItemViewStates />

## Sélection

`selectionStyle` indique comment une ligne sélectionnée est affichée : `highlight` teinte la ligne, `check` réserve un emplacement pour une coche devant le contenu, `none` n'indique pas la sélection par quoi que ce soit — pour une ligne qui l'indique dans son propre contenu. La prop n'a pas de valeur par défaut : une ligne `selected` sans elle ressemble à n'importe quelle autre. À l'intérieur d'une `<List>`, la liste choisit elle-même le style — `check` pour une sélection multiple, `highlight` pour une seule.

<ListItemViewSelection />

L'emplacement de la coche est réservé pour chaque ligne d'une liste, sélectionnée ou non, afin que le contenu des lignes ne saute pas lors du changement de sélection.

## Imbrication et repliement

`nestedLevel` décale une ligne en fonction de la profondeur d'un arbre, et `collapsible` donne à une ligne le basculeur de sa branche : `collapsed` est son état et `onCollapseChange` son gestionnaire. Un clic sur la ligne elle-même bascule également la branche, sauf si la ligne a son propre `onClick`.

Le basculeur est une décoration : il porte `aria-hidden` et est hors de l'ordre de tabulation, de sorte que la ligne elle-même est le seul moyen d'accéder à la branche. L'`aria-expanded` de la ligne est à vous de définir.

<ListItemViewNesting />

## Poignée de glisser-déposer

`dragHandle` remplit l'emplacement le plus externe d'une ligne, devant le retrait, le basculeur de repliement et la coche, de sorte que la poignée d'une liste réorganisable reste sur le bord de la ligne, quoi qu'autre la ligne affiche. La vue ne sait rien du glisser-déposer : les props de la bibliothèque résident sur l'élément que vous passez.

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

Le composant `Table` est utilisé pour afficher des données tabulaires.

GRAVITY_TRANSLATION_BLOCK_2_END

### Props

| Nom | Type | Description | Par défaut |
|---|---|---|---|
| `children` | `React.ReactNode` | Le contenu de la table, généralement des composants `TableHead`, `TableBody`, `TableRow`, `TableCell`. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément `<table>`. | `''` |
| `stickyHeader` | `boolean` | Si `true`, l'en-tête de la table sera fixe lors du défilement. | `false` |

GRAVITY_TRANSLATION_BLOCK_3_END

## `TableBody`

Le composant `TableBody` est utilisé pour contenir les lignes de données d'une table.

GRAVITY_TRANSLATION_BLOCK_4_END

### Props

| Nom | Type | Description | Par défaut |
|---|---|---|---|
| `children` | `React.ReactNode` | Le contenu du corps de la table, généralement des composants `TableRow`. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément `<tbody>`. | `''` |

GRAVITY_TRANSLATION_BLOCK_5_END

## `TableCell`

Le composant `TableCell` est utilisé pour représenter une cellule de données dans une ligne de table.

GRAVITY_TRANSLATION_BLOCK_6_END

### Props

| Nom | Type | Description | Par défaut |
|---|---|---|---|
| `children` | `React.ReactNode` | Le contenu de la cellule de la table. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément `<td>`. | `''` |
| `component` | `React.ElementType` | Permet de remplacer l'élément `<td>` par un autre composant. | `'td'` |
| `disablePadding` | `boolean` | Si `true`, supprime le rembourrage par défaut de la cellule. | `false` |
| `scope` | `'col' | 'row'` | Spécifie l'en-tête auquel cette cellule est associée. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_7_END

## `TableContainer`

Le composant `TableContainer` est utilisé pour envelopper une table et fournir des fonctionnalités de défilement.

GRAVITY_TRANSLATION_BLOCK_8_END

### Props

| Nom | Type | Description | Par défaut |
|---|---|---|---|
| `children` | `React.ReactNode` | Le contenu du conteneur de la table, généralement un composant `Table`. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément conteneur. | `''` |
| `component` | `React.ElementType` | Permet de remplacer l'élément conteneur par un autre composant. | `'div'` |

GRAVITY_TRANSLATION_BLOCK_9_END

## `TableHead`

Le composant `TableHead` est utilisé pour contenir l'en-tête d'une table.

GRAVITY_TRANSLATION_BLOCK_10_END

### Props

| Nom | Type | Description | Par défaut |
|---|---|---|---|
| `children` | `React.ReactNode` | Le contenu de l'en-tête de la table, généralement des composants `TableRow` contenant des `TableCell` ou `TableHeader`. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément `<thead>`. | `''` |

GRAVITY_TRANSLATION_BLOCK_11_END

## `TablePagination`

Le composant `TablePagination` est utilisé pour gérer la pagination d'une table.

GRAVITY_TRANSLATION_BLOCK_12_END

### Props

| Nom | Type | Description | Par défaut |
|---|---|---|---|
| `ActionsComponent` | `React.ElementType` | Composant personnalisé pour les boutons de pagination (précédent/suivant). | `TablePaginationActions` |
| `backIconButtonProps` | `IconButtonProps` | Props à passer au bouton "précédent". | `undefined` |
| `count` | `number` | Nombre total d'éléments. | `0` |
| `getItemAriaLabel` | `(type: 'first' | 'last' | 'next' | 'previous') => string` | Fonction pour générer l'étiquette ARIA pour les boutons d'action. | `(type) => \`Go to ${type} page\`` |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => React.ReactNode` | Fonction pour générer le texte affichant les lignes actuellement affichées. | `({ from, to, count }) => \`${from}-${to} of ${count}\`` |
| `labelRowsPerPage` | `React.ReactNode` | Texte à afficher à côté du sélecteur de lignes par page. | `'Rows per page:'` |
| `nextIconButtonProps` | `IconButtonProps` | Props à passer au bouton "suivant". | `undefined` |
| `onChangePage` | `(event: React.MouseEvent<HTMLButtonElement> | null, page: number) => void` | Callback déclenché lorsque la page change. | `() => {}` |
| `onChangeRowsPerPage` | `(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void` | Callback déclenché lorsque le nombre de lignes par page change. | `() => {}` |
| `page` | `number` | Page actuelle (index basé sur 0). | `0` |
| `rowsPerPage` | `number` | Nombre de lignes par page. | `10` |
| `rowsPerPageOptions` | `Array<{ label: React.ReactNode; value: number; }> | Array<number>` | Options pour le nombre de lignes par page. | `[10, 25, 100]` |
| `showFirstButton` | `boolean` | Si `true`, affiche le bouton "aller à la première page". | `false` |
| `showLastButton` | `boolean` | Si `true`, affiche le bouton "aller à la dernière page". | `false` |

GRAVITY_TRANSLATION_BLOCK_13_END

## `TablePaginationActions`

Composant par défaut pour les actions de pagination (`TablePagination`).

GRAVITY_TRANSLATION_BLOCK_14_END

### Props

| Nom | Type | Description | Par défaut |
|---|---|---|---|
| `count` | `number` | Nombre total d'éléments. | `undefined` |
| `nextIconButtonProps` | `IconButtonProps` | Props à passer au bouton "suivant". | `undefined` |
| `onPageChange` | `(type: 'next' | 'previous') => void` | Callback déclenché lorsque la page change. | `() => {}` |
| `page` | `number` | Page actuelle. | `undefined` |
| `previousIconButtonProps` | `IconButtonProps` | Props à passer au bouton "précédent". | `undefined` |
| `rowsPerPage` | `number` | Nombre de lignes par page. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_15_END

## `TableRow`

Le composant `TableRow` est utilisé pour représenter une ligne dans une table.

GRAVITY_TRANSLATION_BLOCK_16_END

### Props

| Nom | Type | Description | Par défaut |
|---|---|---|---|
| `children` | `React.ReactNode` | Le contenu de la ligne de la table, généralement des composants `TableCell`. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément `<tr>`. | `''` |
| `component` | `React.ElementType` | Permet de remplacer l'élément `<tr>` par un autre composant. | `'tr'` |

GRAVITY_TRANSLATION_BLOCK_17_END

## `TableSortLabel`

Le composant `TableSortLabel` est utilisé pour indiquer qu'une colonne est triable et pour gérer l'état du tri.

GRAVITY_TRANSLATION_BLOCK_18_END

### Props

| Nom | Type | Description | Par défaut |
|---|---|---|---|
| `active` | `boolean` | Si `true`, le label est considéré comme actif (la colonne est triée). | `false` |
| `children` | `React.ReactNode` | Le contenu du label de tri. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément du label de tri. | `''` |
| `direction` | `'asc' | 'desc'` | La direction du tri ('asc' pour ascendant, 'desc' pour descendant). | `'asc'` |
| `hideSortIcon` | `boolean` | Si `true`, masque l'icône de tri. | `false` |
| `onClick` | `(event: React.MouseEvent<HTMLDivElement>) => void` | Callback déclenché lorsque le label est cliqué. | `() => {}` |
| `sx` | `SxProps<Theme>` | Permet de styliser le composant avec le système de style de Material UI. | `undefined` |
| `variant` | `'body' | 'head'` | La variante du label de tri ('body' pour le corps, 'head' pour l'en-tête). | `'head'` |

GRAVITY_TRANSLATION_BLOCK_19_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.