<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder – Support-Dokumentation

**Vermuteter Zweck:** HTMLBuilder ist eine webbasierte Anwendung, in der HTML-Code eingegeben, verarbeitet und offenbar in einer Vorschau dargestellt werden kann. Zusätzlich enthält die Seite einen KI-gestützten Kundenservice-Chat.

**Quellcode-Pfad:** `HTMLBuilder/index.html`

**Datum der Erstellung:** 22.02.2025

> **Hinweis zur Quellcodebasis:** Der bereitgestellte Auszug ist unvollständig. Außerdem ist der HTML-Bereich der Datei an einer Stelle durch einen sichtbaren RTF-Textblock unterbrochen. Einige sichtbare Beschriftungen, die Navigation sowie die vollständige JavaScript-Logik des HTML-Editors sind daher **im Quellcode nicht eindeutig erkennbar**. Die folgende Dokumentation beschreibt ausschließlich bestätigte Funktionen und kennzeichnet begründete Vermutungen entsprechend.

---

## 1. Überblick

HTMLBuilder besteht nach dem vorliegenden Quellcode aus folgenden Bereichen:

1. Kopfbereich mit Navigation und einem Themenwechsel
2. Hero-Bereich mit Seitentitel und kurzer Beschreibung
3. HTML-Eingabebereich
4. Aktionsbereich mit Schaltflächen
5. Ausgabe- und Vorschaubereich
6. Fußbereich
7. Fest positionierter KI-Kundenservice-Chat

Die Seite ist responsiv gestaltet. Bei einer Bildschirmbreite von maximal 1000 Pixeln wird das zweispaltige Layout in eine einzelne Spalte geändert.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die Nutzung wird ein aktueller Browser mit JavaScript-Unterstützung vorausgesetzt.

Bestätigt unterstützt der Quellcode:

- moderne Browser mit JavaScript
- Nutzung auf Desktop- und Mobilgeräten
- Anpassung des Textbereichs durch vertikales Ziehen
- hellen und dunklen Darstellungsmodus

### 2.2 Voraussetzungen für den Kundenservice-Chat

Der Chat sendet Nachrichten an einen externen KI-Dienst. Für eine Antwort wird daher eine funktionierende Internetverbindung benötigt.

Ob der Dienst eine Anmeldung, ein Benutzerkonto oder eine bestimmte Browsereinstellung voraussetzt, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 3. Aufbau der Website

## 3.1 Navigation und Themenwechsel

Im Kopfbereich ist ein Navigationsbereich mit einer Maximalkonstruktion von 1400 Pixeln vorgesehen. Er enthält:

- einen Markenbereich mit Logo und dem Text **„HTMLBuilder“**
- eine Schaltfläche für den Wechsel zwischen hellem und dunklem Design

Die Gestaltung der Schaltflächen ist im Quellcode als `.theme-btn` definiert. Die konkrete sichtbare Beschriftung oder das verwendete Symbol ist im bereitgestellten Auszug jedoch nicht enthalten.

###主题wechsel bedienen

1. Oben rechts die Schaltfläche für das Theme anklicken.
2. Die Website wechselt zwischen dem hellen und dem dunklen Farbschema.
3. Die Auswahl wird im Quellcode nicht ausdrücklich dauerhaft gespeichert. Daher ist **nicht bestätigt**, dass die Einstellung einen Browser-Neustart übersteht.

**Bestätigt:** Der Wechsel des Farbschemas ist implementiert.  
**Nicht eindeutig erkennbar:** Exakte Beschriftung, Symbol und Speicherung der Auswahl.

---

## 3.2 Hero-Bereich

Unterhalb der Navigation ist ein zentrierter Hero-Bereich vorgesehen. Er enthält laut CSS:

- eine große Überschrift
- einen darunterliegenden Beschreibungstext

Die Hero-Überschrift verwendet die orange Akzentfarbe. Der genaue Text ist im vorliegenden HTML-Auszug nicht enthalten.

**Vermutung:** Der Hero-Bereich stellt kurz vor, was HTMLBuilder kann.  
**Im Quellcode nicht eindeutig erkennbar:** Die tatsächliche sichtbare Überschrift und Beschreibung.

---

## 3.3 HTML-Eingabebereich

Im Hauptbereich ist ein mehrzeiliges Texteingabefeld vorgesehen. Es besitzt:

- eine Mindesthöhe von 250 Pixeln
- eine vertikal veränderbare Größe
- eine monospaced Schrift
- einen transparenten Hintergrund, der dem jeweiligen Theme folgt
- abgerundete Ecken und eine sichtbare Rahmenlinie

Der HTML-Code wird vermutlich in diesem Textfeld eingegeben.

### HTML-Code eingeben

1. Das Eingabefeld im linken beziehungsweise oberen Kartenbereich auswählen.
2. HTML-Code eingeben oder einfügen.
3. Den Eingabebereich bei Bedarf am unteren Rand nach unten ziehen, um mehr Platz zu erhalten.

Der sichtbare Platzhalter oder die Überschrift dieses Bereichs ist im bereitgestellten Auszug nicht enthalten. Daher werden hier keine nicht belegten Bezeichnungen verwendet.

---

## 3.4 Aktionsbereich

Unterhalb des Eingabefelds ist ein flexibler Aktionsbereich vorgesehen. Darin können mehrere Schaltflächen nebeneinander angezeigt werden. Auf schmalen Bildschirmen können die Schaltflächen in mehrere Zeilen umbrechen.

Die HTML-Ausgabe ist nur unvollständig. Daher ist nicht eindeutig erkennbar:

- welche Aktionen die Schaltflächen ausführen,
- wie die Schaltflächen beschriftet sind,
- ob es eine Kopierfunktion, einen Download, eine Zurücksetzen-Funktion oder einen Export gibt,
- ob die Vorschau automatisch aktualisiert wird oder erst nach einem Klick.

Die CSS-Klasse `.action-btn` bestätigt lediglich das gemeinsame Erscheinungsbild der orangefarbenen Aktionsschaltflächen.

---

## 3.5 Ausgabe- und Vorschaubereich

Der Quellcode enthält Styles für zwei mögliche Ergebnisdarstellungen:

### Ausgabe

- ein Element mit der ID `output`
- eine Mindesthöhe von 250 Pixeln
- optionales monospaced Textformat

Dieser Bereich kann den erzeugten HTML-Text oder das Ergebnis der Verarbeitung anzeigen.

### Vorschau

- ein eingebetteter Rahmen mit der Klasse `.preview`
- eine Höhe von 500 Pixeln
- ein weißer Hintergrund
- abgerundete Ecken
- kein sichtbarer Rahmen

Dieser Bereich ist dazu ausgelegt, HTML in einer isolierten Vorschau anzuzeigen.

### Vorschau bedienen

1. HTML-Code in den Eingabebereich einfügen.
2. Die dafür vorgesehene, im Auszug nicht vollständig sichtbare Aktion ausführen.
3. Das Ergebnis im Ausgabebereich beziehungsweise in der Vorschau prüfen.

**Im Quellcode nicht eindeutig erkennbar:** Die genaue Aktionsbezeichnung, ob die Vorschau automatisch aktualisiert wird und ob Links oder Skripte in der Vorschau ausgeführt werden.

---

## 3.6 Fußbereich

Am Ende der Seite ist ein zentrierter Fußbereich vorgesehen. Er ist durch graue beziehungsweise gedämpfte Textfarbe gekennzeichnet und erhält zusätzlichen Abstand zum Hauptinhalt.

Der konkrete Fußzeilentext ist im bereitgestellten Auszug nicht sichtbar.

---

# 4. Der lamacHub Kundenservice-Chat

## 4.1 Platzierung und Öffnen

Unabhängig vom übrigen Seiteninhalt befindet sich unten rechts ein fester runder Schaltfläche. Sie enthält im Quellcode ein Chat-Symbol und die sichtbare Zahl **„2“**. Ob es sich dabei um eine Benachrichtigungsanzahl handelt, ist **im Quellcode nicht eindeutig erkennbar**.

Die Schaltfläche hat den zugänglichen Namen **„Kundensupport öffnen“**.

### Chat öffnen

1. Die runde Schaltfläche unten rechts auswählen.
2. Das Chat-Fenster **„lamacHub Kundenservice“** öffnet sich.
3. Im Fenster erscheint die Begrüßung:  
   **„Hallo! Wie kann ich dir weiterhelfen?“**

Das Chat-Fenster ist rechts unten positioniert und auf kleinen Bildschirmen fast vollständig für die Chat-Fläche vorgesehen.

---

## 4.2 Nachricht senden

### Bedienung

1. Das Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“** auswählen.
2. Eine Frage oder Anfrage eingeben.
3. Das Papierflugzeug-Symbol rechts neben dem Eingabefeld anklicken.
4. Die eigene Nachricht wird rechts im Chatverlauf angezeigt.
5. Während die Antwort vorbereitet wird, erscheint eine animierte Statusanzeige.
6. Die Antwort des Kundenservice wird links im Chat angezeigt.

Das Eingabefeld besitzt folgende technische Einschränkungen:

- maximal 1800 Zeichen
- das Feld darf nicht leer sein
- die automatische Vervollständigung ist deaktiviert

Während eine Anfrage verarbeitet wird, ist die Sendeschaltfläche deaktiviert. Dadurch wird verhindert, dass während einer laufenden Antwort weitere Nachrichten gesendet werden.

### Chat schließen

1. Im Chat-Fenster oben rechts auf **„×“** klicken.
2. Die Chat-Seitenleiste wird geschlossen.
3. Die runde Schaltfläche unten rechts öffnet den Chat erneut.

---

## 4.3 Unterstützte Antwortformatierungen

Der Kundenservice kann Antworten in verschiedenen Formaten darstellen. Im Quellcode sind insbesondere folgende Markdown-Formatierungen vorgesehen:

- Überschriften
- Absätze
- Listen
- Codeblöcke
- Inline-Code
- Zitate
- Tabellen
- fett, kursiv und durchgestrichen
- horizontale Trennlinien
- Links

Links werden nur für HTTP- und HTTPS-Adressen zugelassen. Andere Linkformate oder Links mit potenziell gefährlichen Protokollen werden nicht als anklickbarer Link erzeugt.

Öffnen sich Links im Chat, wird im Quellcode ein neues Browser-Tab-Fenster verwendet. Zusätzlich sind Sicherheitsattribute für den Link gesetzt, um den Ausgangsziel-Bezug zu begrenzen.

---

# 5. Typische Probleme und Fehlerbehebung

## 5.1 Der Kundenservice öffnet sich nicht

1. Prüfen, ob JavaScript im Browser aktiviert ist.
2. Die Seite vollständig neu laden.
3. Prüfen, ob die Chat-Schaltfläche unten rechts sichtbar ist.
4. Falls sie nicht sichtbar ist, das Browserfenster vergrößern oder die Seite neu laden.

Da die Einbettung des Chat-Codes an einer Stelle durch einen RTF-Textblock unterbrochen ist, kann es in einer nicht bereinigten Fassung der Datei zu HTML- oder JavaScript-Fehlern kommen. In diesem Fall muss die Datei in einem HTML-Editor geöffnet und geprüft werden.

---

## 5.2 Der Chat nimmt keine Nachricht an

1. Prüfen, ob das Eingabefeld leer ist.
2. Die Nachricht mit dem Papierflugzeug-Symbol senden.
3. Während einer laufenden Antwort warten, bis die Sendeschaltfläche wieder aktiv ist.
4. Prüfen, ob die Nachricht höchstens 1800 Zeichen enthält.

Ein leeres Eingabefeld oder eine zu lange Nachricht kann das Absenden verhindern.

---

## 5.3 Im Chat erscheint keine Antwort

Mögliche Prüfungen:

1. Internetverbindung kontrollieren.
2. Seite neu laden und den Chat erneut öffnen.
3. Warten, bis die animierte Statusanzeige verschwindet.
4. Kurze Testnachricht senden.
5. Falls die Antwort ausbleibt, den externen KI-Dienst prüfen.

Der Chat kommuniziert mit einem externen Worker-Dienst. Der genaue Fehlertext, Retry-Mechanismus und die serverseitige Fehlerbehandlung sind im gekürzten Quellcode nicht vollständig erkennbar.

---

## 5.4 Code erscheint nicht in der Ausgabe oder Vorschau

1. Prüfen, ob HTML-Code tatsächlich im Eingabefeld steht.
2. Den Code auf fehlende öffnende oder schließende Tags prüfen.
3. Unvollständige Platzhalter wie `<div>` oder `<p>` korrigieren.
4. Die im Quellcode vorgesehene Erzeugungs- beziehungsweise Aktualisierungsaktion ausführen.
5. Die Seite neu laden, falls zuvor ein JavaScript-Fehler aufgetreten ist.

Ob fehlerhafter HTML-Code eine sichtbare Fehlermeldung erzeugt, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 5.5 Die Vorschau bleibt leer

1. Prüfen, ob im Eingabefeld Inhalt vorhanden ist.
2. Prüfen, ob die Generierungsaktion ausgeführt wurde.
3. HTML mit einem vollständigen Grundgerüst testen, beispielsweise mit einem vollständigen Dokument:

```html
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Test</title>
</head>
<body>
  <h1>Test</h
