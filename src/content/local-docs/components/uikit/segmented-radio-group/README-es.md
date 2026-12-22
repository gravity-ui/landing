El componente `SegmentedRadioGroup` se utiliza para crear un grupo de botones de radio donde los usuarios pueden seleccionar una única opción entre varias.

```tsx
import {SegmentedRadioGroup} from '@gravity-ui/uikit';
```

### Estado deshabilitado

GRAVITY_TRANSLATION_BLOCK_1_END

GRAVITY_TRANSLATION_BLOCK_2_END

### Tamaño

Utilice la propiedad `size` para gestionar el tamaño de `SegmentedRadioGroup`. El tamaño predeterminado es `m`.

GRAVITY_TRANSLATION_BLOCK_3_END

GRAVITY_TRANSLATION_BLOCK_4_END

### Ancho

Utilice la propiedad `width` para gestionar el ancho de `SegmentedRadioGroup`:

GRAVITY_TRANSLATION_BLOCK_5_END

GRAVITY_TRANSLATION_BLOCK_6_END

## Propiedades

| Nombre         | Descripción                                                                                              |                Tipo                | Predeterminado |
| :----------- | :------------------------------------------------------------------------------------------------------- | :--------------------------------: | :------------: |
| children     | Contenido del botón de radio.                                                                            |            `ReactNode`             |                |
| disabled     | Activa/desactiva el estado `disabled` del botón de radio.                                                |             `boolean`              |     `false`    |
| options      | Opciones para el botón de radio.                                                                         | `SegmentedRadioGroupOptionProps[]` |                |
| defaultValue | Establece el estado del valor inicial cuando el componente se monta.                                     |              `string`              |                |
| onUpdate     | Se activa cuando el usuario cambia el estado del botón de radio y proporciona el nuevo valor como argumento de callback. |     `(value: string) => void`      |                |
| onChange     | Se activa cuando el usuario cambia el estado del botón de radio y proporciona el evento de cambio como argumento de callback. |             `Function`             |                |
| onFocus      | Manejador de eventos para usar cuando el elemento de entrada de radio recibe el foco.                   |             `Function`             |                |
| onBlur       | Manejador de eventos para usar cuando el elemento de entrada de radio pierde el foco.                   |             `Function`             |                |
| width        | Establece el ancho del botón de radio.                                                                   |            `auto - max`            |                |
| size         | Establece el tamaño del botón de radio.                                                                  |          `s` `m` `l` `xl`          |      `m`       |
| name         | Atributo HTML `name` para el elemento de entrada.                                                        |              `string`              |                |
| qa           | Atributo HTML `data-qa`, utilizado para pruebas                                                          |              `string`              |                |
| style        | Atributo HTML `style`                                                                                    |       `React.CSSProperties`        |                |
| className    | Atributo HTML `class`                                                                                    |              `string`              |                |

## SegmentedRadioGroup.Option

El componente `SegmentedRadioGroup` también exporta un componente anidado `Option`. Puedes usarlo para crear opciones de botones de radio dentro de un `SegmentedRadioGroup`.

GRAVITY_TRANSLATION_BLOCK_7_END

GRAVITY_TRANSLATION_BLOCK_8_END

### Propiedades

| Nombre     | Descripción                                         |    Tipo     | Por defecto |
| :------- | :-------------------------------------------------- | :---------: | :-----: |
| children | El contenido del radio (normalmente, una etiqueta).        | `ReactNode` |         |
| content  | El contenido del radio (alternativa a children). | `ReactNode` |         |
| disabled | Activa/desactiva el estado `disabled` del radio.          |  `boolean`  | `false` |
| value    | Valor de control                                       |  `string`   |         |

GRAVITY_TRANSLATION_BLOCK_1_END

## Radio

El componente `Radio` se utiliza para permitir al usuario seleccionar una opción de un conjunto de opciones mutuamente excluyentes.

GRAVITY_TRANSLATION_BLOCK_2_END

### Importación

```jsx
import { Radio } from 'your-ui-library';
```

GRAVITY_TRANSLATION_BLOCK_3_END

### Uso

```jsx
<Radio name="gender" value="male">Male</Radio>
<Radio name="gender" value="female">Female</Radio>
```

GRAVITY_TRANSLATION_BLOCK_4_END

### Propiedades

La siguiente tabla describe las propiedades disponibles para el componente `Radio`.

GRAVITY_TRANSLATION_BLOCK_5_END

| Nombre     | Descripción                                         |    Tipo     | Por defecto |
| :------- | :-------------------------------------------------- | :---------: | :-----: |
| children | El contenido del radio (normalmente, una etiqueta).        | `ReactNode` |         |
| content  | El contenido del radio (alternativa a children). | `ReactNode` |         |
| disabled | Activa/desactiva el estado `disabled` del radio.          |  `boolean`  | `false` |
| value    | Valor de control                                       |  `string`   |         |

GRAVITY_TRANSLATION_BLOCK_6_END

### Ejemplo con `value` y `onChange`

```jsx
import React, { useState } from 'react';
import { Radio } from 'your-ui-library';

function MyForm() {
  const [selectedValue, setSelectedValue] = useState('');

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };

  return (
    <div>
      <Radio name="options" value="option1" checked={selectedValue === 'option1'} onChange={handleChange}>
        Opción 1
      </Radio>
      <Radio name="options" value="option2" checked={selectedValue === 'option2'} onChange={handleChange}>
        Opción 2
      </Radio>
      <p>Valor seleccionado: {selectedValue}</p>
    </div>
  );
}

export default MyForm;
```

GRAVITY_TRANSLATION_BLOCK_7_END

### Ejemplo con `disabled`

```jsx
import React from 'react';
import { Radio } from 'your-ui-library';

function DisabledExample() {
  return (
    <div>
      <Radio name="disabled-options" value="enabled">
        Habilitado
      </Radio>
      <Radio name="disabled-options" value="disabled" disabled>
        Deshabilitado
      </Radio>
    </div>
  );
}

export default DisabledExample;
```

GRAVITY_TRANSLATION_BLOCK_8_END