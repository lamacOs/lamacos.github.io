<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder

**Vermuteter Zweck:** HTMLBuilder ist ein browserbasierter HTML-Editor mit Eingabefeld, Ausgabebereich, Vorschau und einem integrierten KI-gestützten Kundenservice. Der genaue Zweck der Hauptfunktionen und die konkrete Ausführungslogik sind im bereitgestellten Quellcode-Auszug **nicht vollständig eindeutig erkennbar**.

**Quellcode-Pfad:** `HTMLBuilder/index.html`

**Datum der Erstellung:** 21.03.2025

---

## 1. Überblick

HTMLBuilder ist eine einzelne HTML-Seite. Sie enthält:

- eine Navigationsleiste mit einem sichtbaren Bereich für Logo und Name,
- eine zentrale Überschrift mit erklärendem Text,
- einen Eingabebereich für HTML,
- einen Ausgabe- beziehungsweise Ergebnisbereich,
- eine HTML-Vorschau in einem eingebetteten Rahmen,
- Bedienbuttons für Aktionen,
- einen Schalter für ein helles oder dunkles Erscheinungsbild,
- einen integrierten „lamacHub Kundenservice“,
- eine Fußzeile.

Der bereitgestellte Quellcode ist auszugsweise und teilweise unvollständig. Außerdem enthält die Datei an einer Stelle HTML-Code, der in einem RTF-ähnlichen Textabschnitt eingebettet ist. Deshalb ist insbesondere die zuverlässige Ausführung der vollständigen Seite im Quellcode **nicht eindeutig erkennbar**.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die vollständige Nutzung wird ein aktueller Browser benötigt, der folgende moderne Webfunktionen unterstützt:

- HTML5,
- CSS Grid,
- CSS Custom Properties für Farben und Themes,
- `fetch`,
- `URL`,
- `iframe`,
- JavaScript-Module oder klassisches JavaScript,
- mobile Viewport-Einheiten wie `100dvh`.

Im Quellcode sind keine besonderen Serverfunktionen, Benutzerkonten oder installierten Programme erkennbar.

### 2.2 Internetverbindung

Eine Internetverbindung ist mindestens dann erforderlich, wenn der integrierte Kundenservice verwendet werden soll. Der Support-Chat sendet Anfragen an eine externe Worker-Adresse.

Für die Darstellung der Schriftart „Inter“ wird außerdem eine externe Schriftbibliothek geladen. Falls diese Ressource nicht erreichbar ist, verwendet der Browser voraussichtlich eine verfügbare Ersatzschrift. Der Kern der Website kann dadurch grundsätzlich weiterhin dargestellt werden; dies ist jedoch nicht für jede Browser- und Netzwerkkonfiguration ausdrücklich getestet.

---

## 3. Sichtbare Bereiche der Website

## 3.1 Navigationsleiste

Ganz oben befindet sich eine Navigationsleiste. Sie enthält:

- links einen Bildbereich für ein Logo,
- daneben den Namen „HTML Builder“,
- rechts einen orangefarbenen Button.

Die CSS-Regeln ordnen den Button der Klasse `theme-btn` zu. Daher ist sehr wahrscheinlich, dass der Button das Erscheinungsbild zwischen hell und dunkel umschaltet.

Der sichtbare Text des Theme-Buttons ist im bereitgestellten Auszug nicht enthalten. Im Quellcode **nicht eindeutig erkennbar** ist daher, ob er beispielsweise „Dark Mode“, „Dark Mode Toggle“ oder einen Schalterstatus anzeigt.

### Bedienung

1. Oben rechts den orangefarbenen Button anklicken.
2. Prüfen, ob sich der Hintergrund und die Textfarben der Seite ändern.
3. Bei Bedarf denselben Button erneut anklicken, um zur vorherigen Darstellung zurückzukehren.

Die konkrete JavaScript-Implementierung des Theme-Wechsels ist im bereitgestellten Ausschnitt nicht enthalten. Das Wechseln zwischen den definierten Zuständen ist daher aus dem CSS und der Button-Klasse abgeleitet, aber im vorliegenden Auszug nicht vollständig bestätigt.

---

## 3.2 Hero-Bereich

Unterhalb der Navigationsleiste befindet sich ein zentraler Einleitungsbereich mit:

- einer großen orangefarbenen Überschrift,
- einem darunterliegenden erklärenden Text.

Die konkreten Inhalte dieser Texte sind im Auszug nicht vollständig sichtbar. Es ist daher **nicht eindeutig erkennbar**, ob dort Funktionen, Eingabehinweise oder eine kurze Produktbeschreibung erklärt werden.

---

## 3.3 Zwei-Spalten-Layout

Der Hauptbereich ist als Raster mit zwei Spalten angelegt.

Auf Desktop-Bildschirmen stehen die beiden Karten nebeneinander. Bei einer Fensterbreite von höchstens 1.000 Pixeln werden sie untereinander angeordnet. Dadurch bleibt die Bedienung auch auf kleineren Bildschirmen grundsätzlich nutzbar.

Die genaue Zuordnung der einzelnen Karten zu „Eingabe“, „Ausgabe“ und „Vorschau“ ist im Auszug nur teilweise sichtbar. Erkennbar sind:

- ein großer Textbereich mit der CSS-Klasse `textarea`,
- ein Ausgabebereich mit der ID `output`,
- ein eingebetteter Rahmen mit der Klasse `preview`,
- eine Aktionsleiste mit der Klasse `actions`.

---

## 3.4 HTML-Eingabebereich

Der linke beziehungsweise obere Kartenbereich enthält eine große Texteingabe.

Bestätigte Eigenschaften:

- Die Mindesthöhe beträgt 250 Pixel.
- Die Höhe kann durch Ziehen des unteren Randes verändert werden.
- Der Text wird in einer Monospace-Schriftart dargestellt.
- Der Eingabebereich übernimmt die Text- und Hintergrundfarben des aktiven Themes.
- Die maximale Länge des Eingabetexts ist im Quellcode nicht begrenzt.

Der sichtbare Platzhalter oder die Überschrift dieses Bereichs ist im bereitgestellten Ausschnitt nicht enthalten.

### Eingabe

1. Den großen Textbereich anklicken.
2. Den gewünschten HTML-Code eingeben.
3. Beim Einfügen per Tastatur den Shortcut des Betriebssystems verwenden, beispielsweise:
   - Windows: `Strg` + `V`,
   - macOS: `Cmd` + `V`,
   - Linux: `Strg` + `V`.
4. Prüfen, ob der Code vollständig eingefügt wurde.

### Ausgabe

Im Eingabebereich selbst wird kein Status angezeigt. Ob eine Eingabevalidierung, eine automatische Vorschau oder eine Fehlermeldung erfolgt, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 3.5 Aktionsbereich

Unterhalb des Eingabebereichs befindet sich eine Leiste mit mehreren orangefarbenen Buttons. Die Leiste kann bei schmalen Bildschirmen umbrechen.

Im Auszug ist nur die CSS-Klasse `action-btn` erkennbar. Die sichtbaren Beschriftungen der einzelnen Buttons sowie ihre genauen Funktionen sind **nicht eindeutig erkennbar**.

Mögliche Funktionen wie „Generieren“, „Vorschau aktualisieren“, „Kopieren“ oder „Leeren“ dürfen daher nicht als bestätigte Website-Funktionen vorausgesetzt werden.

### Sichere Bedienung

1. Nach Eingabe des HTML-Codes einen der sichtbaren Aktionsbuttons anklicken.
2. Beobachten, ob sich der Ausgabebereich oder die Vorschau verändert.
3. Falls keine sichtbare Reaktion erfolgt, prüfen, ob der Browser JavaScript-Fehler in den Entwicklerwerkzeugen meldet.

---

## 3.6 Ausgabebereich

Der Ausgabebereich besitzt die ID `output` und ist optisch wie ein zusätzlicher großer Textbereich gestaltet.

Er besitzt:

- eine Mindesthöhe von 250 Pixeln,
- eine Texteingabefarbe, die dem aktuellen Theme folgt,
- einen sichtbaren Rahmen.

Ob dieser Bereich:

- das erzeugte HTML als Text,
- eine formatierte Darstellung,
- Fehlermeldungen,
- oder eine andere Ausgabe

anzeigt, ist im vorliegenden Ausschnitt **nicht eindeutig erkennbar**. Die ID allein belegt nur, dass dieser Bereich vom JavaScript adressiert werden kann.

---

## 3.7 Vorschau

Es ist ein eingebetteter Rahmen mit der Klasse `preview` vorhanden. Dieser dient voraussichtlich zur Anzeige einer HTML-Vorschau.

Bestätigte Eigenschaften:

- Breite: 100 Prozent des verfügbaren Bereichs,
- Höhe: 500 Pixel,
- weißer Hintergrund,
- abgerundete Ecken,
- sichtbarer Rahmen.

Die Funktion des Vorschau-Containers wird durch die Klasse `preview` und den Einsatz eines `iframe` naheliegend angenommen. Im bereitgestellten Ausschnitt ist jedoch kein eindeutiger JavaScript-Code enthalten, der die Vorschau aktualisiert.

### Vorschau prüfen

1. HTML-Code in den Eingabebereich eingeben.
2. Den tatsächlich sichtbaren Aktionsbutton auswählen, der die Vorschau erzeugt oder aktualisiert.
3. Prüfen, ob der eingebettete Bereich die Ausgabe darstellt.

Falls die Vorschau leer bleibt, ist im Auszug nicht eindeutig erkennbar, ob der Grund in ungültigem HTML, in einem nicht ausgeführten JavaScript-Event oder in der unvollständigen Datei liegt.

---

## 3.8 Dark Mode

Für das dunkle Erscheinungsbild ist ein eigener Farbsatz definiert. Zu den sichtbaren Änderungen gehören:

- dunkler Seitenhintergrund,
- dunklere Kartenflächen,
- helle Haupttexte,
- hellere, gedämpfte Nebenfarben,
- dunklere Schatten.

Der dunkle Modus wird über das Attribut `data-theme="dark"` gesteuert. Ob diese Eigenschaft dauerhaft gespeichert wird, ist **nicht eindeutig erkennbar**. Es gibt im sichtbaren Auszug keinen Hinweis auf `localStorage`, Cookies oder eine Server-Speicherung.

---

## 3.9 Fußzeile

Am Ende der Seite befindet sich eine zentrierte Fußzeile. Sie verwendet die Nebenfarbe und enthält offenbar einen kurzen Hinweistext.

Der genaue Text der Fußzeile ist im Auszug nicht enthalten.

---

## 4. Integrierter Kundenservice

### 4.1 Zweck

Im unteren rechten Bildschirmbereich befindet sich ein runder, grüner Button mit einem Kundenservice-Symbol. Er öffnet ein Chat-Fenster mit der Überschrift:

- **„lamacHub Kundenservice“**
- **„KI-gestützter Support“**

Der Service ist ausdrücklich als KI-gestützter Support gekennzeichnet.

### 4.2 Chatfenster öffnen

1. Die Seite bis zum unteren rechten Bildschirmrand öffnen.
2. Den grünen runden Button anklicken.
3. Das Chatfenster „lamacHub Kundenservice“ öffnet sich.
4. Die Begrüßung „Hallo! Wie kann ich dir weiterhelfen?“ erscheint.

Auf schmalen Bildschirmen wird das Chatfenster fast über die gesamte Breite dargestellt.

### 4.3 Nachricht schreiben

1. Das Chatfenster öffnen.
2. Das Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“** anklicken.
3. Die Frage eingeben.
4. Die Nachricht mit dem Pfeilbutton rechts neben dem Eingabefeld senden.

Alternativ kann die Nachricht über die Eingabetaste abgeschickt werden, sofern das Formular den üblichen Browserverschlag nutzt. Dies ist im gezeigten Formularcode nicht ausdrücklich über einen `keydown`-Handler erkennbar; das Standardverhalten eines Formulars legt das Absenden jedoch in der Regel nahe.

### 4.4 Eingabegrenzen

- Das Eingabefeld ist erforderlich.
- Eine leere Nachricht kann daher nicht abgeschickt werden.
- Die maximale Länge beträgt 1.800 Zeichen.
- `autocomplete="off"` ist gesetzt.
- Während eine Antwort verarbeitet wird, ist der Sendenbutton deaktiviert.
- Der Chat scrollt nach neuen Nachrichten automatisch zum Ende.

### 4.5 Darstellung der Antworten

Antworten können folgende Markdown-Elemente darstellen:

- Absätze,
- Überschriften,
- Listen,
- Hervorhebungen,
- kursiver Text,
- durchgestrichener Text,
- Inline-Code,
- Codeblöcke,
- Tabellen,
- Zitate,
- Links,
- horizontale Linien.

Links werden nur als klickbare Hyperlinks übernommen, wenn sie mit `http://` oder `https://` beginnen. Andere Protokolle werden nicht verlinkt. Öffnen sich Links in einem neuen Tab, wird zusätzlich `noopener noreferrer` gesetzt.

### 4.6 Chat schließen

1. Im Chatfenster oben rechts auf **„×“** klicken.
2. Das Chatfenster wird ausgeblendet.
3. Der grüne runde Button bleibt sichtbar und kann den Chat erneut öffnen.

Im bereitgestellten Auszug ist nicht eindeutig erkennbar, ob die bisherige Chat-Historie beim Schließen und erneuten Öffnen erhalten bleibt. Intern wird eine History-Variable angelegt; deren genaues lifecycle-Verhalten ist im gekürzten Teil des Codes nicht vollständig sichtbar.

---

## 5. Datenschutz und Berechtigungen

## 5.1 Übermittlung von Support-Nachrichten

Der Kundenservice übermittelt eingegebene Nachrichten an eine externe, in der Datei hinterlegte Worker-Adresse. Dabei handelt es sich um eine externe Verbindung. Die Nachricht wird somit an einen außerhalb der Website liegenden Dienst übertragen.

Welche Daten der Worker zusätzlich verarbeitet, speichert oder protokolliert, ist **im Quellcode nicht eindeutig erkennbar**.

## 5.2 Chatverlauf

Im Quellcode ist ein lokaler Chatverlauf vorgesehen. Ob dieser:

- nur für die aktuelle Sitzung,
- im Browser,
- oder serverseitig

gespeichert wird, ist im Ausschnitt nicht vollständig feststellbar.

Es ist keine sichtbare Anmeldung und keine erkennbare Kontoerstellung vorhanden. Daher wird im bereitgestellten Code keine authentifizierte Benutzerverwaltung beschrieben.

## 5.3 Inhalte aus dem HTML-Editor

Der eingegebene HTML-Code wird im gezeigten Hauptbereich nicht an den Support-Service übertragen. Ein solcher Mechanismus ist im Ausschnitt nicht erkennbar. Der Nutzer kann jedoch eigenständig Supportfragen formulieren und dabei sensible Inhalte in das Chat-Eingabefeld kopieren.

Empfehlung:
