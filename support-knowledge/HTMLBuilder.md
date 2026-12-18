<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder

- **Website-Name:** HTML Builder
- **Vermuteter Zweck:** Webbasierter HTML-Builder, in dem Besucher HTML-Code eingeben, das Ergebnis anzeigen und in einer Vorschau prüfen können können. Die eigentliche Builder-Oberfläche ist im bereitgestellten Quellcodeauszug nur unvollständig beziehungsweise teilweise als RTF-Fragment erkennbar.
- **Quellcode-Pfad:** `HTMLBuilder/index.html`
- **Datum der Erstellung:** 2025

> **Hinweis zur Quellcodebasis:** Der bereitgestellte Auszug ist gekürzt. Die HTMLBuilder-Oberfläche einschließlich Eingabefeld, Ausgabebereich, Vorschau und zugehöriger Bedienlogik ist daher nur teilweise beziehungsweise anhand von CSS-Klassen und Element-IDs erkennbar. Der integrierte „lamacHub Kundenservice“ ist deutlich vollständiger dokumentiert.

## 1. Überblick

HTMLBuilder ist eine einzelne, statisch angelegte Webanwendung. Der Quellcode zeigt ein responsive Layout mit:

- einer Kopfzeile,
- einem zentralen Begrüßungsbereich,
- einem zweispaltigen Arbeitsbereich,
- einem Eingabebereich für HTML,
- einem Ausgabebereich,
- einer HTML-Vorschau,
- einem unteren Fußbereich,
- sowie einem fest positionierten KI-Support-Chat.

Für den Builder selbst sind im Code/stylesheet folgende Gestaltungselemente erkennbar:

- `.hero` für den zentralen Startbereich,
- `.grid` für das zweispaltige Layout,
- `.card` für die einzelnen Arbeitskarten,
- `textarea` als Eingabefeld,
- `#output` als Ausgabebereich,
- `.preview` als eingebetteter Vorschaucontainer,
- `.actions` für Aktionsschaltflächen,
- `.theme-btn` und `.action-btn` für Schaltflächen.

Ob und mit welchen sichtbaren Beschriftungen diese Elemente tatsächlich gerendert werden, ist im gekürzten Auszug **nicht eindeutig erkennbar**. Insbesondere ist der HTML-Text vor dem Support-Chat als RTF-Datenfragment eingebettet. Deshalb werden Builder-Bedienschritte im Folgenden nur dort als bestätigt beschrieben, wo sie sich direkt aus dem Quellcode ergeben.

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die Nutzung werden ein aktueller Browser und eine Internetverbindung benötigt.

Eine Internetverbindung ist vor allem erforderlich, wenn:

- die Website über eine URL geladen wird,
- die Schrift „Inter“ von Google Fonts nachgeladen werden soll,
- der integrierte KI-Support verwendet wird.

Der Builder selbst ist im Quellcode als statische HTML-/CSS-/JavaScript-Anwendung angelegt. Ob zusätzlich ein Build-Prozess, ein Server oder spezielle Browserfunktionen benötigt werden, ist **im Quellcode nicht eindeutig erkennbar**.

### 2.2 Keine Anmeldung erforderlich

Im sichtbaren Quellcode ist weder ein Anmeldeformular noch eine Konto- oder Benutzerverwaltung vorhanden. Daher appears HTMLBuilder an sich ohne Anmeldung nutzbar zu sein.

Ob bei der Nutzung des Support-Chats Daten an einen externen Dienst übertragen werden, ist im gekürzten Auschnitt nicht vollständig sichtbar. Die Anwendung ist für den Support eindeutig auf einen externen Worker-Dienst ausgelegt. Dabei kann ein möglicher Konfigurations- oder Geheimniswert aus Sicherheitsgründen hier nicht wiedergegeben werden.

## 3. Sichtbare Bereiche

### 3.1 Kopfzeile

Die Stylesheet-Regeln für `.navbar` sehen eine zentriert ausgerichtete Kopfzeile vor. Sie verwendet die gesamte verfügbare Breite bis zu einem definierten Maximum und ordnet Branding und mögliche Aktionen mit Abstand an.

Für das Branding ist ein Bild mit einer Breite und Höhe von 44 Pixeln vorgesehen. Der sichtbare Text des Brandings sowie eine konkrete Navigation sind im gekürzten Quellcode nicht eindeutig erkennbar.

### 3.2 Begrüßungsbereich

Im Hero-Bereich ist eine große Hauptüberschrift vorgesehen. Die Überschrift verwendet die Akzentfarbe und ist auf großen Bildschirmen deutlich größer als auf Mobilgeräten.

Ein erklärender Text ist ebenfalls vorgesehen. Der genaue sichtbare Wortlaut ist im vorliegenden Auszug nicht eindeutig feststellbar.

### 3.3 Builder-Arbeitsbereich

Die Stylesheet-Regeln für `.grid` zeigen zwei gleich breite Spalten. Bei einer Bildschirmbreite von höchstens 1000 Pixeln werden die Spalten automatisch untereinander angeordnet.

#### Eingabebereich

Für den HTML-Code ist ein mehrzeiliges Textfeld vorgesehen:

- Es ist mindestens 250 Pixel hoch.
- Seine Höhe kann durch Ziehen des unteren Randes verändert werden.
- Es verwendet eine Monospace-Schrift.
- Der Text übernimmt die aktuelle helle oder dunkle Theme-Farbe.

Der tatsächliche Platzhalter oder die Überschrift dieses Bereichs ist im gekürzten Quellcode nicht eindeutig erkennbar.

#### Ausgabebereich

Ein Element mit der ID `output` ist vorgesehen. Es besitzt ebenfalls eine Mindesthöhe von 250 Pixeln.

Ob der Ausgabebereich:

- den erzeugten HTML-Code,
- eine Fehlermeldung,
- oder ein anderes Ergebnis

anzeigt, ist im gekürzten Auszug nicht eindeutig erkennbar.

#### Vorschau

Ein Element mit der Klasse `.preview` ist vorgesehen. Es besitzt:

- eine Breite von 100 %,
- eine Höhe von 500 Pixeln,
- einen weißen Hintergrund,
- abgerundete Ecken,
- keine sichtbare Rahmenlinie.

Der Quellcode legt außerdem nahe, dass es sich um einen eingebetteten Browser-Container handelt, in dem HTML gerendert wird. Die konkrete Einbettungsart ist im sichtbaren Ausschnitt jedoch nicht vollständig erkennbar.

#### Aktionsbereich

Ein Bereich mit der Klasse `.actions` ist vorgesehen. Darin können mehrere Schaltflächen mit Abstand und flexibler Zeilenumbruchdarstellung liegen.

Die konkreten Aktionen, ihre Beschriftungen und ihre JavaScript-Funktionen sind im gekürzten Quellcode nicht eindeutig erkennbar.

### 3.4 Dark Theme

Für `[data-theme="dark"]` sind eigene Farben definiert:

- dunkler Seitenhintergrund,
- dunkle Karten,
- helle Texte,
- angepasste Rahmenlinien,
- dunklere Schatten.

Eine Schaltfläche mit der Klasse `.theme-btn` ist vorgesehen. Ob und wie sie den Dark Mode aktiviert, ist im gekürzten Quellcode nicht eindeutig erkennbar. Die bloße Existenz der CSS-Regeln bestätigt das Design, nicht aber die vollständige Bedienfunktion.

### 3.5 Fußbereich

Ein `footer` ist vorgesehen. Er wird zentriert dargestellt und enthält einen Hinweistext in der gedämpften Textfarbe.

Der konkrete Wortlaut des Fußbereichs ist nicht eindeutig erkennbar.

## 4. HTMLBuilder bedienen

Die folgenden Schritte beschreiben die im Quellcode angelegte Oberfläche. Wo die ausführbare Logik oder die sichtbare Beschriftung fehlt, wird das ausdrücklich vermerkt.

### 4.1 HTML-Code eingeben

1. HTMLBuilder im Browser öffnen.
2. Das vorgesehene Eingabefeld im Builder-Bereich auswählen.
3. HTML-Code eingeben.
4. Das Eingabefeld bei Bedarf am unteren Rand vergrößern, um mehr Code gleichzeitig zu sehen.

Die sichtbare Beschriftung des Eingabefeldes ist im gekürzten Quellcode nicht eindeutig erkennbar.

### 4.2 Builder-Aktion ausführen

1. Den HTML-Code in das Eingabefeld eingeben.
2. In der Aktionsleiste die für die gewünschte Funktion sichtbare Schaltfläche auswählen.
3. Das Ergebnis im Ausgabebereich prüfen.
4. Die HTML-Darstellung in der Vorschau kontrollieren.

Die Namen der Aktionsschaltflächen und die genaue Zuordnung zu den Funktionen sind **im Quellcode nicht eindeutig erkennbar**. Eine konkrete Schaltfläche wie „Generieren“, „Ausführen“ oder „Kopieren“ darf deshalb nicht als bestätigt vorausgesetzt werden.

### 4.3 Vorschau verwenden

1. Nach der Verarbeitung den Bereich mit der Vorschau betrachten.
2. Darin prüfen, wie der eingegebene HTML-Code dargestellt wird.
3. Bei Abweichungen zurück zum Eingabefeld wechseln und den Code korrigieren.
4. Die Verarbeitung beziehungsweise Aktualisierung erneut auslösen.

### 4.4 Theme wechseln

Im Stylesheet ist eine Schaltfläche mit der Klasse `.theme-btn` vorgesehen. Für den Wechsel zwischen hellem und dunklem Design müsste diese sichtbare Schaltfläche betätigt werden.

Ob der Quellcode die Theme-Einstellung dauerhaft speichert, ist im gekürzten Auszug nicht eindeutig erkennbar.

## 5. Integrierter lamacHub Kundenservice

### 5.1 Zweck

Im unteren rechten Bildschirmbereich befindet sich eine feste Schaltfläche mit einem sichtbaren Unterstützungs-Symbol. Sie öffnet ein Chat-Fenster mit der Überschrift:

**„lamacHub Kundenservice“**

Darunter steht die Kennzeichnung:

**„KI-gestützter Support“**

### 5.2 Chat öffnen

1. Die feste Support-Schaltfläche unten rechts anklicken.
2. Das Chat-Fenster „lamacHub Kundenservice“ wird eingeblendet.
3. Die Begrüßung „Hallo! Wie kann ich dir weiterhelfen?“ wird angezeigt.

### 5.3 Nachricht senden

1. Das Eingabefeld mit dem Platzhalter „Nachricht schreiben …“ auswählen.
2. Die Frage oder Problembeschreibung eingeben.
3. Die Senden-Schaltfläche rechts neben dem Eingabefeld anklicken.
4. Die Nachricht wird als grüne Benutzernachricht im Chat angezeigt.
5. Während die Antwort vorbereitet wird, kann eine animierte Tipp-Anzeige erscheinen.
6. Die Antwort wird als Bot-Nachricht dargestellt.

Das Eingabefeld ist auf 1.800 Zeichen begrenzt und muss ausgefüllt werden. Es ist außerdem so konfiguriert, dass der Browser keine gespeicherten Werte vorschlägt.

### 5.4 Chat schließen

1. Die Schaltfläche „×“ im rechten oberen Bereich des Chat-Fensters anklicken.
2. Das Chat-Fenster wird ausgeblendet.
3. Die Support-Schaltfläche unten rechts bleibt erreichbar.

### 5.5 Unterstützte Darstellung in Antworten

Der Support-Chat kann Antworten in verschiedenen Formaten darstellen:

- Absätze,
- Überschriften,
- Aufzählungs- und nummerierte Listen,
- Blockzitate,
- fett, kursiv und durchgestrichen formulierte Textstellen,
- Inline-Code,
- Codeblöcke,
- Tabellen,
- Links,
- horizontale Linien.

Links werden nur in den Formaten `http://` und `https://` zugelassen. Sie öffnen sich in einem neuen Tab. Vom Backend geliefertes HTML wird vor der Darstellung escaped, sodass es nicht ungeprüft als beliebige HTML-Struktur eingefügt wird.

### 5.6 Chatverlauf

Im JavaScript ist ein lokaler Verlauf namens `history` vorgesehen. Ob und wie dieser Verlauf an den Support-Dienst übertragen und für Folgefragen verwendet wird, ist im gekürzten Auszug nicht vollständig erkennbar.

## 6. Typische Probleme und Fehlerbehebung

### 6.1 Der Builder wird nur unvollständig oder fehlerhaft dargestellt

**Mögliche Ursache:** Der sichtbare HTMLBuilder-Teil ist im Quellcode als RTF-Fragment eingebettet. RTF ist ein Dokumentformat und kein gültiger Ersatz für HTML.

**Abhilfe:**

1. Prüfen, ob die Datei `HTMLBuilder/index.html` tatsächlich HTML-Markup enthält.
2. RTF-Code aus der HTML-Datei entfernen oder durch das ursprüngliche HTML ersetzen.
3. Sicherstellen, dass `<head>` und `<body>` gültig verschachtelt sind.
4. Die Seite neu laden.
5. Falls nötig, den Browsercache leeren.

Der vollständige Builder-Code liegt im bereitgestellten Ausschnitt nicht vor; eine weitergehende Reparatur kann deshalb nicht Quellcode-genau beschrieben werden.

### 6.2 Die Vorschau bleibt leer

**Mögliche Ursachen:**

- Der HTML-Code wurde noch nicht verarbeitet.
- Der Code enthält einen nicht geschlossenen Tag.
