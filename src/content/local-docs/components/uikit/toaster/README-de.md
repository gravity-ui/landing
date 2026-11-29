GRAVITY_TRANSLATION_BLOCK_0_END

Dies ist eine Komponente für einstellbare Benachrichtigungen, auch bekannt als Toasts.

## Verwendung von Toaster

Um Toasts in Ihrer Anwendung anzuzeigen, müssen Sie Ihre Anwendung in `ToasterProvider` einwickeln.

```jsx
import {Toaster, ToasterComponent, ToasterProvider} from '@gravity-ui/uikit';

const toaster = new Toaster();

const root = ReactDOMClient.createRoot(document.getElementById('root'));
root.render(
  <ToasterProvider toaster={toaster}>
    <App />
    <ToasterComponent className="optional additional classes" />
  </ToasterProvider>,
);
```

`toaster` ist hier die Instanz der Klasse, die den Zustand mit all Ihren Toasts hält und intern im `useToaster`-Hook und im `withToaster`-HOC verwendet wird.

Sie können `toaster` aber auch direkt in verschiedenen Teilen Ihrer Anwendung (außerhalb von React) verwenden:

```js
toaster.add({
  title: 'Toaster ist hier',
});
```

Sie müssen dieselbe Instanz von `Toaster` in React und außerhalb davon verwenden, um alle Toasts in demselben Container auf dem Bildschirm anzuzeigen.
Sie können diese Logik selbst implementieren oder eine fertige Instanz aus dem Modul `toaster-singleton` importieren.

```js
import {toaster} from '@gravity-ui/uikit/toaster-singleton';
```

## Verwendung von `useToaster`

Sie können Toasts mit dem `useToaster`-Hook in Ihren App-Komponenten anzeigen:

```jsx
import {useToaster} from '@gravity-ui/uikit';
import {useEffect} from 'react';

export function FoobarComponent() {
  const {add} = useToaster();

  useEffect(() => {
    add({
      title: 'Toaster ist hier',
    });
  }, []);

  return null;
}
```

Der Hook gibt die Methoden `add`, `update`, `remove` und `removeAll` zurück (Details siehe unten).

## Verwendung von `Toaster` als HOC

Für Klassenkomponenten können Sie das `withToaster`-HOC verwenden, das die `toaster`-Eigenschaft in die Komponente injiziert.

```jsx
import {Component} from 'react';
import {withToaster} from '@gravity-ui/uikit';

class FoobarComponent extends Component {
  render() {
    this.props.toaster.add({});
  }
}

const FoobarWithToaster = withToaster()(FoobarComponent);
```

## Eigenschaften

Dies sind die Eigenschaften der `ToasterComponent`-Komponente.

| Name      | Beschreibung                                         |   Typ    | Standard |
| :-------- | :-------------------------------------------------- | :-------: | :------: |
| className | Benutzerdefinierter Klassenname, der dem Komponentencontainer hinzugefügt wird | `string`  |          |
| mobile    | Konfiguration, die mobile/Desktop-Ansichten verwaltet     | `boolean` |          |
| hasPortal | Rendert den Toaster innerhalb eines `Portal`, wenn aktiviert  | `boolean` | `true`  |

## Konstruktorargumente

| Parameter | Typ      | Standard     | Beschreibung                                         |
| :-------- | :-------- | :---------- | :-------------------------------------------------- |
| className | `string`  | `undefined` | Benutzerdefinierter Klassenname, der dem Komponentencontainer hinzugefügt wird |
| mobile    | `boolean` | `false`     | Konfiguration, die mobile/Desktop-Ansichten verwaltet     |

## Methoden

| Methodennamen                   | Parameter             | Beschreibung                                                                                                                             |
| :---------------------------- | :-------------------- | :-------------------------------------------------------------------------------------------------------------------------------------- |
| add(toastOptions)             | `Object`              | Erstellt eine neue Benachrichtigung                                                                                                              |
| remove(name)                  | `string`              | Löscht manuell eine vorhandene Benachrichtigung                                                                                               |
| removeAll()                   |                       | Löscht alle vorhandenen Benachrichtigungen                                                                                                      |
| update(name, overrideOptions) | `string`, `Object`    | Ändert den Inhalt einer bereits gerenderten Benachrichtigung. In `overrideOptions` sind die Felder `title`, `type`, `content` und `actions` optional. |
| has(name)                     | `string`              | Prüft, ob ein Toast mit einem bestimmten Namen in der Liste der angezeigten Toasts vorhanden ist                                                                |

## Mehr über `add`

Es akzeptiert das Argument `toastOptions` mit den Details der laufenden Benachrichtigung:

| Parameter  | Typ                                     | Erforderlich | Standard     | Beschreibung                                                                                                                                                                                                                                                        |
| :--------- | :-------------------------------------- | :----------- | :----------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| name       | `string`                                | ja           |              | Eindeutiger Name der Benachrichtigung. Benachrichtigungen mit identischen Namen werden zu einer zusammengefasst.                                                                                                                                                    |
| title      | `string`                                |              |              | Titel der Benachrichtigung.                                                                                                                                                                                                                                         |
| className  | `string`                                |              |              | CSS-Klasse.                                                                                                                                                                                                                                                         |
| autoHiding | `number` oder `false`                   |              | 5000         | Anzahl der Millisekunden, die verzögert werden, bis die Benachrichtigung ausgeblendet wird. Verwenden Sie `false`, um das Ausblenden des Toasts nach einem Timeout zu deaktivieren.                                                                                   |
| content    | `node`                                  |              | `undefined`  | Inhalt der Benachrichtigung. Dies kann [alles sein, was gerendert werden kann: Zahlen, Zeichenfolgen, Elemente oder ein Array](https://reactjs.org/docs/typechecking-with-proptypes.html#proptypes).                                                              |
| theme      | `string`                                |              | `"normal"`   | Thema der Benachrichtigung. Die möglichen Werte sind `"normal"`, `"info"`, `"success"`, `"warning"`, `danger` und `"utility"`. Wenn `theme` auf etwas anderes als `"normal"` gesetzt ist, wird das Symbol in den Titel der Benachrichtigung eingefügt. _Standardmäßig gibt es kein Symbol_. |
| isClosable | `boolean`                               |              | `true`       | Konfiguration, die die Sichtbarkeit des X-Symbols verwaltet, mit dem der Benutzer die Benachrichtigung schließen kann.                                                                                                                                              |
| actions    | `ToastAction[] \| () => ReactElement`   |              | `undefined`  | Array von [Aktionen](./types.ts#L9), die nach `content` angezeigt werden, oder eine Callback-Funktion, die die erforderlichen Aktionen zurückgibt.                                                                                                                   |
| renderIcon | `(toastProps: ToastProps) => ReactNode` |              | `undefined`  | Wird verwendet, um das Symbol des Toasts anzupassen. Standardmäßig wird ein typbasiertes Verhalten verwendet.                                                                                                                                                        |

Jede `action` ist ein Objekt mit folgenden Parametern:

| Parameter        | Typ                                           | Erforderlich | Standard   | Beschreibung                                                              |
| :--------------- | :--------------------------------------------- | :------- | :--------- | :----------------------------------------------------------------------- |
| label            | `string`                                       | ja       |            | Aktionsbeschreibung                                                       |
| onClick          | `() => void`                                   | ja       |            | Handler für den Klick auf die Aktion                                                  |
| view             | [`ButtonView`](../Button/README.md#properties) |          | `outlined` | Aktionsdarstellung, wie `view` für `<Button/>`                        |
| removeAfterClick | `boolean`                                      |          | `true`     | Aktiviert oder deaktiviert das Schließen der Benachrichtigung nach dem Klick auf die Aktion |

## CSS API

| Name                       | Beschreibung     |
| :------------------------- | :-------------- |
| `--g-toaster-width`        | Container-Breite |
| `--g-toaster-item-padding` | Item-Abstand    |
| `--g-toaster-item-gap`     | Item-Abstand    |