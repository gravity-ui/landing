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
les marges intérieures, le rayon des coins et la taille des contrôles de la ligne ; `xl` passe également le
texte à `body-2`. Les hauteurs correspondent à celles des contrôles — 24, 28, 36 et 44px — et, comme pour les contrôles, les marges intérieures du bloc proviennent de la hauteur : une seule ligne remplit exactement la ligne, chaque ligne suivante ajoute sa hauteur de ligne. Les marges intérieures augmentent avec la taille — 8, 12, 16 et 16px. Une ligne sans `size` a la hauteur, les marges intérieures et le rayon de `m` avec les contrôles de la vue de base ; à l'intérieur d'une `<List>`, chaque ligne obtient la taille de la liste.

<ListItemViewSizes />

## Slots

Le contenu d'une ligne est ses enfants, et le reste est dans les props : `startContent` pour une icône de début ou un avatar, `description` pour la deuxième ligne, `endContent` pour ce qui termine la ligne — une étiquette, un raccourci, une action.

<ListItemViewSlots />

```tsx
<ListItemView
  startContent={<Icon data={Star} size={16} />}
  description="Signalé par vous"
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

## Imbrication et réduction

`nestedLevel` décale une ligne en fonction de la profondeur d'un arbre, et `collapsible` donne à une ligne le basculeur de sa branche : `collapsed` est son état et `onCollapseChange` son gestionnaire. Un clic sur la ligne elle-même bascule également la branche, sauf si la ligne a son propre `onClick`.

Le basculeur est une décoration : il porte `aria-hidden` et est hors de l'ordre de tabulation, de sorte que la ligne elle-même est le seul moyen d'accéder à la branche. L'`aria-expanded` de la ligne est à vous de définir.

<ListItemViewNesting />

## Poignée de glisser-déposer

`dragHandle` remplit l'emplacement le plus externe d'une ligne, devant le retrait, le basculeur de réduction et la coche, de sorte que la poignée d'une liste réorganisable reste sur le bord de la ligne, quoi qu'il en soit du reste de ce qu'affiche la ligne. La vue ne sait rien du glisser-déposer : les props de la bibliothèque résident sur l'élément que vous passez.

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

`component` rend la ligne comme un autre élément — un lien, un bouton — et `componentProps` sont les props de cet élément : `href`, `type`, les gestionnaires. Avec `isContainer`, la vue ne met rien en page et vous laisse le balisage de la ligne, en conservant les états et l'élément.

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
| component       | L'élément rendu comme ligne                                                                 |          `React.ElementType`           | `'div'` |
| componentProps  | Les props de cet élément                                                                    |   `React.ComponentProps<component>`    |         |
| isContainer     | Rend les enfants tels quels, sans la mise en page des slots                                |               `boolean`                | `false` |
| className       | La classe CSS de la ligne                                                                   |                `string`                |         |
| style           | Le style en ligne de la ligne                                                               |         `React.CSSProperties`          |         |

Les autres props atteignent l'élément racine de la ligne : `role`, `id`, `tabIndex`, `aria-*`, `data-*`, les gestionnaires du pointeur et du clavier.

GRAVITY_TRANSLATION_BLOCK_1_END

### `Row`

Le composant `Row` est utilisé pour représenter une ligne dans un tableau. Il accepte les mêmes props que l'élément `div` natif, ainsi que les props spécifiques au tableau.

GRAVITY_TRANSLATION_BLOCK_2_END

#### Props

| Nom de la prop | Type | Description | Par défaut |
|---|---|---|---|
| `children` | `React.ReactNode` | Le contenu de la ligne. | `undefined` |
| `className` | `string` | Classes CSS supplémentaires à appliquer à la ligne. | `undefined` |
| `style` | `React.CSSProperties` | Styles CSS supplémentaires à appliquer à la ligne. | `undefined` |
| `role` | `string` | L'attribut ARIA `role` pour la ligne. | `'row'` |
| `id` | `string` | L'attribut `id` pour la ligne. | `undefined` |
| `tabIndex` | `number` | L'attribut `tabIndex` pour la ligne. | `undefined` |
| `aria-*` | `string` \| `number` \| `boolean` | Attributs ARIA supplémentaires pour la ligne. | `undefined` |
| `data-*` | `string` \| `number` \| `boolean` | Attributs `data-*` supplémentaires pour la ligne. | `undefined` |
| `onPointerDown` | `React.PointerEventHandler<HTMLDivElement>` | Gestionnaire d'événement pour `pointerdown`. | `undefined` |
| `onPointerMove` | `React.PointerEventHandler<HTMLDivElement>` | Gestionnaire d'événement pour `pointermove`. | `undefined` |
| `onPointerUp` | `React.PointerEventHandler<HTMLDivElement>` | Gestionnaire d'événement pour `pointerup`. | `undefined` |
| `onPointerCancel` | `React.PointerEventHandler<HTMLDivElement>` | Gestionnaire d'événement pour `pointercancel`. | `undefined` |
| `onKeyDown` | `React.KeyboardEventHandler<HTMLDivElement>` | Gestionnaire d'événement pour `keydown`. | `undefined` |
| `onKeyUp` | `React.KeyboardEventHandler<HTMLDivElement>` | Gestionnaire d'événement pour `keyup`. | `undefined` |

GRAVITY_TRANSLATION_BLOCK_3_END

### `useTable`

Le hook `useTable` est utilisé pour gérer l'état et la logique d'un tableau. Il renvoie un objet contenant les props nécessaires pour rendre le tableau, y compris les props pour les lignes et les cellules.

GRAVITY_TRANSLATION_BLOCK_4_END

#### Retour

L'objet retourné par `useTable` contient les propriétés suivantes :

| Nom | Type | Description |
|---|---|---|
| `getTableProps` | `(userProps?: any) => any` | Une fonction qui renvoie les props à appliquer à l'élément racine du tableau. |
| `getTableContainerProps` | `(userProps?: any) => any` | Une fonction qui renvoie les props à appliquer à l'élément conteneur du tableau. |
| `getHeaderRowProps` | `(userProps?: any) => any` | Une fonction qui renvoie les props à appliquer à la ligne d'en-tête. |
| `getHeaderCellProps` | `(userProps?: any) => any` | Une fonction qui renvoie les props à appliquer à une cellule d'en-tête. |
| `getRowProps` | `(userProps?: any) => any` | Une fonction qui renvoie les props à appliquer à une ligne de données. |
| `getCellProps` | `(userProps?: any) => any` | Une fonction qui renvoie les props à appliquer à une cellule de données. |
| `rows` | `Array<Row<T>>` | Un tableau d'objets représentant les lignes de données du tableau. |
| `headerRows` | `Array<Row<T>>` | Un tableau d'objets représentant les lignes d'en-tête du tableau. |

GRAVITY_TRANSLATION_BLOCK_5_END

#### Exemple

```jsx
import { useTable } from '@gravity-ui/react-table';

function MyTable({ data }) {
  const {
    getTableProps,
    getTableContainerProps,
    headerRows,
    rows,
    getRowProps,
    getCellProps,
  } = useTable({
    columns: [
      { id: 'name', header: 'Nom', accessor: 'name' },
      { id: 'age', header: 'Âge', accessor: 'age' },
    ],
    data,
  });

  return (
    <div {...getTableContainerProps()}>
      <table {...getTableProps()}>
        <thead>
          {headerRows.map((headerRow, index) => (
            <tr key={index} {...getRowProps(headerRow)}>
              {headerRow.cells.map((cell, index) => (
                <th key={index} {...getCellProps(cell)}>
                  {cell.render('Header')}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} {...getRowProps(row)}>
              {row.cells.map((cell, index) => (
                <td key={index} {...getCellProps(cell)}>
                  {cell.render('Cell')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_6_END