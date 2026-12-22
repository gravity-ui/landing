Le composant `SegmentedRadioGroup` est utilisé pour créer un groupe de boutons radio où les utilisateurs peuvent sélectionner une seule option parmi plusieurs choix.

```tsx
import {SegmentedRadioGroup} from '@gravity-ui/uikit';
```

### État désactivé

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

### Taille

Utilisez la propriété `size` pour gérer la taille du `SegmentedRadioGroup`. La taille par défaut est `m`.

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

### Largeur

Utilisez la propriété `width` pour gérer la largeur du `SegmentedRadioGroup` :

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## Propriétés

| Nom         | Description                                                                                              |                Type                | Défaut |
| :---------- | :------------------------------------------------------------------------------------------------------- | :--------------------------------: | :----: |
| children     | Contenu du bouton radio.                                                                             |            `ReactNode`             |        |
| disabled     | Active/désactive l'état `disabled` du bouton radio.                                                        |             `boolean`              | `false` |
| options      | Options pour le bouton radio.                                                                                | `SegmentedRadioGroupOptionProps[]` |        |
| defaultValue | Définit l'état de valeur initial lorsque le composant est monté.                                              |              `string`              |        |
| onUpdate     | Se déclenche lorsque l'utilisateur modifie l'état du bouton radio et fournit la nouvelle valeur comme argument de rappel.    |     `(value: string) => void`      |        |
| onChange     | Se déclenche lorsque l'utilisateur modifie l'état du bouton radio et fournit l'événement de changement comme argument de rappel. |             `Function`             |        |
| onFocus      | Gestionnaire d'événement à utiliser lorsque l'élément d'entrée radio reçoit le focus.                                        |             `Function`             |        |
| onBlur       | Gestionnaire d'événement à utiliser lorsque l'élément d'entrée radio perd le focus.                                           |             `Function`             |        |
| width        | Définit la largeur du bouton radio.                                                                      |            `auto - max`            |        |
| size         | Définit la taille du bouton radio.                                                                       |          `s` `m` `l` `xl`          |   `m`   |
| name         | Attribut HTML `name` pour l'élément d'entrée.                                                             |              `string`              |        |
| qa           | Attribut HTML `data-qa`, utilisé pour les tests                                                               |              `string`              |        |
| style        | Attribut HTML `style`                                                                                   |       `React.CSSProperties`        |        |
| className    | Attribut HTML `class`                                                                                   |              `string`              |        |

## SegmentedRadioGroup.Option

Le composant `SegmentedRadioGroup` exporte également un composant `Option` imbriqué. Vous pouvez l'utiliser pour créer des options de boutons radio au sein d'un `SegmentedRadioGroup`.

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

### Propriétés

| Nom     | Description                                         |    Type     | Défaut |
| :------ | :-------------------------------------------------- | :---------: | :-----: |
| children | Le contenu de la radio (généralement, une étiquette). | `ReactNode` |         |
| content  | Le contenu de la radio (alternative à children). | `ReactNode` |         |
| disabled | Active ou désactive l'état `disabled` de la radio. |  `boolean`  | `false` |
| value    | Valeur du contrôle                                  |  `string`   |         |

GRAVITY_TRANSLATION_BLOCK_1_END

## Radio

Le composant `Radio` est utilisé pour permettre à l'utilisateur de sélectionner une option parmi un ensemble d'options mutuellement exclusives.

GRAVITY_TRANSLATION_BLOCK_2_END

### Importation

```jsx
import { Radio } from 'gravity-ui';
```

GRAVITY_TRANSLATION_BLOCK_3_END

### Utilisation

```jsx
import { Radio } from 'gravity-ui';

function App() {
  return (
    <Radio name="group" value="option1">
      Option 1
    </Radio>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_4_END

### Props

Le composant `Radio` accepte les props suivantes :

GRAVITY_TRANSLATION_BLOCK_5_END

| Nom     | Description                                         |    Type     | Défaut |
| :------ | :-------------------------------------------------- | :---------: | :-----: |
| children | Le contenu de la radio (généralement, une étiquette). | `ReactNode` |         |
| content  | Le contenu de la radio (alternative à children). | `ReactNode` |         |
| disabled | Active ou désactive l'état `disabled` de la radio. |  `boolean`  | `false` |
| value    | Valeur du contrôle                                  |  `string`   |         |

GRAVITY_TRANSLATION_BLOCK_6_END

### Exemple avec groupe

Pour créer un groupe de radios où une seule option peut être sélectionnée, utilisez l'attribut `name` avec la même valeur pour tous les radios du groupe.

GRAVITY_TRANSLATION_BLOCK_7_END

```jsx
import { Radio } from 'gravity-ui';

function App() {
  const [selectedValue, setSelectedValue] = React.useState('option1');

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };

  return (
    <div>
      <Radio name="group" value="option1" checked={selectedValue === 'option1'} onChange={handleChange}>
        Option 1
      </Radio>
      <Radio name="group" value="option2" checked={selectedValue === 'option2'} onChange={handleChange}>
        Option 2
      </Radio>
      <Radio name="group" value="option3" checked={selectedValue === 'option3'} onChange={handleChange}>
        Option 3
      </Radio>
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_8_END

### Exemple désactivé

Pour désactiver un radio, utilisez la prop `disabled`.

GRAVITY_TRANSLATION_BLOCK_9_END

```jsx
import { Radio } from 'gravity-ui';

function App() {
  return (
    <div>
      <Radio name="group" value="option1" disabled>
        Option 1 (Désactivé)
      </Radio>
      <Radio name="group" value="option2">
        Option 2
      </Radio>
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_10_END