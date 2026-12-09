<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder – Support-Dokumentation

**Website:** HTMLBuilder  
**Vermuteter Zweck:** Eine browserbasierte Anwendung, mit der HTML-Code eingegeben, bearbeitet, in der Ausgabe angezeigt und in einer Vorschau dargestellt werden kann. Zusätzlich ist ein KI-gestützter Kundenservice eingebunden.  
**Quellcode-Pfad:** `HTMLBuilder/index.html`  
**Datum der Erstellung:** 14. März 2025

> **Hinweis zur Quellcodeanalyse:** Der bereitgestellte Auszug ist unvollständig und enthält außerdem ein auffälliges RTF-Fragment direkt im HTML-Dokument. Aus diesem Grund sind nicht alle Bereiche der Anwendung, die genauen Schaltflächenbezeichnungen und die vollständigen JavaScript-Abläufe sicher feststellbar. Aussagen dazu sind in dieser Dokumentation entsprechend gekennzeichnet.

## 1. Überblick

HTMLBuilder ist eine statische Webanwendung. Der Quellcode zeigt eine moderne Oberfläche mit:

- einer Kopfzeile mit Branding,
- einem hellen oder dunklen Farbschema,
- einem einleitenden Bereich („Hero“),
- einem zweispaltigen Arbeitsbereich,
- einem Eingabefeld für Code,
- einem Ausgabebereich,
- einer HTML-Vorschau,
- einem Fußbereich,
- sowie einem KI-gestützten Kundenservice-Chat.

Die Anwendung ist responsiv gestaltet. Auf breiten Bildschirmen werden die beiden Arbeitsbereiche nebeneinander angezeigt. Auf Geräten mit einer Fensterbreite von maximal 1000 Pixeln werden sie untereinander angeordnet.

Im Quellcode sind keine Anmeldefunktion, keine Benutzerkonten und keine kostenpflichtigen Bereiche erkennbar.

---

# 2. Voraussetzungen

## 2.1 Technische Voraussetzungen

Für die Nutzung werden ein moderner Webbrowser und eine Internetverbindung benötigt.

Empfohlen sind Browser mit Unterstützung für:

- CSS Grid,
- `iframe`,
- JavaScript,
- CSS-Variablen,
- `data-theme`,
- moderne Browser-Funktionen wie `URL`,
- mobile Viewport-Einheiten wie `dvh`.

Die verwendete Schriftart „Inter“ wird über Google Fonts geladen. Für die Hauptfunktionen ist dies normalerweise nicht zwingend erforderlich. Ohne Internetverbindung kann diese externe Schriftart jedoch nicht geladen werden.

## 2.2 Voraussetzungen für den Kundenservice

Der Kundenservice-Chat kommuniziert mit einem externen KI-Dienst. Für eine Antwort wird daher eine erreichbare Internetverbindung benötigt.

Ob der Dienst ohne Anmeldung, nur in bestimmten Regionen oder unter bestimmten Voraussetzungen verfügbar ist, ist im Quellcode nicht eindeutig erkennbar.

## 2.3 Lokale Nutzung

Die Datei `HTMLBuilder/index.html` enthält die Oberfläche und den gesamten Chat-Client in einer HTML-Datei. Ob weitere Dateien, Serverkonfigurationen oder Build-Schritte erforderlich sind, ist im bereitgestellten Auszug nicht eindeutig erkennbar.

Die Website kann grundsätzlich als HTML-Datei geöffnet werden. Für eine realistische Produktions- und Fehleranalyse ist es jedoch sinnvoller, sie über einen lokalen Webserver bereitzustellen.

---

# 3. Sichtbare Bereiche der Website

## 3.1 Kopfzeile

Die Kopfzeile ist im Stylesheet als `.navbar` definiert. Sie enthält:

- links ein Branding mit einem Bild und einem Text,
- rechts mindestens eine Schaltfläche.

Der Quellcode sieht für die Navigation eine Schaltfläche mit der Klasse `.theme-btn` vor. Das tatsächliche src-Verzeichnis bzw. der tatsächliche sichtbare Text dieser Schaltfläche ist im gekürzten Auszug nicht enthalten.

**Bestätigt:** Eine Kopfzeile mit Branding und Schaltflächenbereich ist vorgesehen.  
**Im Quellcode nicht eindeutig erkennbar:** Der genaue Name des Branding-Textes und die Beschriftung der Dunkelmodus-Schaltfläche.

## 3.2 Einleitender Bereich

Der Bereich `.hero` ist für eine zentrale Überschrift und einen erklärenden Text vorgesehen. Vorgesehen sind:

- eine große Hauptüberschrift,
- ein darunterliegender beschreibender Text.

Die konkreten Inhalte sind im gekürzten Quellcode-Auszug nicht sichtbar.

## 3.3 Arbeitsbereich

Der Arbeitsbereich verwendet das CSS-Raster `.grid`. Er besteht aus zwei gleich breiten Karten:

1. einer Eingabekarte,
2. einer Ausgabe- und Vorsichtskarte.

Auf Displays mit mehr als 1000 Pixeln Breite stehen die Karten nebeneinander. Darunter werden sie gestapelt.

### Eingabekarte

Für die Eingabe ist ein mehrzeiliges Textfeld vorgesehen:

- Es besitzt eine Mindesthöhe von 250 Pixeln.
- Die Höhe kann per Maus oder Touch-Geste verändert werden.
- Es wird in einer Monospace-Schrift dargestellt.
- Der Hintergrund folgt dem gewählten Farbschema.

Die konkrete Beschriftung des Eingabefeldes und die Funktionen der Schaltflächen unterhalb des Feldes sind im Auszug nicht enthalten.

### Ausgabekarte

Für die Ausgabe sind zwei Darstellungsformen vorgesehen:

- ein Textbereich mit der ID `output`,
- eine eingebettete Vorschau mit der Klasse `.preview`.

Der Textbereich besitzt ebenfalls eine Mindesthöhe von 250 Pixeln. Die Vorschau ist 500 Pixel hoch und wird in einem rahmenlosen `iframe` dargestellt.

**Bestätigt:** Es ist sowohl eine textbasierte Ausgabe als auch eine grafische HTML-Vorschau vorgesehen.  
**Im Quellcode nicht eindeutig erkennbar:** Welche Aktion den HTML-Code tatsächlich erzeugt, kopiert, formatiert oder in die Vorschau lädt.

## 3.4 Aktionsbereich

Unterhalb des Eingabefelds ist ein Bereich `.actions` vorgesehen. Er kann mehrere Schaltflächen mit der Klasse `.action-btn` aufnehmen. Die Schaltflächen werden bei ausreichender Breite nebeneinander und andernfalls umgebrochen dargestellt.

Die sichtbaren Beschriftungen der Aktionsschaltflächen sind im gekürzten Quellcode nicht enthalten. Daher können hier keine konkreten Namen wie „Generieren“, „Kopieren“ oder „Formatieren“ behauptet werden.

## 3.5 Vorschau

Die Klasse `.preview` zeigt einen eingebetteten Browserbereich mit weißem Hintergrund. Damit soll offenbar das eingegebene HTML als gerenderte Webseite sichtbar werden.

Ob die Vorschau automatisch aktualisiert wird oder erst nach einer bestimmten Aktion, ist im Quellcode nicht eindeutig erkennbar.

## 3.6 Fußbereich

Ein `footer` ist vorgesehen. Er wird zentriert dargestellt und enthält einen Hinweistext in der Farbe für sekundäre Informationen.

Der genaue sichtbare Text ist im bereitgestellten Auszug nicht enthalten.

---

# 4. Farbschema und Darstellung

## 4.1 Helles Farbschema

Im Ausgangszustand verwendet HTMLBuilder ein helles Design:

- heller Seitenhintergrund,
- weiße oder leicht transparente Karten,
- dunkle Haupttexte,
- graue Sekundärtexte,
- orange Akzentfarbe,
- weich abgesetzte Schatten.

## 4.2 Dunkles Farbschema

Der Quellcode enthält eine Definition für `[data-theme="dark"]`. Bei aktivem dunklem Schema werden:

- der Hintergrund dunkelblau,
- die Karten dunkel,
- der Haupttext weiß,
- der Sekundärtext hellgrau,
- Rahmen und Schatten entsprechend angepasst.

Ein Wechsel wird nur dann ausgelöst, wenn die zugehörige JavaScript-Funktion den Attributwert `data-theme` am Dokument setzt. Die Implementierung dieser Funktion ist im gekürzten Auszug nicht enthalten.

### Schritt-für-Schritt-Anleitung

1. Öffnen Sie die Website.
2. Suchen Sie in der rechten Seite der Kopfzeile die themenbezogene Schaltfläche.
3. Betätigen Sie die Schaltfläche.
4. Prüfen Sie, ob Hintergrund, Text, Karten und Eingabefeld auf das dunkle Farbschema wechseln.

**Hinweis:** Der genaue sichtbare Name und das Umschaltverhalten der Schaltfläche sind im Quellcode nicht eindeutig erkennbar.

---

# 5. Vermuteter Arbeitsablauf für HTML-Code

Der HTML-Aufbau legt einen folgenden Arbeitsablauf nahe:

1. HTML- oder CSS-Code in das Eingabefeld schreiben.
2. Eine der Aktionsschaltflächen unterhalb des Eingabefelds betätigen.
3. Das Ergebnis im Ausgabebereich prüfen.
4. Die gerenderte Darstellung in der Vorschau kontrollieren.
5. Bei Bedarf den Quellcode anpassen und die Aktion erneut ausführen.

Dieser Ablauf ist eine **begründete Vermutung** aus dem Aufbau der Oberfläche. Der konkrete JavaScript-Code, der Eingabe, Ausgabe und Vorschau miteinander verbindet, wurde im bereitgestellten Auszug nicht vollständig gezeigt.

---

# 6. Eingaben und Ausgaben

## 6.1 Eingabe

Das zentrale Eingabefeld ist ein frei skalierbares Textfeld. Es ist nicht als Formular mit sichtbarem Absenden gekennzeichnet; die eigentliche Verarbeitung dürfte daher über eine oder mehrere Schaltflächen im Bereich `.actions` ausgelöst werden.

Mögliche Eingaben:

- HTML,
- CSS,
- JavaScript,
- Text,
- Kombinationen aus diesen Inhalten.

Die genauen akzeptierten Formate und möglichen Validierungen sind im Quellcode nicht eindeutig erkennbar.

## 6.2 Textausgabe

Der Bereich mit der ID `output` ist ein Textfeld und kann grundsätzlich:

- HTML-Code,
- generierten Code,
- Fehlermeldungen,
- oder andere Rückgabewerte

anzeigen.

Welche Inhalte tatsächlich erzeugt werden, ist im gekürzten Auszug nicht erkennbar.

## 6.3 Vorschau

Die Vorschau ist als `iframe` umgesetzt. Sie soll das Ergebnis optisch darstellen.

### Mögliche Einschränkungen

Je nach Inhalt und Browser-Sicherheitsregeln kann die Vorschau folgende Elemente nicht darstellen:

- externe Ressourcen,
- Skripte mit restriktiven Browserregeln,
- Inhalte, die in einem `iframe` blockiert werden,
- nicht erreichbare externe Ressourcen.

Diese Einschränkungen sind allgemeine Eigenschaften eingebetteter Browseransichten. Ob HTMLBuilder zusätzliche Sicherheitsregeln anwendet, ist im Quellcode nicht eindeutig erkennbar.

---

# 7. KI-gestützter Kundenservice

## 7.1 Bestätigte Funktionen

HTMLBuilder enthält einen fest positionierten Kundenservice-Chat mit der Bezeichnung:

- **„lamacHub Kundenservice“**
- **„KI-gestützter Support“**

Der Chat besitzt:

- eine öffnende Schaltfläche mit einem Support-Symbol,
- ein Schließen-Symbol im Fensterkopf,
- ein Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“**,
- eine Sendeschaltfläche mit Pfeilsymbol,
- ein Nachrichtenverlauf,
- eine anfängliche Begrüßung: **„Hallo! Wie kann ich dir weiterhelfen?“**,
- eine animierte Statusanzeige während eine Antwort geladen wird.

Das Eingabefeld erlaubt maximal 1800 Zeichen. Eine Eingabe ist erforderlich. Die automatische Vervollständigung ist deaktiviert.

## 7.2 Chat öffnen

1. Öffnen Sie die Website.
2. Locate in der rechten unteren Ecke die runde grüne Support-Schaltfläche.
3. Betätigen Sie die Schaltfläche.
4. Der Chat wird mit einer kurzen Einblendung geöffnet.
5. Die Begrüßung erscheint im Nachrichtenbereich.

## 7.3 Nachricht senden

1. Öffnen Sie den Kundenservice.
2. Tippen Sie Ihre Frage in das Eingabefeld.
3. Betätigen Sie die Pfeil-Schaltfläche oder drücken Sie die Eingabetaste.
4. Ihre Nachricht erscheint rechts im Chatverlauf.
5. Während der Bearbeitung erscheint eine animierte Statusanzeige.
6. Die Antwort wird anschließend im Chat dargestellt.

## 7.4 Chat schließen

1. Betätigen Sie das „×“ im rechten oberen Bereich des Chatfensters.
2. Der Chat wird ausgeblendet.
3. Die runde Support-Schaltfläche bleibt sichtbar und kann den Chat erneut öffnen.

## 7.5 Unterstützte Antwortformatierungen

Der Chat-Renderer kann verschiedene Markdown-ähnliche Formatierungen verarbeiten:

- Überschriften,
- Absätze,
- Listen,
- fett und kursiv,
- durchgestrichener Text,
- Inline-Code,
- Codeblöcke,
- Zitate,
- Tabellen,
- horizontale Linien,
- HTTP- und HTTPS-Links.

Antwort-HTML wird vor der Darstellung maskiert. Links werden nur mit HTTP- oder HTTPS-Protokoll erzeugt und öffnen sich in einem neuen Tab. Dabei werden die Attribute `noopener` und `noreferrer` gesetzt.

## 7.6 Verhalten während einer laufenden Anfrage

Der Quellcode enthält eine Zustandsvariable für einen laufenden Vorgang. Während die Anfrage verarbeitet wird:

- wird die Senden-Schaltfläche deaktiviert,
- erscheint eine dreipunkteige Statusanzeige,
- verhindert die Anwendung offenbar weitere parallele Anfragen.

Die genaue Fehlerbehandlung bei Netzwerk- oder Serverproblemen ist im gekürzten Quellcode nicht vollständig erk
