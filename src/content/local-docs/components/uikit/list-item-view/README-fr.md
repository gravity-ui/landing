`ListItemView` est la vue d'une ligne de liste : elle agence le contenu d'une ligne — l'icône, la
description, le contenu final — et dessine les états que son propriétaire lui transmet.

```tsx
import {ListItemView} from '@gravity-ui/uikit';
```

Le [List](../List/README.md) dessine ses lignes avec cette vue et l'expose comme `List.ItemView`, avec
uniquement les props de la mise en page. Utilisez `ListItemView` lui-même pour construire une ligne en dehors d'une liste — une
ligne d'un menu personnalisé, un élément d'un arbre — ou lorsqu'une ligne a besoin des props d'imbrication et de réduction qu'une liste ne transmet pas.

- [Utilisation de base](#basic-usage)
- [Tailles](#sizes)
- [Slots](#slots)
- [États](#states)
- [Sélection](#selection)
- [Imbrication et réduction](#nesting-and-collapsing)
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
les espacements, le rayon des coins et la taille des contrôles de la ligne ; `xl` passe également le texte en `body-2`. Les hauteurs correspondent à celles des contrôles — 24, 28, 36 et 44px — et, comme pour les contrôles, les espacements de bloc proviennent de la hauteur : une seule ligne remplit exactement la ligne, chaque ligne suivante ajoute sa hauteur de ligne. Les espacements en ligne augmentent avec la taille — 8, 12, 16 et 16px. Une ligne sans `size` a la hauteur, les espacements et le rayon de `m` avec les contrôles de la vue de base ; à l'intérieur d'une `<List>`, chaque ligne obtient la taille de la liste.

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
- `hovered` — la surbrillance au survol, forcée par les props. Sans la prop, la ligne se met en surbrillance sur `:hover` ; `hovered={false}` supprime cela, ce qu'une liste fait pendant un glisser-déposer en cours ;
- `disabled` — la ligne est estompée et cesse de réagir au pointeur, y compris à son propre `onClick` ;
- `selected` — voir [Sélection](#selection).

<ListItemViewStates />

## Sélection

`selectionStyle` indique comment une ligne sélectionnée est affichée : `highlight` teinte la ligne, `check` réserve un emplacement pour une coche devant le contenu, `none` n'indique pas la sélection par quoi que ce soit — pour une ligne qui l'indique dans son propre contenu. La prop n'a pas de valeur par défaut : une ligne `selected` sans elle ressemble à n'importe quelle autre. À l'intérieur d'une `<List>`, la liste choisit elle-même le style — `check` pour une sélection multiple, `highlight` pour une seule.

<ListItemViewSelection />

L'emplacement de la coche est réservé pour chaque ligne d'une liste, sélectionnée ou non, afin que le contenu des lignes ne saute pas lors du changement de sélection.

## Imbrication et réduction

`nestedLevel` décale une ligne en fonction de la profondeur d'un arbre, et `collapsible` donne à une ligne le basculeur de sa branche : `collapsed` est son état et `onCollapseChange` son gestionnaire. Un clic sur la ligne elle-même bascule également la branche, sauf si la ligne a son propre `onClick`.

Le basculeur est une décoration : il porte `aria-hidden` et est hors de l'ordre de tabulation, de sorte que la ligne elle-même est le seul moyen d'accéder à la branche. L'`aria-expanded` de la ligne est à vous de définir.

<ListItemViewNesting />

## Poignée de glisser-déposer

`dragHandle` remplit l'emplacement le plus externe d'une ligne, devant le décalage, le basculeur de réduction et la coche, de sorte que la poignée d'une liste réorganisable reste sur le bord de la ligne, quoi qu'elle affiche d'autre. La vue ne sait rien du glisser-déposer : les props de la bibliothèque résident sur l'élément que vous passez.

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

## `Table`

Le composant `Table` est utilisé pour afficher des données tabulaires.

GRAVITY_TRANSLATION_BLOCK_2_END

### Props

| Nom | Type | Description | Défaut |
|---|---|---|---|
| `children` | `React.ReactNode` | Le contenu de la table, généralement des composants `TableHead`, `TableBody`, `TableRow`, `TableCell`. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément `<table>`. | `''` |
| `sx` | `object` | Styles personnalisés à appliquer à l'élément `<table>`. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_3_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_4_END

## `TableBody`

Le composant `TableBody` est utilisé pour afficher le corps d'un tableau.

GRAVITY_TRANSLATION_BLOCK_5_END

### Props

| Nom | Type | Description | Défaut |
|---|---|---|---|
| `children` | `React.ReactNode` | Le contenu du corps du tableau, généralement des composants `TableRow`. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément `<tbody>`. | `''` |
| `sx` | `object` | Styles personnalisés à appliquer à l'élément `<tbody>`. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_6_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_7_END

## `TableCell`

Le composant `TableCell` est utilisé pour afficher une cellule dans un tableau.

GRAVITY_TRANSLATION_BLOCK_8_END

### Props

| Nom | Type | Description | Défaut |
|---|---|---|---|
| `children` | `React.ReactNode` | Le contenu de la cellule du tableau. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément `<td>` ou `<th>`. | `''` |
| `component` | `elementType` | Le composant à utiliser pour la cellule (par exemple, `'td'`, `'th'`). | `'td'` |
| `scope` | `'col'` \| `'row'` | Spécifie la portée de la cellule d'en-tête. | `undefined` |
| `sx` | `object` | Styles personnalisés à appliquer à l'élément `<td>` ou `<th>`. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_9_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_10_END

## `TableContainer`

Le composant `TableContainer` est utilisé pour envelopper un tableau et fournir un comportement de défilement.

GRAVITY_TRANSLATION_BLOCK_11_END

### Props

| Nom | Type | Description | Défaut |
|---|---|---|---|
| `children` | `React.ReactNode` | Le contenu du conteneur du tableau, généralement un composant `Table`. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément conteneur. | `''` |
| `sx` | `object` | Styles personnalisés à appliquer à l'élément conteneur. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_12_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_13_END

## `TableHead`

Le composant `TableHead` est utilisé pour afficher l'en-tête d'un tableau.

GRAVITY_TRANSLATION_BLOCK_14_END

### Props

| Nom | Type | Description | Défaut |
|---|---|---|---|
| `children` | `React.ReactNode` | Le contenu de l'en-tête du tableau, généralement des composants `TableRow`. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément `<thead>`. | `''` |
| `sx` | `object` | Styles personnalisés à appliquer à l'élément `<thead>`. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_15_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_16_END

## `TablePagination`

Le composant `TablePagination` est utilisé pour implémenter la pagination d'un tableau.

GRAVITY_TRANSLATION_BLOCK_17_END

### Props

| Nom | Type | Description | Défaut |
|---|---|---|---|
| `ActionsComponent` | `React.ElementType` | Composant personnalisé pour les boutons de pagination (précédent/suivant). | `TablePaginationActions` |
| `backIconButtonProps` | `IconButtonProps` | Props pour le bouton de retour. | `undefined` |
| `count` | `number` | Nombre total d'éléments. | `0` |
| `getItemAriaLabel` | `(type: 'first' \| 'last' \| 'next' \| 'previous') => string` | Fonction pour générer l'étiquette ARIA pour les boutons de pagination. | `undefined` |
| `labelDisplayedRows` | `(paginationInfo: { from: number; to: number; count: number; }) => React.ReactNode` | Fonction pour générer le texte affiché pour les lignes. | `({ from, to, count }) => `${from}-${to} sur ${count}` ` |
| `labelRowsPerPage` | `React.ReactNode` | Texte à afficher à côté du sélecteur de lignes par page. | `'Lignes par page:'` |
| `nextIconButtonProps` | `IconButtonProps` | Props pour le bouton suivant. | `undefined` |
| `onChangePage` | `(event: React.MouseEvent<HTMLButtonElement> \| null, page: number) => void` | Callback déclenchée lorsque la page change. | `() => {}` |
| `onChangeRowsPerPage` | `(event: React.ChangeEvent<HTMLTextAreaElement \| HTMLInputElement>) => void` | Callback déclenchée lorsque le nombre de lignes par page change. | `() => {}` |
| `page` | `number` | Page actuelle (index basé sur zéro). | `0` |
| `rowsPerPage` | `number` | Nombre de lignes par page. | `10` |
| `rowsPerPageOptions` | `Array<{ label: React.ReactNode; value: number; }>` | Options pour le nombre de lignes par page. | `[10, 25, 100]` |
| `selectAllText` | `React.ReactNode` | Texte à afficher pour la sélection de toutes les lignes (utilisé avec `TablePaginationActions`). | `undefined` |
| `sx` | `object` | Styles personnalisés à appliquer à l'élément racine. | `undefined` |
| `variant` | `'standard'` \| `'outlined'` \| `'text'` | Style du composant de pagination. | `'text'` |

GRAVITY_TRANSLATION_BLOCK_18_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_19_END

## `TableRow`

Le composant `TableRow` est utilisé pour afficher une ligne dans un tableau.

GRAVITY_TRANSLATION_BLOCK_20_END

### Props

| Nom | Type | Description | Défaut |
|---|---|---|---|
| `children` | `React.ReactNode` | Le contenu de la ligne du tableau, généralement des composants `TableCell`. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément `<tr>`. | `''` |
| `sx` | `object` | Styles personnalisés à appliquer à l'élément `<tr>`. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_21_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_22_END

## `TableSortLabel`

Le composant `TableSortLabel` est utilisé pour indiquer qu'une colonne est triable et pour afficher l'état du tri.

GRAVITY_TRANSLATION_BLOCK_23_END

### Props

| Nom | Type | Description | Défaut |
|---|---|---|---|
| `active` | `boolean` | Si le tri est actif pour cette colonne. | `false` |
| `children` | `React.ReactNode` | Le contenu du label de tri, généralement le nom de la colonne. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à l'élément racine. | `''` |
| `direction` | `'asc'` \| `'desc'` | La direction du tri ('asc' pour ascendant, 'desc' pour descendant). | `'asc'` |
| `hideSortIcon` | `boolean` | Si l'icône de tri doit être masquée. | `false` |
| `sx` | `object` | Styles personnalisés à appliquer à l'élément racine. | `undefined` |
| `as` | `elementType` | Permet de spécifier un autre composant comme élément racine. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_24_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_25_END

## Utilisation

Voici un exemple d'utilisation des composants de tableau :

```jsx
import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import TableSortLabel from '@mui/material/TableSortLabel';

function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
  createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
  createData('Eclair', 262, 16.0, 24, 6.0),
  createData('Cupcake', 305, 3.7, 67, 4.3),
  createData('Gingerbread', 356, 16.0, 49, 3.9),
];

export default function BasicTable() {
  const [orderBy, setOrderBy] = React.useState('calories');
  const [order, setOrder] = React.useState('asc');

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Dessert (100g serving)</TableCell>
            <TableCell align="right">
              <TableSortLabel
                active={orderBy === 'calories'}
                direction={orderBy === 'calories' ? order : 'asc'}
                onClick={() => handleRequestSort('calories')}
              >
                Calories
              </TableSortLabel>
            </TableCell>
            <TableCell align="right">Fat&nbsp;(g)</TableCell>
            <TableCell align="right">Carbs&nbsp;(g)</TableCell>
            <TableCell align="right">Protein&nbsp;(g)</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell align="right">{row.calories}</TableCell>
              <TableCell align="right">{row.fat}</TableCell>
              <TableCell align="right">{row.carbs}</TableCell>
              <TableCell align="right">{row.protein}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_26_END