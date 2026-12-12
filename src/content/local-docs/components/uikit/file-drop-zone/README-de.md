GRAVITY_TRANSLATION_BLOCK_0_END

`FileDropZone` ist ein Bereich zur Auswahl von Dateien per Drag & Drop oder über den System-Dateidialog.

```tsx
import {FileDropZone, type DropZoneFileRejection} from '@gravity-ui/uikit';
```

### Grundlegende Verwendung

```tsx
const accept = ['image/*'];
const handleUpdate = (acceptedItems: File[], rejectedItems: DropZoneFileRejection[]) => {
  // Tue etwas mit akzeptierten und abgelehnten Dateien.
};

<FileDropZone accept={accept} onUpdate={handleUpdate} />;
```

### Benutzerdefinierte Texte und Symbole

```tsx
import {DatabaseFill, HeartCrack} from '@gravity-ui/icons';

const accept = ['image/*'];
const handleUpdateAccepted = (files: File[]) => {
  // Tue etwas mit Dateien.
};

<FileDropZone
  accept={accept}
  onUpdateAccepted={handleUpdateAccepted}
  title="Lorem ipsum dolor sit amet"
  description="Duis consequat commodo eros sit"
  buttonText="Hochladen"
  icon={DatabaseFill}
  errorIcon={HeartCrack}
/>;
```

### Benutzerdefiniertes Layout

Das Compound Component Pattern ermöglicht das Rendern eines beliebigen Layouts. Alle Props werden nur an das übergeordnete Element übergeben und über den React Context geteilt, während die Unterkomponenten nur eine `className` empfangen können.

```tsx
const accept = ['image/*'];
const handleUpdateAccepted = (files: File[]) => {
  // Tue etwas mit Dateien.
};

<FileDropZone
  accept={accept}
  onUpdateAccepted={handleUpdateAccepted}
  title="Lorem ipsum dolor sit amet"
  description="Duis consequat commodo eros sit"
  buttonText="Hochladen"
  icon={DatabaseFill}
  errorIcon={HeartCrack}
>
  <div
    style={{
      flexGrow: '1',
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}
  >
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '32px',
      }}
    >
      <FileDropZone.Icon />
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
        <FileDropZone.Title />
        <FileDropZone.Description />
      </div>
    </div>
    <div style={{marginInlineStart: '16px'}}>
      <FileDropZone.Button />
    </div>
  </div>
</FileDropZone>;
```

### Akzeptierte Dateitypen

`accept` verwendet das Format des HTML `accept`-Attributs. Eine Datei wird akzeptiert, wenn sie mindestens einem Eintrag entspricht:

- ein exakter MIME-Typ, z. B. `image/png`;
- ein Top-Level-Wildcard, z. B. `image/*`;
- eine Dateierweiterung, z. B. `.csv` oder `.md`, die case-insensitiv gegen den Dateinamen abgeglichen wird.

Die gleichen Regeln gelten für per Drag & Drop gezogene Dateien und für im Dialog ausgewählte Dateien.

Während eine Datei nur über die Zone gezogen wird, ist ihr Name noch nicht verfügbar, daher markieren Erweiterungseinträge den Drag nicht als ungültig. Die endgültige Prüfung erfolgt beim Ablegen: Eine Datei mit einem nicht übereinstimmenden Typ wird während des Ziehens hervorgehoben, kann aber dennoch abgelegt und an `onUpdateRejected` übergeben werden. Ein Drag ohne Dateien, wie z. B. ausgewählter Text oder ein Link, kann nicht auf die Zone gezogen werden.

MIME-Einträge werden gegen `File.type` geprüft, das vom Betriebssystem bereitgestellt wird. Es kann für unbekannte Erweiterungen leer sein (`File.type === ''`) oder von dem abweichen, was Sie erwarten: Zum Beispiel meldet Chrome unter Windows `.csv` als `application/vnd.ms-excel`, wenn Excel installiert ist, und `.zip` als `application/x-zip-compressed`. Der Dateidialog filtert nach Erweiterungen, sodass er eine solche Datei anzeigen kann, aber sie wird nach der Auswahl mit `invalid-type` abgelehnt. Um solche Dateien zuverlässig zu akzeptieren, listen Sie die Erweiterung neben dem MIME-Typ auf, z. B. `['text/csv', '.csv']` oder `['image/*', '.heic']`.

Leere und nur aus Leerzeichen bestehende Einträge werden ignoriert. Eine Liste ohne weitere Einträge akzeptiert alle Dateitypen, wie es das HTML `accept`-Attribut tut.

## Eigenschaften

| Name             | Beschreibung                                                                                                                                                           |                                   Typ                                    |                                                     Standardwert                                                      |
| :--------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-----------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------: |
| accept           | Zulässige Dateitypen: MIME-Typen, Top-Level-Wildcards und Dateierweiterungen. Eine leere Liste akzeptiert alle Dateitypen. Siehe [Zulässige Dateitypen](#accepted-file-types) |                                `string[]`                                 |                                                       `[]`                                                       |
| onUpdate         | Ein Callback, der aufgerufen wird, wenn Dateien hinzugefügt werden. Empfängt akzeptierte und abgelehnte Dateien in einem einzigen Aufruf                               | `(acceptedItems: File[], rejectedItems: DropZoneFileRejection[]) => void` |                                                                                                                  |
| onUpdateAccepted | Ein Callback, der aufgerufen wird, wenn akzeptierte Dateien hinzugefügt werden                                                                                         |                         `(items: File[]) => void`                         |                                                                                                                  |
| onUpdateRejected | Ein Callback, der mit abgelehnten Dateien aufgerufen wird: abgelegte oder ausgewählte Dateien mit einem Typ, der nicht mit `accept` übereinstimmt, und Dateien über die erste hinaus im Einzeldateimodus |                `(items: DropZoneFileRejection[]) => void`                 |                                                                                                                  |
| title            | Ein Titel, der unter dem Symbol angezeigt wird                                                                                                                         |                                 `string`                                  | `"Ziehen Sie die Datei hierher oder wählen Sie sie aus"` (`multiple=false`); `"Ziehen Sie die Dateien hierher oder wählen Sie sie aus"` (`multiple=true`) |
| description      | Eine Beschreibung, die unter dem Titel angezeigt wird                                                                                                                  |                                 `string`                                  |                                                                                                                  |
| buttonText       | Eine Beschriftung für die Upload-Schaltfläche                                                                                                                         |                                 `string`                                  |                     `"Datei auswählen"` (`multiple=false`); `"Dateien auswählen"` (`multiple=true`)                     |
| icon             | Eine benutzerdefinierte Symbolkomponente von `@gravity-ui/icons`. Wenn `null` übergeben wird, wird das Symbol nicht gerendert                                         |                       `@gravity-ui/icons/IconData`                        |                                                                                                                  |
| errorIcon        | Eine benutzerdefinierte Fehler-Symbolkomponente von `@gravity-ui/icons`. Wenn `null` übergeben wird, wird das Fehler-Symbol nicht gerendert                               |                       `@gravity-ui/icons/IconData`                        |                                                                                                                  |
| className        | Eine className für das Root-Element                                                                                                                                    |                                 `string`                                  |                                                                                                                  |
| multiple         | Ein boolescher Wert, der bestimmt, ob mehrere Dateien hochgeladen werden können. Wenn `false`, wird nur eine Datei akzeptiert                                           |                                 `boolean`                                 |                                                     `false`                                                      |
| disabled         | Ein boolescher Wert, der bestimmt, ob das Hochladen von Dateien deaktiviert ist                                                                                        |                                 `boolean`                                 |                                                                                                                  |
| errorMessage     | Eine Fehlermeldung. Wenn angegeben, werden auch Fehlerstile gerendert                                                                                                  |                                 `string`                                  |                                                                                                                  |
| validationState  | Validierungsstatus. Wenn auf `"invalid"` gesetzt, werden Fehlerstile gerendert                                                                                        |                                `"invalid"`                                |                                                                                                                  |
| children         | Benutzerdefinierter Layout-Inhalt. Die zusammengesetzten Unterkomponenten `FileDropZone.Icon`, `Title`, `Description` und `Button` können nur innerhalb von `FileDropZone` verwendet werden |                             `React.ReactNode`                             |                                                                                                                  |