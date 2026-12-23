<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder

- **Website-Name:** HTMLBuilder
- **Titel der Website laut Quellcode:** „HTML Builder“
- **Vermuteter Zweck:** Eine browserbasierte Website zum Erstellen, Bearbeiten und Anzeigen von HTML-Code. Der Quellcode enthält Layout-, Eingabe-, Ausgabe- und Vorschauelemente. Einzelne Funktionen konnten aufgrund des gekürzten Quellcodes nicht vollständig bestätigt werden.
- **Quellcode-Pfad:** `HTMLBuilder/index.html`
- **Datum der Erstellung:** 18.03.2025

> **Hinweis zur Quellcodegrundlage:** Der bereitgestellte Auszug ist ausdrücklich gekürzt und enthält teilweise eingebettete RTF-/Rich-Text-Fragmente. Die Dokumentation beschreibt daher nur erkennbare Elemente und kennzeichnet nicht eindeutig belegbare Abläufe entsprechend.

---

## 1. Überblick

HTMLBuilder ist eine einzelne, clientseitig gestaltete Weboberfläche. Im Quellcode erkennbar sind:

- eine Navigationsleiste mit einem Bild und der Bezeichnung „HTML Builder“,
- ein großer Begrüßungs- und Erläuterungsbereich,
- zwei nebeneinander angeordnete Karten beziehungsweise Arbeitsbereiche,
- ein mehrzeiliges Eingabefeld,
- orange hervorgehobene Aktionsschaltflächen,
- ein Ausgabebereich,
- ein eingebetteter Vorschau-Bereich,
- ein Theme-Umschalter für ein helles und ein dunkles Erscheinungsbild,
- ein fest positionierter Kundenservice-Chat,
- eine responsive Darstellung für kleinere Bildschirmbreiten.

Die genaue Zuordnung der sichtbaren Überschriften und Schaltflächen ist nicht vollständig erkennbar, weil der zentrale HTML-Inhalt des Arbeitsbereichs im bereitgestellten Auszug nur teilweise bzw. in einem RTF-Fragment enthalten ist.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die Nutzung werden keine besonderen Angaben zu einer Anmeldung oder zu einem Benutzerkonto gefunden. Es ist daher **nicht eindeutig erkennbar**, ob die Website ohne Einschränkungen öffentlich zugänglich ist.

Der Quellcode setzt voraus:

- einen aktuellen Browser mit JavaScript-Unterstützung,
- HTML5- und CSS3-Unterstützung,
- Unterstützung für `iframe`-Elemente,
- für das Chat-Fenster eine Bildschirmhöhe, die CSS-Einheiten wie `dvh` unterstützt.

### 2.2 Internetverbindung

Eine Internetverbindung ist für die Darstellung der extern eingebundenen Schriftart „Inter“ erforderlich. Die Hauptfunktionalität des HTMLBuilders wird im vorliegenden Quellcode jedoch clientseitig gestaltet.

Der Kundenservice-Chat sendet Anfragen an einen externen Worker-Dienst. Für eine Antwort aus diesem Chat ist daher eine erreichbare Verbindung zu diesem Dienst erforderlich.

### 2.3 Browserberechtigungen

Im Quellcode ist keine Anmeldung, keine Rollenprüfung und keine sichtbare Freigabeabfrage für die HTML-Erstellung erkennbar. Die Ausführung von HTML in der Vorschau erfolgt allerdings in einem eingebetteten Rahmen. Ob dabei zusätzliche Einschränkungen wie ein `sandbox`-Attribut oder eine Content Security Policy eingesetzt werden, ist im gekürzten Quellcode **nicht eindeutig erkennbar**.

---

## 3. Sichtbare Bereiche der Website

## 3.1 Navigationsleiste

Oben auf der Seite befindet sich eine horizontale Navigationsleiste. Diese enthält:

- ein sichtbares Bild mit einer maximalen Größe von 44 × 44 Pixeln,
- die textuelle Marke „HTML Builder“,
- rechts mindestens eine Schaltfläche mit der Klasse `theme-btn`.

Die Navigationsleiste ist auf eine maximale Breite von 1400 Pixel begrenzt und zentriert sich im Browserfenster.

### Themenumschalter

Die orange Schaltfläche rechts in der Navigationsleiste dient aufgrund der CSS-Klassen `theme-btn`, der Variable `[data-theme="dark"]` und der Beschreibung des dunklen Farbschemas sehr wahrscheinlich zum Umschalten zwischen:

- hellem Erscheinungsbild,
- dunklem Erscheinungsbild.

**Bestätigt:** Für beide Erscheinungsbilder sind Farbvariablen hinterlegt.

**Im Quellcode nicht eindeutig erkennbar:** Die sichtbare Beschriftung der Schaltfläche sowie der genaue Ablauf beim Umschalten. Die tatsächliche JavaScript-Logik für den Theme-Wechsel wurde im gekürzten Auszug nicht vollständig gezeigt.

---

## 3.2 Begrüßungsbereich

Unterhalb der Navigationsleiste befindet sich ein zentral ausgerichteter Hero-Bereich mit:

- einer großen Überschrift in Akzentfarbe,
- einem erläuternden Text in der Farbe `var(--muted)`.

Die Überschrift verwendet im CSS eine Größe von 3rem und wird auf kleineren Bildschirmen auf 2rem reduziert.

Der konkrete Text dieser Überschrift und des Beschreibungstexts ist im gekürzten Quellcode nicht zuverlässig lesbar. Daher werden hier keine nicht belegten Formulierungen wiedergegeben.

---

## 3.3 Arbeitsbereich

Der zentrale Arbeitsbereich besteht aus einem Raster mit zwei gleich breiten Karten. Die Karten besitzen:

- einen halbtransparenten weißen beziehungsweise dunklen Hintergrund,
- abgerundete Ecken,
- einen Schatten,
- einen feinen Rahmen,
- ausreichend Innenabstand.

Bis zu einer Bildschirmbreite von 1000 Pixeln werden die Karten untereinander angezeigt. Auf breiteren Bildschirmen stehen sie nebeneinander.

### Eingabebereich

Im Quellcode ist ein `textarea` mit folgenden Eigenschaften vorhanden:

- es nimmt die gesamte Breite des jeweiligen Bereichs ein,
- es besitzt eine Mindesthöhe von 250 Pixeln,
- es kann vertikal vergrößert oder verkleinert werden,
- es verwendet eine Monospace-Schrift,
- es übernimmt die Texte- und Rahmenfarben des aktiven Themes.

Dieser Bereich dient sehr wahrscheinlich zur Eingabe von HTML-Code. Diese Zweckzuordnung ist durch die Seitenbenennung und das Vorhandensein eines separaten Vorschau-Bereichs naheliegend, im gekürzten HTML-Teil jedoch nicht vollständig ausgeschrieben.

### Aktionsbereich

Unterhalb des Eingabefeldes ist ein Bereich mit der Klasse `actions` vorgesehen. Er kann mehrere Schaltflächen aufnehmen, da er bei Platzmangel automatisch umbricht.

Im Quellcode ist die Klasse `action-btn` für orange Aktionsschaltflächen definiert. Die tatsächlichen sichtbaren Beschriftungen der Schaltflächen sind im gekürzten Material nicht eindeutig feststellbar und werden deshalb hier nicht erfunden.

### Ausgabebereich

Ein Element mit der ID `output` besitzt eine Mindesthöhe von 250 Pixeln. Es ist für die Anzeige eines Ergebnisses vorgesehen.

**Im Quellcode nicht eindeutig erkennbar:**

- ob das Ergebnis als HTML-Quelltext,
- als gerenderter HTML-Code,
- oder als anderer Text ausgegeben wird.

Ein separater `iframe` mit der Klasse `preview` ist ebenfalls vorhanden. Er besitzt eine Höhe von 500 Pixeln und dient sehr wahrscheinlich zur Live-Vorschau des eingegebenen HTMLs.

---

## 3.4 Vorschau

Der Vorschau-Bereich ist ein rahmenloses `iframe` mit weißem Hintergrund. In desktopbasierten Browsern wird er mit 500 Pixeln Höhe dargestellt.

Bestätigt ist:

- Das `iframe` ist Bestandteil der Seite.
- Es besitzt eine feste Mindestdarstellungshöhe.
- Es füllt die verfügbare Breite aus.
- Die Darstellung ist unabhängig vom dunklen Seitenhintergrund weiterhin weiß.

**Vermutung:** Das `iframe` erhält den Inhalt des Eingabefeldes als HTML und zeigt diesen gerendert an.

**Im Quellcode nicht eindeutig erkennbar:**

- ob die Vorschau sofort bei jeder Eingabe aktualisiert wird,
- ob sie über eine eigene Schaltfläche gestartet wird,
- ob externe Ressourcen in der Vorschau blockiert werden,
- ob JavaScript in der Vorschau ausgeführt wird,
- ob eine isolierte Sandbox verwendet wird.

---

## 3.5 Fußbereich

Am Ende der Seite steht ein zentrierter Footer mit grauer Textfarbe und zusätzlichem vertikalem Abstand.

Der genaue Footer-Text ist im gekürzten Quellcode nicht eindeutig lesbar.

---

## 3.6 Kundenservice-Chat

Zusätzlich zum HTMLBuilder ist ein eigener Bereich mit der Bezeichnung „lamacHub Kundenservice“ eingebunden.

### Öffnen und Schließen

- Unten rechts befindet sich ein runder, grüner Öffner mit einem Chat-Symbol.
- Der zugehörige aria-Beschriftung lautet „Kundensupport öffnen“.
- Nach dem Öffnen erscheint ein fest positioniertes Fenster.
- Im Fensteroberteil befindet sich die Schaltfläche „×“ mit der aria-Beschriftung „Chat schließen“.

### Chatverlauf

Der Chatverlauf befindet sich im Element „lamac-ai-messages“. Er ist standardmäßig mit folgender Begrüßung gefüllt:

> Hallo! Wie kann ich dir weiterhelfen?

Der Verlauf kann gescrollt werden. Eine animierte Anzeige mit drei Punkten signalisiert, während der Kundenservice antwortet.

### Nachrichteneingabe

Im Eingabefeld mit dem Platzhalter „Nachricht schreiben …“ kann der Besucher eine Frage eingeben.

Eigenschaften:

- Das Feld ist erforderlich.
- Es akzeptiert maximal 1800 Zeichen.
- Die automatische Vervollständigung ist deaktiviert.
- Die aria-Beschriftung lautet „Deine Nachricht“.
- Ein runder Pfeil sendet die Nachricht.

### Darstellung der Antworten

Antworten werden in Chatblöcken dargestellt. Die Oberfläche unterstützt die Darstellung von:

- fettem und kursivem Text,
- Überschriften,
- Listen,
- Zitaten,
- Links,
- Inline-Code,
- Codeblöcken,
- Tabellen,
- Trennlinien.

Eingebettetes HTML aus Antworten wird vor der Darstellung maskiert. Links werden nur für die Protokolle `http:` und `https:` zugelassen und öffnen sich in einem neuen Tab.

---

## 4. Bedienung des HTMLBuilders

Die folgende Anleitung beschreibt den wahrscheinlich vorgesehenen Arbeitsablauf. Die Punkte, die im gekürzten Quellcode nicht eindeutig belegt sind, werden ausdrücklich gekennzeichnet.

## 4.1 HTML-Code eingeben

1. Öffnen Sie die Website im Browser.
2. Suchen Sie das mehrzeilige Eingabefeld im Arbeitsbereich.
3. Klicken Sie in das Eingabefeld.
4. Geben Sie Ihren HTML-Code ein.
5. Nutzen Sie den Ziehpunkt am rechten unteren Rand des Feldes, um dessen Höhe bei Bedarf zu verändern.

Das Eingabefeld ist frei skalierbar. Es steht daher nicht fest, dass nur ein bestimmtes Format oder eine Höchstlänge für HTML-Code zulässig ist.

## 4.2 Code verarbeiten

1. Prüfen Sie den eingegebenen Code.
2. Verwenden Sie eine der sichtbaren Aktionsschaltflächen im Bereich unterhalb des Eingabefeldes.
3. Warten Sie auf die Anzeige im Ausgabebereich und gegebenenfalls in der Vorschau.

**Im Quellcode nicht eindeutig erkennbar:** Die genaue Bezeichnung und Funktion der einzelnen Aktionsschaltflächen. Im Auszug ist nur erkennbar, dass mehrere orangefarbene Schaltflächen vorgesehen sind.

## 4.3 Vorschau prüfen

1. Öffnen Sie den Eintrag beziehungsweise die Schaltfläche, deren Beschriftung auf „Vorschau“, „Anzeigen“ oder „Preview“ hinweist.
2. Prüfen Sie das gerenderte Ergebnis im weißen Bereich.
3. Passen Sie bei Abweichungen den HTML-Code im Eingabefeld an.
4. Wiederholen Sie die Verarbeitung.

Diese konkrete Schrittfolge setzt eine Vorschau-Aktionsschaltfläche voraus. Die tatsächliche sichtbare Beschriftung ist im gekürzten Quellcode nicht eindeutig erkennbar.

## 4.4 Ausgabe verwenden

Der Ausgabebereich ist mindestens 250 Pixel hoch. Er kann je nach Implementierung:

- den erzeugten HTML-Code,
- eine Fehlermeldung,
- oder ein anderes Verarbeitungsergebnis anzeigen.

**Im Quellcode nicht eindeutig erkennbar:** Ob der Ausgabebereich Text kopierbar, herunterladbar oder anderweitig weiterverarbeitbar ist.

## 4.5 Erscheinungsbild wechseln

1. Kliczen Sie auf die Schaltfläche in der rechten Hälfte der Navigationsleiste.
2. Prüfen Sie, ob Hintergrund, Karten, Texte und Rahmen in das dunkle Farbschema wechseln.
3. Klicken Sie erneut, um zurückzuschalten.

Die sichtbare Beschriftung dieser Schaltfläche und ihre genaue JavaScript-Implementierung sind im gekürzten Auszug nicht eindeutig erkennbar.

---

## 5. Bedienung des Kundenservice-Chats

## 5.1 Support-Chat öffnen

1. Klicken Sie auf das runde grüne Chat-Symbol unten rechts.
2. Das Fenster „lamacHub Kundenservice“ öffnet sich.
3. Beginnen Sie mit Ihrer Frage im Feld „Nachricht schreiben …“.

## 5.2 Frage senden

1. Tippen Sie Ihre Nachricht in das Eingabefeld.
2. Senden Sie die Nachricht über den Pfeil rechts neben dem Eingabefeld.
3. Während die Antwort vorbereitet wird, erscheint eine animierte Statusanzeige.
4. Die Antwort wird anschließend im Chatverlauf angezeigt.
5. Der Chatverlauf scrollt automatisch
