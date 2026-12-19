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

Le contenu d'une ligne est ses enfants, et le reste est dans les props : `startContent` pour une icône de tête ou un avatar, `description` pour la deuxième ligne, `endContent` pour ce qui ferme la ligne — une étiquette, un raccourci, une action.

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

## Imbrication et repliement

`nestedLevel` décale une ligne en fonction de la profondeur d'un arbre, et `collapsible` donne à une ligne le basculeur de sa branche : `collapsed` est son état et `onCollapseChange` son gestionnaire. Un clic sur la ligne elle-même bascule également la branche, sauf si la ligne a son propre `onClick`.

Le basculeur est une décoration : il porte `aria-hidden` et est hors de l'ordre de tabulation, de sorte que la ligne elle-même est le seul moyen d'accéder à la branche. L'`aria-expanded` de la ligne est à vous de définir.

<ListItemViewNesting />

## Poignée de glisser-déposer

`dragHandle` remplit l'emplacement le plus externe d'une ligne, devant le décalage, le basculeur de repliement et la coche, de sorte que la poignée d'une liste réorganisable reste sur le bord de la ligne, quoi qu'il en soit du reste de ce qu'affiche la ligne. La vue ne sait rien du glisser-déposer : les props de la bibliothèque résident sur l'élément que vous passez.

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

Le composant `Table` est un wrapper pour le composant `Table` de Material UI. Il est utilisé pour afficher des données tabulaires.

GRAVITY_TRANSLATION_BLOCK_2_END

### Props

Le composant `Table` accepte les props suivantes :

| Prop | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | Les enfants du composant `Table`. | `null` |
| `className` | `string` | Une classe CSS personnalisée à appliquer au composant `Table`. | `null` |
| `style` | `React.CSSProperties` | Un style CSS personnalisé à appliquer au composant `Table`. | `null` |

GRAVITY_TRANSLATION_BLOCK_3_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_4_END

## `TableBody`

Le composant `TableBody` est un wrapper pour le composant `TableBody` de Material UI. Il est utilisé pour afficher le corps d'un tableau.

GRAVITY_TRANSLATION_BLOCK_5_END

### Props

Le composant `TableBody` accepte les props suivantes :

| Prop | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | Les enfants du composant `TableBody`. | `null` |
| `className` | `string` | Une classe CSS personnalisée à appliquer au composant `TableBody`. | `null` |
| `style` | `React.CSSProperties` | Un style CSS personnalisé à appliquer au composant `TableBody`. | `null` |

GRAVITY_TRANSLATION_BLOCK_6_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_7_END

## `TableCell`

Le composant `TableCell` est un wrapper pour le composant `TableCell` de Material UI. Il est utilisé pour afficher une cellule dans un tableau.

GRAVITY_TRANSLATION_BLOCK_8_END

### Props

Le composant `TableCell` accepte les props suivantes :

| Prop | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | Les enfants du composant `TableCell`. | `null` |
| `className` | `string` | Une classe CSS personnalisée à appliquer au composant `TableCell`. | `null` |
| `style` | `React.CSSProperties` | Un style CSS personnalisé à appliquer au composant `TableCell`. | `null` |

GRAVITY_TRANSLATION_BLOCK_9_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_10_END

## `TableContainer`

Le composant `TableContainer` est un wrapper pour le composant `TableContainer` de Material UI. Il est utilisé pour envelopper un tableau et fournir un comportement de défilement.

GRAVITY_TRANSLATION_BLOCK_11_END

### Props

Le composant `TableContainer` accepte les props suivantes :

| Prop | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | Les enfants du composant `TableContainer`. | `null` |
| `className` | `string` | Une classe CSS personnalisée à appliquer au composant `TableContainer`. | `null` |
| `style` | `React.CSSProperties` | Un style CSS personnalisé à appliquer au composant `TableContainer`. | `null` |

GRAVITY_TRANSLATION_BLOCK_12_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_13_END

## `TableHead`

Le composant `TableHead` est un wrapper pour le composant `TableHead` de Material UI. Il est utilisé pour afficher l'en-tête d'un tableau.

GRAVITY_TRANSLATION_BLOCK_14_END

### Props

Le composant `TableHead` accepte les props suivantes :

| Prop | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | Les enfants du composant `TableHead`. | `null` |
| `className` | `string` | Une classe CSS personnalisée à appliquer au composant `TableHead`. | `null` |
| `style` | `React.CSSProperties` | Un style CSS personnalisé à appliquer au composant `TableHead`. | `null` |

GRAVITY_TRANSLATION_BLOCK_15_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_16_END

## `TablePagination`

Le composant `TablePagination` est un wrapper pour le composant `TablePagination` de Material UI. Il est utilisé pour fournir des contrôles de pagination pour un tableau.

GRAVITY_TRANSLATION_BLOCK_17_END

### Props

Le composant `TablePagination` accepte les props suivantes :

| Prop | Type | Description | Default |
|---|---|---|---|
| `count` | `number` | Le nombre total d'éléments. | `0` |
| `page` | `number` | La page actuelle. | `0` |
| `rowsPerPage` | `number` | Le nombre de lignes par page. | `10` |
| `onPageChange` | `(event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => void` | Callback déclenché lorsque la page change. | `() => {}` |
| `onRowsPerPageChange` | `(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void` | Callback déclenché lorsque le nombre de lignes par page change. | `() => {}` |
| `className` | `string` | Une classe CSS personnalisée à appliquer au composant `TablePagination`. | `null` |
| `style` | `React.CSSProperties` | Un style CSS personnalisé à appliquer au composant `TablePagination`. | `null` |

GRAVITY_TRANSLATION_BLOCK_18_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_19_END

## `TableRow`

Le composant `TableRow` est un wrapper pour le composant `TableRow` de Material UI. Il est utilisé pour afficher une ligne dans un tableau.

GRAVITY_TRANSLATION_BLOCK_20_END

### Props

Le composant `TableRow` accepte les props suivantes :

| Prop | Type | Description | Default |
|---|---|---|---|
| `children` | `React.ReactNode` | Les enfants du composant `TableRow`. | `null` |
| `className` | `string` | Une classe CSS personnalisée à appliquer au composant `TableRow`. | `null` |
| `style` | `React.CSSProperties` | Un style CSS personnalisé à appliquer au composant `TableRow`. | `null` |

GRAVITY_TRANSLATION_BLOCK_21_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_22_END

## `TableSortLabel`

Le composant `TableSortLabel` est un wrapper pour le composant `TableSortLabel` de Material UI. Il est utilisé pour fournir des contrôles de tri pour une colonne de tableau.

GRAVITY_TRANSLATION_BLOCK_23_END

### Props

Le composant `TableSortLabel` accepte les props suivantes :

| Prop | Type | Description | Default |
|---|---|---|---|
| `active` | `boolean` | Si le label de tri est actif. | `false` |
| `direction` | `'asc' | 'desc'` | La direction du tri. | `'asc'` |
| `children` | `React.ReactNode` | Les enfants du composant `TableSortLabel`. | `null` |
| `className` | `string` | Une classe CSS personnalisée à appliquer au composant `TableSortLabel`. | `null` |
| `style` | `React.CSSProperties` | Un style CSS personnalisé à appliquer au composant `TableSortLabel`. | `null` |

GRAVITY_TRANSLATION_BLOCK_24_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_25_END

## Utilisation

Voici un exemple d'utilisation du composant `Table` :

```jsx
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
} from '@mui/material';

function MyTable() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              <TableSortLabel active direction="asc">
                Dessert
              </TableSortLabel>
            </TableCell>
            <TableCell>Calories</TableCell>
            <TableCell>Fat</TableCell>
            <TableCell>Carbs</TableCell>
            <TableCell>Protein</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
            <TableRow key={row.name}>
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell>{row.calories}</TableCell>
              <TableCell>{row.fat}</TableCell>
              <TableCell>{row.carbs}</TableCell>
              <TableCell>{row.protein}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </TableContainer>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_26_END