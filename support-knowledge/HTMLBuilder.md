<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder – Support-Dokumentation

**Website-Name:** HTML Builder  
**Vermuteter Zweck:** Webbasierte Oberfläche zum Erstellen, Bearbeiten und Anzeigen von HTML-Code  
**Quellcode-Pfad:** `HTMLBuilder/index.html`  
**Datum der Erstellung:** 18. März 2025  

> **Hinweis zur Quellcodeanalyse:** Der bereitgestellte Auszug ist unvollständig und enthält im Anschluss an den `head`-Bereich fremde RTF-/Rich-Text-Markierungen. Dadurch sind nicht alle vorgesehenen Bedienelemente und JavaScript-Funktionen des HTML Builders eindeutig lesbar. Die Dokumentation beschreibt daher nur Funktionen, die im Quellcode tatsächlich erkennbar sind, und kennzeichnet Vermutungen entsprechend.

## 1. Überblick

HTMLBuilder ist eine statisch gestaltete Weboberfläche mit hellen und dunklen Farbschema. Der Quellcode deutet darauf hin, dass die Website aus folgenden Bereichen besteht:

- Kopfbereich mit Branding
- hellen oder dunklen Farbschema
- Eingabebereich für HTML- beziehungsweise Quellcode
- Ausgabebereich
- Vorschau in einem eingebetteten Fenster
- zuschätzbarer KI-gestützter Kundenservice

Die genaue Zuordnung sämtlicher Schaltflächen zu ihren Funktionen ist im vorliegenden Auszug nicht vollständig erkennbar.

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

- Ein aktueller Browser mit JavaScript-Unterstützung
- Internetverbindung für die Einbindung der externen Schriftart „Inter“ über Google Fonts
- Internetverbindung für die Kommunikation des Kundenservice-Chats mit dem hinterlegten KI-Dienst
- Die Website sollte direkt aus `HTMLBuilder/index.html` oder über einen Webserver bereitgestellt werden

### 2.2 Im Quellcode nicht eindeutig erkennbar

Folgende Punkte sind aus dem bereitgestellten Quellcode nicht eindeutig ableitbar:

- eine vollständige Liste der benötigten Browser
- eine serverseitige Installation
- Login-, Konto- oder Rollenanforderungen
- Unterstützung für automatisches Speichern
- Unterstützung für Zusammenarbeit mehrerer Personen
- Datei-Upload oder Datei-Import
- eine mobile native App

## 3. Sichtbare Bereiche

### 3.1 Kopfbereich

Im Kopfbereich ist ein Markenbereich mit einem Bild und einer Textbezeichnung vorgesehen. Die Darstellung verwendet die Schriftart „Inter“ und fett hervorgehobene Typografie.

Der genaute sichtbare Text des Markenbereichs ist im gekürzten Auszug nicht vollständig lesbar.

### 3.2 Farbschema

Die Website unterstützt ein helles und ein dunkles Erscheinungsbild. Im Quellcode ist dafür ein Attribut mit der Bezeichnung `data-theme="dark"` definiert.

**Bestätigt:**

- Für das dunkle Farbschema existieren eigene Farb-, Rahmen- und Schattenwerte.
- Der Wechsel wird durch einen Übergang von 0,25 Sekunden visuell animiert.

**Im Quellcode nicht eindeutig erkennbar:**

- die genaue sichtbare Bezeichnung der Umschalt-Schaltfläche
- ob der Wechsel dauerhaft gespeichert wird
- ob die Voreinstellung automatisch an das Betriebssystem angepasst wird

### 3.3 Hauptheader

Ein großer Begrüßungstitel und ein erklärender Untertitel sind vorgesehen. Der Titel wird in der Akzentfarbe dargestellt.

Die konkreten Texte des Heros sind im gekürzten Quellcode nicht vollständig sichtbar.

### 3.4 HTML-Eingabebereich

Der Quellcode enthält ein mehrzeiliges Textfeld mit folgenden Eigenschaften:

- Breite: 100 %
- Mindesthöhe: 250 Pixel
- vertikale Größenänderung durch den Besucher
- Monospace-Schrift
- Anpassung an das jeweilige helle oder dunkle Farbschema

Das Textfeld ist für die Eingabe von HTML- beziehungsweise Quellcode vorgesehen.

**Im Quellcode nicht eindeutig erkennbar:**

- die sichtbare Überschrift des Eingabebereichs
- der Platzhaltertext
- ob der Inhalt lokal im Browser zwischengespeichert wird
- ob Syntaxhervorhebung vorhanden ist
- ob ein Zurücksetzen, Importieren oder Öffnen möglich ist

### 3.5 Aktionsbereich

Unterhalb des Eingabefelds ist ein Bereich mit Schaltflächen vorgesehen. Die Gestaltung sieht mehrere waagerecht angeordnete Schaltflächen mit orangefarbener Hintergrundfarbe vor.

Der Quellcode enthält außerdem CSS-Klassen mit Bezeichnungen wie `action-btn`. Die konkreten sichtbaren Beschriftungen sowie die JavaScript-Zuordnung der einzelnen Aktionen sind im gekürzten Auszug nicht vollständig erkennbar.

Daher lassen sich aus diesem Dokument keine konkreten Klickschritte wie „Generieren“, „Kopieren“ oder „Herunterladen“ bestätigen.

### 3.6 Ausgabebereich

Ein Ausgabebereich mit der HTML-ID `output` ist vorgesehen. Auch hier beträgt die Mindesthöhe 250 Pixel.

**Bestätigt:**

- Der Bereich ist für eine Ausgabe des Bearbeitungsergebnisses vorgesehen.
- Er verwendet dieselbe Karten- und Farblogik wie der übrige Arbeitsbereich.

**Im Quellcode nicht eindeutig erkennbar:**

- ob der Bereich Quellcode, gerenderten HTML-Code oder ein bearbeitbares Ergebnis anzeigt
- ob das Ergebnis automatisch aktualisiert wird
- ob eine Kopier- oder Downloadfunktion vorhanden ist

### 3.7 Vorschau

Der Quellcode enthält einen eingebetteten Rahmen mit der HTML-ID `preview`. Dieser dient erkennbar zur Anzeige einer HTML-Vorschau.

Eigenschaften:

- Breite: 100 %
- Höhe: 500 Pixel
- weißer Hintergrund
- abgerundete Ecken
- keine sichtbaren Rahmenlinien

**Im Quellcode nicht eindeutig erkennbar:**

- die sichtbare Überschrift des Vorschauabschnitts
- ob die Vorschau automatisch oder erst nach einer Aktion aktualisiert wird
- ob die Vorschau über eine Sandbox, ein `srcdoc`-Attribut oder eine andere Technik geladen wird
- ob externe Ressourcen innerhalb der Vorschau blockiert werden

### 3.8 Kundenservice-Chat

In der rechten unteren Ecke befindet sich eine schwebende, runde Eröffnungsschaltfläche. Sie besitzt die Beschriftung „Kundensupport öffnen“ und öffnet ein Chat-Fenster.

#### Chat-Fenster

Das Fenster trägt die sichtbare Überschrift:

- **„lamacHub Kundenservice“**
- **„KI-gestützter Support“**

Oben rechts befindet sich eine Schaltfläche mit der Bezeichnung „Chat schließen“.

Im Nachrichtenbereich wird zu Beginn die Nachricht angezeigt:

> „Hallo! Wie kann ich dir weiterhelfen?“

Darunter befindet sich ein Eingabefeld mit dem Platzhalter:

> „Nachricht schreiben …“

Das Eingabefeld:

- ist erforderlich
- erlaubt maximal 1.800 Zeichen
- deaktiviert die Browser-Autovervollständigung
- besitzt die Barrierefreiheitsbezeichnung „Deine Nachricht“

Rechts neben dem Eingabefeld befindet sich eine runde Schaltfläche mit der Bezeichnung „Nachricht senden“.

### 3.9 Mobile Darstellung

Bis zu einer Fensterbreite von 1.000 Pixeln werden die Hauptbereiche in einer einzigen Spalte dargestellt. Der Titel wird verkleinert.

Bis zu 480 Pixeln:

- befindet sich die Eröffnungsschaltfläche näher an den Bildschirmrändern.
- nimmt das Chat-Fenster fast die gesamte verfügbare Breite ein.
- wird die Höhe an den verfügbaren Viewport angepasst.

## 4. HTMLBuilder bedienen

> **Wichtiger Vorbehalt:** Der bereitgestellte Quellcode ist gekürzt und enthält zusätzlich fremde Rich-Text-Markierungen. Die eigentlichen Beschriftungen der Builder-Schaltflächen und die zugehörige Logik sind deshalb nicht vollständig nachvollziehbar. Die folgenden Schritte beschreiben den erkennbaren Zielaufbau, nicht unbestätigte Aktionen.

### 4.1 HTML-Code eingeben

1. Öffnen Sie die Website.
2. Wechseln Sie bei Bedarf über die im Kopfbereich vorgesehene Farbschema-Schaltfläche in das gewünschte Erscheinungsbild.
3. Klicken Sie in das mehrzeilige Eingabefeld im linken Kartenbereich.
4. Geben Sie Ihren HTML-Code ein.
5. Nutzen Sie den unteren rechten Rand des Textfelds, um dessen Höhe bei Bedarf zu vergrößern.

### 4.2 Eingabe verarbeiten

1. Suchen Sie im Aktionsbereich unterhalb des Eingabefelds nach der zum gewünschten Zweck passenden Schaltfläche.
2. Klicken Sie diese an.
3. Prüfen Sie das Ergebnis im Ausgabebereich mit der ID `output`.
4. Prüfen Sie die Darstellung zusätzlich im Bereich mit der ID `preview`.

Die genaue Bezeichnung und Funktion der auslösenden Schaltfläche ist im gekürzten Quellcode nicht eindeutig erkennbar.

### 4.3 Vorschau prüfen

1. Vergleichen Sie die Quellcode-Eingabe mit der Vorschau.
2. Kontrollieren Sie, ob Formatierung, Bilder, Links und weitere HTML-Elemente wie erwartet dargestellt werden.
3. Beachten Sie, dass die Vorschau 500 Pixel hoch ist. Für kleinere Fenster passt sich die Breite an, während die Höhe im Quellcode festgelegt ist.

### 4.4 Ergebnis weiterverwenden

Ein Kopieren, Speichern oder Herunterladen des Ergebnisses ist im vorliegenden Auszug nicht eindeutig erkennbar. Falls eine entsprechende Schaltfläche in der vollständigen Anwendung vorhanden ist, kann sie über die Ausgabe verwendet werden; dies lässt sich aus dem vorliegenden Code jedoch nicht bestätigen.

### 4.5 Kundenservice verwenden

1. Klicken Sie rechts unten auf die runde Schaltfläche „Kundensupport öffnen“.
2. Das Chat-Fenster „lamacHub Kundenservice“ öffnet sich.
3. Tippen Sie Ihre Frage in das Feld „Nachricht schreiben …“.
4. Klicken Sie auf die Schaltfläche „Nachricht senden“.
5. Während die Antwort vorbereitet wird, zeigt der Chat eine animierte Statusanzeige „Kundenservice antwortet“.
6. Die Antwort erscheint anschließend im Nachrichtenbereich.
7. Klicken Sie oben rechts auf „Chat schließen“, um das Fenster zu schließen.

## 5. Ausgabe und Darstellung

### 5.1 Formatierung von Chat-Antworten

Der Kundenservice unterstützt in seinen Antworten unter anderem:

- Absätze
- Überschriften der Ebenen 1 bis 4
- fett und kursiv gesetzten Text
- durchgestrichenen Text
- Inline-Code
- Codeblöcke
- Listen
- Zitate
- Trennlinien
- Tabellen
- HTTP- und HTTPS-Links

Antworten können in einem neuen Browser-Tab geöffnet werden. Für externe Links sind dabei Sicherheitsattribute vorgesehen.

### 5.2 Sicherheitsverarbeitung

**Bestätigt:**

- Antworten werden vor der HTML-Ausgabe maskiert.
- Eingebettetes HTML aus einer KI-Antwort wird nicht ungeprüft übernommen.
- Links werden nur für die Protokolle `http:` und `https:` erzeugt.
- Bei Nutzereingaben wird der Text als reiner Text eingefügt.
- Der Chat darf maximal 1.800 Zeichen pro Nachricht annehmen.

Das schützt den Chatbereich grundsätzlich vor der direkten Ausführung beliebiger HTML-Tags in Antworten. Es ist jedoch keine vollständige Sicherheitsprüfung des Inhalts oder der externen Ziele.

## 6. Typische Probleme und Fehlerbehebung

### 6.1 Im Chat wird keine Antwort angezeigt

**Mögliche Ursachen:**

- keine Internetverbindung
- der KI-Dienst ist vorübergehend nicht erreichbar
- die Verbindung wird durch Firewall, Browser-Erweiterung oder Netzwerkrichtlinie blockiert
- die Seite wurde aus einem ungeeigneten Dateikontext geladen

**Abhilfe:**

1. Prüfen Sie die Internetverbindung.
2. Laden Sie die Seite neu.
3. Öffnen Sie den Chat erneut.
4. Senden Sie die Nachricht erneut.
5. Testen Sie die Seite gegebenenfalls in einem anderen aktuellen Browser.

Ob die Website einen sichtbaren Fehlertext oder Wiederholungsbutton anbietet, ist im Quellcode nicht eindeutig erkennbar.

### 6.2 Das Chatfenster öffnet sich nicht

**Abhilfe:**

1. Stellen Sie sicher, dass JavaScript aktiviert ist.
2. Aktualisieren Sie die Seite.
3. Entfernen Sie gegebenenfalls eine Erweiterung, die Skripte blockiert.
4. Öffnen Sie die Website direkt über ihre Adresse oder über einen Webserver.

### 6.3 Die Vorschau bleibt leer

**
