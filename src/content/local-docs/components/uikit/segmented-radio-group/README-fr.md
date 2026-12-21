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

The `Radio` component is a simple wrapper around the native HTML `<input type="radio">` element. It provides a way to group radio buttons and manage their state.

Le composant `Radio` est un simple wrapper autour de l'élément natif HTML `<input type="radio">`. Il fournit un moyen de grouper des boutons radio et de gérer leur état.

GRAVITY_TRANSLATION_BLOCK_2_END

### Props

The `Radio` component accepts the following props:

### Props

Le composant `Radio` accepte les props suivantes :

GRAVITY_TRANSLATION_BLOCK_3_END

### Example

Here's a basic example of how to use the `Radio` component:

### Exemple

Voici un exemple simple d'utilisation du composant `Radio` :

GRAVITY_TRANSLATION_BLOCK_4_END

```jsx
import { Radio } from 'your-ui-library';

function MyForm() {
  const [selectedValue, setSelectedValue] = React.useState('');

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };

  return (
    <div>
      <Radio name="group1" value="option1" checked={selectedValue === 'option1'} onChange={handleChange}>
        Option 1
      </Radio>
      <Radio name="group1" value="option2" checked={selectedValue === 'option2'} onChange={handleChange}>
        Option 2
      </Radio>
    </div>
  );
}
```

GRAVITY_TRANSLATION_BLOCK_5_END

### Grouping Radios

To group radio buttons, you need to give them the same `name` attribute. This ensures that only one radio button in the group can be selected at a time.

### Groupement des radios

Pour grouper des boutons radio, vous devez leur donner le même attribut `name`. Cela garantit qu'un seul bouton radio du groupe peut être sélectionné à la fois.

GRAVITY_TRANSLATION_BLOCK_6_END

### Controlled vs. Uncontrolled

The `Radio` component can be used in a controlled or uncontrolled manner.

*   **Controlled:** When you provide a `checked` prop and an `onChange` handler, you are controlling the state of the radio button from your application.
*   **Uncontrolled:** If you don't provide a `checked` prop, the radio button will manage its own state internally.

### Contrôlé vs. Non contrôlé

Le composant `Radio` peut être utilisé de manière contrôlée ou non contrôlée.

*   **Contrôlé :** Lorsque vous fournissez une prop `checked` et un gestionnaire `onChange`, vous contrôlez l'état du bouton radio depuis votre application.
*   **Non contrôlé :** Si vous ne fournissez pas de prop `checked`, le bouton radio gérera son propre état en interne.

GRAVITY_TRANSLATION_BLOCK_7_END

### Styling

You can style the `Radio` component using standard CSS or a styling library. The component renders a `div` with the class `radio-wrapper` by default, and the underlying input element is hidden.

### Style

Vous pouvez styliser le composant `Radio` en utilisant du CSS standard ou une bibliothèque de style. Le composant rend un `div` avec la classe `radio-wrapper` par défaut, et l'élément input sous-jacent est caché.

GRAVITY_TRANSLATION_BLOCK_8_END

```css
.radio-wrapper {
  /* Your custom styles here */
  margin-bottom: 10px;
}
```

GRAVITY_TRANSLATION_BLOCK_9_END