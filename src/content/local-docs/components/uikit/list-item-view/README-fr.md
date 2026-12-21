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

Le basculeur est une décoration : il porte `aria-hidden` et est hors de l'ordre de tabulation, de sorte que la ligne elle-même est le seul moyen d'accéder à la branche. L'`aria-expanded` de la ligne est à vous de définir.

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
| component       | L'élément rendu comme ligne                                                                 |          `React.ElementType`           | `'div'` |
| componentProps  | Les props de cet élément                                                                    |   `React.ComponentProps<component>`    |         |
| isContainer     | Rend les enfants tels quels, sans la mise en page des slots                                |               `boolean`                | `false` |
| className       | La classe CSS de la ligne                                                                   |                `string`                |         |
| style           | Le style en ligne de la ligne                                                               |         `React.CSSProperties`          |         |

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_1_END

### `TablePagination`

Ce composant est utilisé pour créer une pagination personnalisée pour les tableaux.

GRAVITY_TRANSLATION_BLOCK_2_END

Il est conçu pour être utilisé avec le composant `Table`.

GRAVITY_TRANSLATION_BLOCK_3_END

Il prend en charge les fonctionnalités suivantes :

GRAVITY_TRANSLATION_BLOCK_4_END

*   **Navigation par page** : Permet aux utilisateurs de naviguer entre les pages.
*   **Changement de taille de page** : Permet aux utilisateurs de modifier le nombre d'éléments par page.
*   **Affichage du nombre total d'éléments** : Indique le nombre total d'éléments dans le tableau.

GRAVITY_TRANSLATION_BLOCK_5_END

#### Props

Le composant `TablePagination` accepte les props suivantes :

GRAVITY_TRANSLATION_BLOCK_6_END

| Nom de la prop | Type | Description | Par défaut |
| :------------- | :--- | :---------- | :-------- |
| `count` | `number` | Le nombre total d'éléments. | `0` |
| `page` | `number` | Le numéro de la page actuelle (indexé à partir de 0). | `0` |
| `rowsPerPage` | `number` | Le nombre d'éléments par page. | `10` |
| `onPageChange` | `(event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => void` | Callback déclenchée lorsque la page change. | `() => {}` |
| `onRowsPerPageChange` | `(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void` | Callback déclenchée lorsque le nombre d'éléments par page change. | `() => {}` |
| `ActionsComponent` | `React.ElementType` | Composant personnalisé pour les boutons de navigation. | `TablePaginationActions` |
| `backButtonAriaLabel` | `string` | Label ARIA pour le bouton "page précédente". | `'Page précédente'` |
| `component` | `React.ElementType` | Composant à utiliser pour la racine. | `'div'` |
| `dense` | `boolean` | Si `true`, rend le composant plus dense. | `false` |
| `disabled` | `boolean` | Si `true`, désactive tous les boutons et champs de saisie. | `false` |
| `getItemAriaLabel` | `(type: 'first' | 'last' | 'next' | 'previous') => string` | Fonction pour générer le label ARIA pour chaque bouton de navigation. | `(type) => `Page ${type === 'next' ? 'suivante' : 'précédente'}` ` |
| `labelDisplayedRows` | `(paginationInfo: { from: number, to: number, count: number, page: number }) => React.ReactNode` | Fonction pour générer le texte affiché indiquant la plage d'éléments et le nombre total. | `({ from, to, count }) => `${from}-${to} sur ${count || '-'}` ` |
| `labelRowsPerPage` | `React.ReactNode` | Texte à afficher avant le sélecteur d'éléments par page. | `'Lignes par page:'` |
| `nextButtonAriaLabel` | `string` | Label ARIA pour le bouton "page suivante". | `'Page suivante'` |
| `pageActionsStyle` | `React.CSSProperties` | Styles personnalisés pour le conteneur des actions de pagination. | `{}` |
| `rowsPerPageOptions` | `Array<{ label: string, value: number }>` | Options pour le sélecteur d'éléments par page. | `[10, 25, 100]` |
| `rowsPerPageStyle` | `React.CSSProperties` | Styles personnalisés pour le sélecteur d'éléments par page. | `{}` |
| `showFirstButton` | `boolean` | Si `true`, affiche le bouton "première page". | `false` |
| `showLastButton` | `boolean` | Si `true`, affiche le bouton "dernière page". | `false` |
| `sx` | `Array<Theme> | Theme` | Styles personnalisés pour le composant. | - |
| `slotProps` | `TablePaginationSlotProps` | Les props à passer aux slots du composant. | - |
| `slots` | `TablePaginationSlots` | Les slots à personnaliser. | - |

GRAVITY_TRANSLATION_BLOCK_7_END

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_8_END

### `TablePaginationActions`

Ce composant est utilisé par `TablePagination` pour rendre les boutons de navigation. Vous pouvez le remplacer avec votre propre composant si vous souhaitez personnaliser l'apparence ou le comportement des boutons.

GRAVITY_TRANSLATION_BLOCK_9_END

#### Props

Le composant `TablePaginationActions` accepte les props suivantes :

GRAVITY_TRANSLATION_BLOCK_10_END

| Nom de la prop | Type | Description |
| :------------- | :--- | :---------- |
| `count` | `number` | Le nombre total d'éléments. |
| `nextPageDisabled` | `boolean` | Si `true`, désactive le bouton "page suivante". |
| `onPageChange` | `(event: React.MouseEvent<HTMLButtonElement>, newPage: number) => void` | Callback déclenchée lorsque la page change. |
| `page` | `number` | Le numéro de la page actuelle (indexé à partir de 0). |
| `previousPageDisabled` | `boolean` | Si `true`, désactive le bouton "page précédente". |
| `rowsPerPage` | `number` | Le nombre d'éléments par page. |
| `showFirstButton` | `boolean` | Si `true`, affiche le bouton "première page". |
| `showLastButton` | `boolean` | Si `true`, affiche le bouton "dernière page". |

GRAVITY_TRANSLATION_BLOCK_11_END

### Utilisation

Voici un exemple d'utilisation du composant `TablePagination` avec le composant `Table` :

GRAVITY_TRANSLATION_BLOCK_12_END

```jsx
import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableFooter from '@mui/material/TableFooter';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import LastPageIcon from '@mui/icons-material/LastPage';

const rows = [
  { id: 1, name: 'Cupcake', calories: 305, fat: 3.7 },
  { id: 2, name: 'Donut', calories: 452, fat: 25.0 },
  { id: 3, name: 'Eclair', calories: 262, fat: 16.0 },
  { id: 4, name: 'Frozen yoghurt', calories: 159, fat: 6.0 },
  { id: 5, name: 'Gingerbread', calories: 356, fat: 16.0 },
  { id: 6, name: 'Honeycomb', calories: 408, fat: 3.2 },
  { id: 7, name: 'Ice cream sandwich', calories: 237, fat: 9.0 },
  { id: 8, name: 'Jelly bean', calories: 375, fat: 0.0 },
  { id: 9, name: 'KitKat', calories: 518, fat: 26.0 },
  { id: 10, name: 'Lollipop', calories: 392, fat: 0.2 },
  { id: 11, name: 'Marshmallow', calories: 160, fat: 0.0 },
  { id: 12, name: 'Nougat', calories: 140, fat: 0.0 },
  { id: 13, name: 'Oreo', calories: 437, fat: 18.0 },
].sort((a, b) => (a.calories < b.calories ? -1 : 1));

function TablePaginationActions(props) {
  const theme = useTheme();
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (event) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0 }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="première page"
      >
        {theme.direction === 'rtl' ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={page === 0}
        aria-label="page précédente"
      >
        {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="page suivante"
      >
        {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page === 0 || page === Math.max(0, Math.ceil(count / rowsPerPage) - 1)}
        aria-label="dernière page"
      >
        {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
}

function CustomPaginationActionsTable() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 500 }} aria-label="custom pagination table">
        <TableBody>
          {(rowsPerPage > 0
            ? rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            : rows
          ).map((row) => (
            <TableRow key={row.id}>
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell align="right">{row.calories}</TableCell>
              <TableCell align="right">{row.fat}</TableCell>
            </TableRow>
          ))}

          {emptyRows > 0 && (
            <TableRow style={{ height: 53 * emptyRows }}>
              <TableCell colSpan={6} />
            </TableRow>
          )}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TablePagination
              rowsPerPageOptions={[5, 10, 25, { label: 'Tous', value: -1 }]}
              colSpan={3}
              count={rows.length}
              rowsPerPage={rowsPerPage}
              page={page}
              ActionsComponent={TablePaginationActions}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </TableRow>
        </TableFooter>
      </Table>
    </TableContainer>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_13_END

### Accessibilité

Le composant `TablePagination` est conçu pour être accessible. Il utilise les attributs ARIA appropriés pour fournir des informations aux lecteurs d'écran.

GRAVITY_TRANSLATION_BLOCK_14_END

*   Les boutons de navigation ont des labels ARIA appropriés pour décrire leur fonction.
*   Le texte affiché indiquant la plage d'éléments et le nombre total est également accessible.

GRAVITY_TRANSLATION_BLOCK_15_END

### Personnalisation

Vous pouvez personnaliser le composant `TablePagination` de plusieurs manières :

GRAVITY_TRANSLATION_BLOCK_16_END

*   **`ActionsComponent`** : Vous pouvez fournir votre propre composant pour les boutons de navigation en utilisant la prop `ActionsComponent`. Cela vous permet de modifier l'apparence ou le comportement des boutons.
*   **`labelDisplayedRows`** : Vous pouvez personnaliser le texte affiché indiquant la plage d'éléments et le nombre total en utilisant la prop `labelDisplayedRows`.
*   **`labelRowsPerPage`** : Vous pouvez personnaliser le texte affiché avant le sélecteur d'éléments par page en utilisant la prop `labelRowsPerPage`.
*   **`rowsPerPageOptions`** : Vous pouvez modifier les options disponibles pour le sélecteur d'éléments par page en utilisant la prop `rowsPerPageOptions`.
*   **`sx`** : Vous pouvez appliquer des styles personnalisés au composant en utilisant la prop `sx`.

GRAVITY_TRANSLATION_BLOCK_17_END