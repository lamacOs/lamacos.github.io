<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder

**Vermuteter Zweck:** HTMLBuilder ist eine browserbasierte Website, mit der HTML- und CSS-Code eingegeben, bearbeitet und in einer Vorschau dargestellt werden kann. Zusätzlich enthält die Seite einen KI-gestützten Kundensupport-Chat.

**Quellcode-Pfad:** `HTMLBuilder/index.html`  
**Datum der Erstellung:** 2025

> **Hinweis zur Quellcodeanalyse:** Der bereitgestellte Auszug ist unvollständig. Der sichtbare HTML-Body und das JavaScript der Hauptanwendung wurden nicht vollständig übermittelt. Aussagen zu Funktionen, Schaltflächen und Abläufen sind deshalb als **bestätigt**, **begründet vermutet** oder **im Quellcode nicht eindeutig erkennbar** gekennzeichnet.

---

## 1. Überblick

HTMLBuilder ist eine statische Weboberfläche mit einem modernen Kartenlayout. Der Quellcode sieht folgende Bereiche vor:

- eine Navigationsleiste mit Branding,
- einen möglichen Hauptbereich beziehungsweise Hero-Bereich,
- ein zweispaltiges Arbeitsbereich-Layout,
- ein Eingabefeld für HTML beziehungsweise CSS,
- Ausgabeflächen,
- eine HTML-Vorschau in einem eingebetteten Rahmen,
- einen hellen und einen dunklen Darstellungsmodus,
- einen浮Fixierten Kundensupport-Chat unten rechts,
- eine Fußzeile.

Auf Desktop-Bildschirmen werden die beiden Arbeitsbereiche nebeneinander angezeigt. Ab einer Bildschirmbreite von maximal 1.000 Pixeln werden sie untereinander angeordnet.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die grundlegende Nutzung werden benötigt:

- ein aktueller Webbrowser,
- eine Internetverbindung,
- JavaScript im Browser,
- Unterstützung für responsive CSS und eingebettete Frames,
- für die Vorschau eine erreichbare Seite beziehungsweise ein gültiger HTML-Inhalt.

Die Seite lädt die Schriftart „Inter“ über Google Fonts. Falls diese Ressource nicht geladen werden kann, verwendet der Browser ersatzweise die im CSS angegebene Standardschrift.

### 2.2 Keine bestätigte Anmeldung erforderlich

Im Quellcode ist **keine Anmeldung, kein Benutzerkonto und keine Registrierung** erkennbar. Die Anwendung wird daher vermutlich ohne Konto direkt im Browser verwendet.

Ob eine serverseitige Speicherung, ein Backend oder eine Benutzerverwaltung vorhanden sind, ist im vorliegenden Auszug **nicht eindeutig erkennbar**.

---

## 3. Sichtbare Bereiche

## 3.1 Navigationsleiste

Im Quellcode ist eine Navigationsleiste mit der Klasse `navbar` definiert. Sie enthält:

- links einen Branding-Bereich mit Logo und Name,
- rechts mindestens eine Aktionsschaltfläche,
- eine Schaltfläche zum Wechseln des Farbschemas.

Der konkrete sichtbare Text der Schaltflächen ist im gekürzten Auszug **nicht eindeutig erkennbar**. Die Klassennamen `theme-btn` und `action-btn` lassen auf eine Designumschaltung und mindestens eine weitere Hauptaktion schließen.

### Mögliche Gestaltung

Der Logo-Bereich verwendet:

- ein Bild mit einer Größe von 44 × 44 Pixeln,
- einen fetten Website- beziehungsweise Produktnamen.

Das genaue Logo und die genaue Beschriftung sind im Auszug nicht vollständig sichtbar.

---

## 3.2 Hero-Bereich

Im Quellcode ist ein zentral ausgerichteter Hero-Bereich mit einer großen Überschrift und einem erklärenden Text definiert.

Bestätigt sind:

- eine orange Hauptüberschrift,
- ein darunterliegender, grau dargestellter Erklärungstext,
- ein vertikaler Abstand zum nachfolgenden Arbeitsbereich.

Der genaue Text der Überschrift und Beschreibung ist im übermittelten Ausschnitt **nicht eindeutig erkennbar**.

---

## 3.3 Arbeitsbereich

Die Anwendung verwendet ein Raster mit zwei gleich breiten Spalten:

1. links ein Eingabebereich,
2. rechts ein Ausgabe- und Vorschaubereich.

Der linke Bereich enthält ein mehrzeiliges Textfeld mit:

- monospaced Schrift,
- vertikal veränderbarer Höhe,
- standardmäßig mindestens 250 Pixeln Höhe,
- rundem Rahmen und Ecken,
- farblich angepasstem Hintergrund,
- automatischem Zeilenumbruch beziehungsweise Umbruch des Textinhalts.

Unter dem Textfeld ist ein Aktionsbereich mit flexiblen Schaltflächen vorgesehen. Die genaue Anzahl und Beschriftung der Schaltflächen ist im Auszug **nicht eindeutig erkennbar**.

Rechts befinden sich laut CSS:

- ein Ausgabecontainer,
- ein Element mit der ID `output`,
- ein Vorschaufenrahmen mit der Klasse `preview`.

Der Vorschauerahmen ist:

- 500 Pixel hoch,
- über die verfügbare Breite gestreckt,
- ohne sichtbaren Rahmen,
- mit weißem Hintergrund,
- mit abgerundeten Ecken.

---

## 3.4 Ausgabe

Der Bereich mit der ID `output` besitzt eine Mindesthöhe von 250 Pixeln.

Ob dort:

- der erzeugte HTML-Code,
- eine Fehlermeldung,
- ein Statusbericht oder
- eine Kombination aus diesen Angaben

angezeigt wird, ist im gekürzten Quellcode **nicht eindeutig erkennbar**.

Es ist jedoch bestätigt, dass die Anwendung für die Darstellung beziehungsweise Verarbeitung des Eingabecodes mindestens einen Ausgabebereich vorsieht.

---

## 3.5 Vorschau

Der Vorschaucontainer ist als eingebetteter Frame angelegt. Er soll das Ergebnis der HTML-Eingabe sichtbar darstellen.

Bestätigt ist:

- die Vorschau ist 500 Pixel hoch,
- sie passt sich an die verfügbare Breite an,
- sie besitzt einen weißen Hintergrund.

**Begründet vermutet:** Die Eingabe enthält HTML beziehungsweise Stylesheet-Code, der in den Frame geschrieben oder als `srcdoc` eingebettet wird. Der konkrete Mechanismus ist im Auszug nicht vollständig sichtbar.

### Sicherheitsaspekt

Die Ausgabe kann HTML und CSS ausführen, wenn sie direkt in einen Frame geladen wird. Aus diesem Grund sollte der Builder nur HTML verwenden, dem vertraut wird. Der Quellcode enthält im sichtbaren Ausschnitt keine bestätigte Sandbox mit strengen Einschränkungen für Skripte.

---

## 3.6 Helles und dunkles Farbschema

Die Seite besitzt zwei definierte Farbschemata:

- **Standard:** heller Hintergrund mit weißlichen Karten,
- **dunkles Schema:** dunkler Hintergrund mit dunklen Karten.

Für das dunkle Schema ist das Attribut `data-theme="dark"` vorgesehen. Eine Schaltfläche mit der Klasse `theme-btn` ist im CSS definiert. Es ist daher bestätigt, dass die Oberfläche einen Dunkelmodus vorsieht.

Der genaue sichtbare Text der Umschaltfläche und deren Position sind im gekürzten Auszug **nicht eindeutig erkennbar**.

---

## 3.7 Fußzeile

Am Ende der Seite ist eine zentrierte Fußzeile vorgesehen. Sie erscheint in der sekundären Textfarbe und erhält zusätzlichen Abstand sowie Innenabstand.

Der konkrete Inhalt der Fußzeile ist **im Quellcode nicht eindeutig erkennbar**.

---

# 4. HTMLBuilder bedienen

## 4.1 Code eingeben

1. Öffnen Sie HTMLBuilder im Browser.
2. Suchen Sie im linken Kartenbereich das große Textfeld.
3. Klicken Sie in das Textfeld.
4. Geben Sie den gewünschten HTML- und/oder CSS-Code ein.
5. Nutzen Sie den Zeilenumbruch des Textfelds, um längere Inhalte zu gliedern.
6. Ziehen Sie bei Bedarf am unteren Rand des Textfelds, um dessen Höhe zu vergrößern.

Der genaue Platzhaltertext des Eingabefelds ist im Ausschnitt **nicht eindeutig erkennbar**.

---

## 4.2 Vorschau aktualisieren

1. Geben Sie den Code in das Eingabefeld ein.
2. Betätigen Sie die dafür vorgesehene Aktionsschaltfläche im Bereich unter dem Textfeld.
3. Prüfen Sie das Ergebnis im rechten Vorschaufenster.
4. Passen Sie den Eingabecode an, falls das Ergebnis nicht Ihren Erwartungen entspricht.
5. Aktualisieren Sie die Vorschau erneut.

Die genaue Bezeichnung der Aktionsschaltfläche ist im gekürzten Quellcode **nicht eindeutig erkennbar**. Das CSS belegt jedoch, dass im Aktionsbereich mehrere Schaltflächen vorgesehen sind.

---

## 4.3 Ausgabe prüfen

1. Beobachten Sie nach der Verarbeitung den Bereich mit der ID `output`.
2. Prüfen Sie, ob dort Code, eine Meldung oder ein anderes Ergebnis angezeigt wird.
3. Markieren Sie relevante Inhalte mit Maus oder Tastatur, falls sie kopiert werden sollen.

Eine bestätigte Funktion zum Kopieren der Ausgabe ist im vorliegenden Ausschnitt **nicht erkennbar**. Verwenden Sie daher die normale Browserauswahl und das Kopierkommando des Systems.

---

## 4.4 Zwischen hellem und dunklem Design wechseln

1. Suchen Sie in der Navigationsleiste die Designumschaltung.
2. Betätigen Sie die Schaltfläche.
3. Prüfen Sie, ob sich Hintergrund, Textfarben und Kartenfarben ändern.

Die sichtbare Beschriftung der Schaltfläche ist **im Quellcode nicht eindeutig erkennbar**.

---

## 4.5 Kundensupport-Chat verwenden

Der Kundensupport-Chat ist im Quellcode vollständig erkennbar.

### Chat öffnen

1. Suchen Sie rechts unten die runde grüne Schaltfläche mit dem Support-Symbol.
2. Klicken Sie darauf.
3. Das Chatfenster „lamacHub Kundenservice“ öffnet sich über der Seite.
4. Die Begrüßung „Hallo! Wie kann ich dir weiterhelfen?“ erscheint im Nachrichtenbereich.

### Nachricht senden

1. Klicken Sie in das Eingabefeld mit dem Platzhalter „Nachricht schreiben“.
2. Geben Sie Ihre Frage ein.
3. Klicken Sie auf das Sendesymbol oder drücken Sie die Eingabetaste.
4. Ihre Nachricht erscheint rechts in grüner Farbe.
5. Während die Antwort geladen wird, zeigt eine Animation drei animierte Punkte an.
6. Die Antwort erscheint anschließend als formatierte Chatnachricht.

Das Eingabefeld erlaubt maximal 1.800 Zeichen. Eine leere Nachricht kann wegen der Formularvalidierung nicht gesendet werden.

### Chat schließen

1. Klicken Sie oben rechts im Chatfenster auf das „×“.
2. Das Chatfenster wird ausgeblendet.
3. Die runde Support-Schaltfläche rechts unten bleibt verfügbar.

### Unterstützte Formatierungen in Antworten

Der Chat kann Antworten mit folgenden Markdown-Elementen darstellen:

- Überschriften,
- Absätze,
- fett und kursiv,
- durchgestrichener Text,
- Aufzählungen und nummerierte Listen,
- Zitate,
- Inline-Code,
- Codeblöcke,
- Tabellen,
- horizontale Linien,
- HTTP- und HTTPS-Links.

Eingebettete Links öffnen sich in einem neuen Tab. Andere Linkprotokolle werden nicht als klickbare Links übernommen.

---

# 5. Eingaben und Ausgaben

## 5.1 HTML-/CSS-Eingabefeld

### Eingabe

- frei formulierbarer HTML- beziehungsweise CSS-Code,
- mehrzeilig,
- manuell veränderbare Höhe.

### Ausgabe

- gerenderte HTML-Vorschau in einem eingebetteten Rahmen,
- zusätzlich ein Ausgabebereich, dessen genauer Inhalt im Ausschnitt **nicht eindeutig erkennbar** ist.

---

## 5.2 Chat-Eingabefeld

### Eingabe

- Textnachricht,
- maximal 1.800 Zeichen,
- Pflichtfeld,
- kein Autoverlauf im Browser.

### Ausgabe

- Nutzertext wird als eigener Chatbubble dargestellt.
- Antworten des Kundenservice werden mit Markdown-Formatierung dargestellt.
- Während der Verarbeitung ist eine Statusanzeige sichtbar.
- Während einer laufenden Anfrage wird die Sendeschaltfläche deaktiviert.

---

## 5.3 Externer KI-Dienst

Die Chatfunktion sendet Anfragen an einen extern konfigurierten KI-Endpunkt. Die konkrete Adresse ist eine technische Konfigurationsangabe und wird hier aus Sicherheitsgründen nicht wiedergegeben.

Bestätigt ist:

- Der Dienst wird über eine Worker-Adresse angesprochen.
- Die Antworten werden als Markdown interpretiert.
- Der Inhalt wird vor der HTML-Ausgabe maskiert.
- Links dürfen nur über HTTP oder HTTPS erzeugt werden.

Im Quellcode ist **nicht eindeutig erkennbar**:

- welcher Anbieter hinter dem Dienst steht,
- welche Datenschutzrichtlinie gilt,
- ob Nachrichten dauerhaft gespeichert werden,
- ob personenbezogene Daten an Dritte weitergegeben werden,
- ob der Dienst authentifiziert oder protokolliert wird.

---

# 6. Typische Probleme und Fehlerbehebung

## 6.1 Die Vorschau bleibt leer

### Mögliche Ursachen

- Das Eingabefeld enthält keinen gültigen HTML-Inhalt.
- Der HTML-Code ist unvollständig.
- Der Browser blockiert eingebettete Inhalte.
- Ein benötigetes Stylesheet oder eine externe Ressource ist nicht erreichbar.

### Vorgehen

1. Prüfen Sie, ob im Eingabefeld ein vollständiges Grundgerüst steht, beispielsweise mit `html`, `head` und `body`.
2. Schließen Sie versehentlich offene Tags.
3. Entfernen Sie vorübergehend Verweise auf externe Ressour
