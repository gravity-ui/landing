GRAVITY_TRANSLATION_BLOCK_0_END

```tsx
import {TextArea} from '@gravity-ui/uikit';
```

`TextArea` permite a los usuarios introducir texto en una interfaz de usuario.

## Apariencia

La apariencia de `TextArea` se controla mediante las propiedades `view` y `pin`.

### Vista

`normal` - es la vista principal de `TextArea` (utilizada por defecto).

GRAVITY_TRANSLATION_BLOCK_1_END

`clear` - se puede utilizar cuando se utiliza un contenedor personalizado para `TextArea`.

GRAVITY_TRANSLATION_BLOCK_2_END

GRAVITY_TRANSLATION_BLOCK_3_END

### Pin

Permite controlar la apariencia de los bordes derecho e izquierdo del borde de `TextArea`.

GRAVITY_TRANSLATION_BLOCK_4_END

GRAVITY_TRANSLATION_BLOCK_5_END

## Estados

### Deshabilitado

El estado de `TextArea` en el que no se desea que el usuario pueda interactuar con el componente.

GRAVITY_TRANSLATION_BLOCK_6_END

GRAVITY_TRANSLATION_BLOCK_7_END

### Error

El estado de `TextArea` en el que se desea mostrar una entrada de usuario incorrecta. Para cambiar la apariencia de `TextArea`, utilice la propiedad `validationState` con el valor "invalid".
Se puede añadir un mensaje de texto opcional a través de la propiedad `errorMessage`.

GRAVITY_TRANSLATION_BLOCK_8_END

GRAVITY_TRANSLATION_BLOCK_9_END

## Tamaño

`s` – Se utiliza cuando los controles estándar son demasiado grandes (tablas, tarjetas pequeñas).

`m` – El tamaño básico, utilizado en la mayoría de los componentes.

`l` – Se utiliza para controles básicos en la cabecera de una página, ventanas modales o pop-ups.

`xl` – Se utiliza en páginas de promoción y de destino.

GRAVITY_TRANSLATION_BLOCK_10_END

GRAVITY_TRANSLATION_BLOCK_11_END

## Gestión de filas

El número de filas de `TextArea` se controla mediante las propiedades `rows`, `minRows` y `maxRows`. La propiedad `rows` deshabilita el cálculo automático de la altura.
Para establecer la altura deseada de `TextArea`, utilice la propiedad `className` o `style` con la propiedad `rows` establecida en 1.

GRAVITY_TRANSLATION_BLOCK_12_END

## TextArea redimensionable

Puede obtener un comportamiento redimensionable proporcionando el estilo `resize` a la propiedad `controlProps`. Asegúrese de especificar la propiedad `rows` si permite redimensionar la altura del área de texto, de lo contrario, el redimensionamiento entrará en conflicto con el cálculo automático de la altura.

GRAVITY_TRANSLATION_BLOCK_13_END

GRAVITY_TRANSLATION_BLOCK_14_END

## Propiedades

| Nombre            | Descripción                                                                                                                       |                        Tipo                         |     Predeterminado     |
| :---------------- | :-------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------: | :--------------------: |
| autoComplete    | Atributo `autocomplete` del control                                                                                               |                 `boolean` `string`                  |                        |
| autoFocus       | Atributo `autofocus` del control                                                                                               |                      `boolean`                      |                        |
| className       | Nombre de clase del contenedor del control                                                                                                  |                      `string`                       |                        |
| controlProps    | Atributos HTML del control                                                                                                     | `React.TextareaHTMLAttributes<HTMLTextAreaElement>` |                        |
| controlRef      | Ref de React proporcionada al control                                                                                                 |          `React.Ref<HTMLTextAreaElement>`           |                        |
| defaultValue    | Valor predeterminado del control. Se usa cuando el componente no está controlado                                                            |                      `string`                       |                        |
| disabled        | Indica que el usuario no puede interactuar con el control                                                                          |                      `boolean`                      |     `false`     |
| errorMessage    | Texto de error                                                                                                                        |                      `string`                       |                        |
| hasClear        | Muestra el icono para borrar el valor del control                                                                                   |                      `boolean`                      |     `false`     |
| id              | Atributo `id` del control                                                                                                      |                      `string`                       |                        |
| maxRows         | Número máximo de líneas de texto visibles para el control. Se ignora si se especifica `rows`                                          |                      `number`                       |                        |
| minRows         | Número mínimo de líneas de texto visibles para el control. Se ignora si se especifica `rows`                                          |                      `number`                       |                        |
| name            | Atributo `name` del control. Si no se especifica, se generará automáticamente.                                                         |                      `string`                       |                        |
| note            | Un elemento opcional que se muestra debajo de la esquina inferior derecha del control y comparte espacio con el contenedor de error             |                  `React.ReactNode`                  |                        |
| onBlur          | Se activa cuando el control pierde el foco. Proporciona el evento de foco como argumento de la función de devolución de llamada                                                  |                     `function`                      |                        |
| onChange        | Se activa cuando el valor de la entrada cambia por el usuario. Proporciona el evento de cambio como argumento de la función de devolución de llamada                               |                     `function`                      |                        |
| onFocus         | Se activa cuando el control obtiene el foco. Proporciona el evento de foco como argumento de la función de devolución de llamada                                                  |                     `function`                      |                        |
| onKeyDown       | Se activa cuando se presiona una tecla. Proporciona el evento del teclado como argumento de la función de devolución de llamada                                                     |                     `function`                      |                        |
| onKeyUp         | Se activa cuando se suelta una tecla. Proporciona el evento del teclado como argumento de la función de devolución de llamada                                                    |                     `function`                      |                        |
| onUpdate        | Se activa cuando el valor de la entrada cambia por el usuario. Proporciona el nuevo valor como argumento de la función de devolución de llamada                                  |                     `function`                      |                        |
| pin             | Vista del borde del control                                                                                                         |                      `string`                       | `"round-round"` |
| placeholder     | Texto que aparece en el control cuando no hay ningún valor establecido                                                                             |                      `string`                       |                        |
| qa              | Atributo de ID de prueba (`data-qa`)                                                                                                     |                      `string`                       |                        |
| readOnly        | Indica que el usuario no puede cambiar el valor del control                                                                             |                      `boolean`                      |     `false`     |
| rows            | Número de líneas de texto visibles para el control. Si no se especifica, la altura se calculará automáticamente en función del contenido                                           |                      `number`                       |                        |
| size            | Tamaño del control                                                                                                                |              `"s"` `"m"` `"l"` `"xl"`               |      `"m"`      |
| tabIndex        | Atributo `tabindex` del control                                                                                                |                      `string`                       |                        |
| type            | Tipo del control                                                                                                                |                      `string`                       |                        |
| validationState | Estado de validación                                                                                                                  |                     `"invalid"`                     |                        |
| value           | Valor del control                                                                                                               |                      `string`                       |                        |
| view            | Vista del control                                                                                                                |                `"normal"` `"clear"`                 |   `"normal"`    |

## API CSS

| Nombre                                | Descripción                                         |
| :---------------------------------- | :-------------------------------------------------- |
| `--g-text-area-text-color`          | Color del texto                                     |
| `--g-text-area-placeholder-color`   | Color del marcador de posición                      |
| `--g-text-area-background-color`    | Color de fondo                                      |
| `--g-text-area-border-radius`       | Radio del borde                                     |
| `--g-text-area-border-width`        | Ancho del borde                                     |
| `--g-text-area-border-color`        | Color del borde                                     |
| `--g-text-area-border-color-hover`  | Color del borde si está en modo hover               |
| `--g-text-area-border-color-active` | Color del borde si está activo                      |
| `--g-text-area-focus-outline-color` | Color del contorno si está enfocado (por defecto no se presenta) |