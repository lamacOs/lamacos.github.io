<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder – Support-Dokumentation

- **Website-Name:** HTMLBuilder
- **Vermuteter Zweck:** HTMLBuilder ist eine browserbasierte Website, auf der HTML- beziehungsweise Web-Code eingegeben, verarbeitet, als Text ausgegeben und in einer Vorschau dargestellt werden kann.
- **Quellcode-Pfad:** `HTMLBuilder/index.html`
- **Datum der Erstellung:** heute
- **Dokumentationsstand:** Der bereitgestellte Quellcode ist gekürzt. Funktionen, die nur im nicht sichtbaren Teil liegen, werden ausdrücklich als **„Im Quellcode nicht eindeutig erkennbar“** gekennzeichnet.

---

## 1. Überblick

HTMLBuilder ist eine einzelne HTML-Seite mit einem responsiven Layout. Die Gestaltung verwendet helle oder dunkle Farben, orange Akzentfarben, Karten und ein zweispaltiges Raster auf größeren Bildschirmen.

Die Seite enthält beziehungsweise sieht im bereitgestellten Quellcode folgende Bereiche vor:

1. Kopfbereich mit Markenbereich und einer Schaltfläche für den Farbschemawechsel.
2. Einen heroischen Einleitungsbereich mit Überschrift und Beschreibungstext.
3. Einen Eingabebereich für Quellcode.
4. Aktionsschaltflächen für die Verarbeitung.
5. Einen Ausgabebereich.
6. Eine HTML-Vorschau.
7. Einen fußbereich.
8. Einen fest positionierten, optional aufklappbaren **„lamacHub Kundenservice“**.

Die konkreten sichtbaren Beschriftungen der Hauptüberschrift, der Karten, der Schaltflächen und des Fußzeilentexts liegen im bereitgestellten Ausschnitt nicht vollständig vor. Der Quellcode enthält jedoch entsprechende HTML-, CSS- und JavaScript-Strukturen.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die Nutzung von HTMLBuilder werden ein aktueller Webbrowser und eine Internetverbindung benötigt, sofern die Seite über einen Server ausgeliefert wird.

Bestätigte Anforderungen und Abhängigkeiten:

- Die Seite verwendet HTML5 und moderne CSS-Funktionen.
- Für die Darstellung wird die Schriftart **Inter** von Google Fonts geladen. Fällt diese Ressource nicht verfügbar, verwendet das Stylesheet als Fallback die Systemschriftart `sans-serif`.
- Der Kundenservice verwendet JavaScript und stellt Anfragen an einen externen Worker-Endpunkt.
- Die Vorschau verwendet ein eingebettetes `iframe`-Element.
- Die Seite ist für Bildschirme ab einer Breite von ungefähr 1000 Pixeln zweispaltig aufgebaut. Auf kleineren Bildschirmen werden die Hauptkarten untereinander angezeigt.
- Für den Kundenservice werden das `data-theme`-Attribut und JavaScript-APIs wie `URL`, `scrollTop` und `scrollHeight` verwendet.

### 2.2 Inhaltliche Voraussetzungen

- Für eine sinnvolle Vorschau muss gültiger HTML-Code eingegeben werden.
- Der Builder besitzt im bereitgestellten Ausschnitt keine sichtbare Projektverwaltung, Benutzeranmeldung oder Speicherung von Dokumenten.
- Im Quellcode nicht eindeutig erkennbar ist, ob Eingaben dauerhaft gespeichert, an einen Server übertragen oder in der Browser-Historie abgelegt werden.

---

## 3. Sichtbare Bereiche der Website

## 3.1 Kopfbereich

Im Kopfbereich befindet sich ein Markenbereich mit:

- einem Bild mit einer maximalen Größe von 44 × 44 Pixeln,
- dem Text **„HTML Builder“** beziehungsweise einer entsprechenden Markenbezeichnung.

Der Bildpfad des Logos ist im bereitgestellten Ausschnitt nicht sichtbar. Daher kann nicht bestätigt werden, ob das Logo lokal, remote oder über eine Daten-URI eingebunden wird.

Rechts im Kopfbereich ist eine Schaltfläche der Klasse `theme-btn` vorgesehen. Der sichtbare Text dieser Schaltfläche konnte aus dem gekürzten HTML-Ausschnitt nicht entnommen werden.

### Farbschema wechseln

1. Öffnen Sie die Website.
2. Betätigen Sie die Schaltfläche im rechten Bereich des Kopfbereichs.
3. Die Website wechselt zwischen den im Stylesheet definierten hellen und dunklen Farben.

Im Quellcode ist bestätigt:

- helle Standardfarben über CSS-Variablen,
- alternative dunkle Farben unter `[data-theme="dark"]`,
- ein Farbübergang von 0,25 Sekunden für den Seitenkörper.

Ob die Schaltfläche selbst eine verständliche Beschriftung, ein Symbol oder lediglich eine Farbangabe anzeigt, ist im vorliegenden Ausschnitt nicht eindeutig erkennbar.

---

## 3.2 Einleitungsbereich

Im `.hero`-Bereich steht eine große, orange hervorgehobene Überschrift. Darunter befindet sich ein erläuternder Text in der weniger auffälligen Textfarbe.

Der genaue Wortlaut der Überschrift und Beschreibung ist im gekürzten Quellcode nicht enthalten. Nach dem Stylesheet ist die Überschrift:

- zentriert,
- auf großen Bildschirmen bis zu 3 Rem groß,
- auf kleineren Bildschirmen bis zu 2 Rem groß.

Dieser Bereich dient offenbar als kurze Einführung in das Werkzeug. Eine konkrete Funktionsbeschreibung kann erst mit dem vollständigen sichtbaren Text bestätigt werden.

---

## 3.3 Eingabebereich

Der linke bzw. obere Hauptbereich enthält eine Karte mit einem mehrzeiligen Texteingabefeld.

Bestätigte Eigenschaften:

- Das Feld nimmt HTML- oder Quellcode auf.
- Es besitzt eine Mindesthöhe von 250 Pixeln.
- Die Höhe kann per Maus oder Touchbedienung vergrößert oder verkleinert werden.
- Der Text wird in einer Monospace-Schriftart dargestellt.
- Die Farben des Eingabefelds folgen dem gewählten hellen oder dunklen Farbschema.
- Das Eingabefeld füllt die verfügbare Kartenbreite aus.

Ein Platzhaltertext für dieses Feld ist im bereitgestellten Ausschnitt nicht sichtbar. Daher kann die genaue Bedienungsanweisung nicht wiedergegeben werden.

### Eingabe eines HTML-Dokuments

1. Klicken Sie in das große Eingabefeld.
2. Geben Sie den gewünschten HTML- und CSS-Code ein.
3. Prüfen Sie bei längerem Code besonders:
   - öffnende und schließende Tags,
   - Anführungszeichen,
   - Klammern,
   - CSS-Selektoren,
   - `DOCTYPE`, `head` und `body`, sofern ein vollständiges Dokument benötigt wird.
4. Führen Sie die gewünschte Builder-Aktion über die bereitgestellten Aktionsschaltflächen aus.

---

## 3.4 Aktionsbereich

Unterhalb des Eingabefelds befindet sich der Bereich `.actions`. Er ist für mehrere Schaltflächen mit der Klasse `action-btn` vorgesehen.

Die Schaltflächen besitzen im Wesentlichen folgende Gestaltung:

- orange Hintergrund,
- weiße Schrift,
- abgerundete Ecken,
- kräftige Schriftauszeichnung,
- vertikale Verschiebung beim Überfahren mit der Maus.

Im bereitgestellten HTML-Ausschnitt sind die konkreten Beschriftungen und die zugehörige JavaScript-Logik nicht enthalten. Daher ist **im Quellcode nicht eindeutig erkennbar**:

- welche Aktionen über diese Schaltflächen ausgelöst werden,
- ob der eingegebene Code formatiert, bereinigt, minifiziert oder in eine Ausgabe übertragen wird,
- ob der Code lokal im Browser verarbeitet oder an einen Server gesendet wird.

Eine Klickanleitung mit nicht sichtbaren Schaltflächenbezeichnungen wäre daher nicht nachvollziehbar. Die jeweiligen sichtbaren Beschriftungen sollten im vollständigen HTML beziehungsweise in der vollständigen Oberfläche mit den angezeigten Namen dokumentiert werden.

---

## 3.5 Ausgabebereich

Im Code ist ein Element mit der ID `output` vorgesehen. Es befindet sich in einem eigenen Bereich `.output` und besitzt eine Mindesthöhe von 250 Pixeln.

Bestätigt ist:

- Der Ausgabebereich ist für das Ergebnis der Builder-Aktion vorgesehen.
- Der Text soll im Monospace-Stil dargestellt werden.
- Der Ausgabebereich übernimmt die Farben des aktiven Farbschemas.

Nicht eindeutig erkennbar ist:

- ob das Ergebnis automatisch nach jeder Eingabe aktualisiert wird,
- ob der Ausgabebereich Code als Text oder HTML darstellt,
- ob es eine Schaltfläche zum Kopieren oder Herunterladen gibt,
- ob Fehler oder Validierungsmeldungen angezeigt werden.

---

## 3.6 Vorschau

Neben beziehungsweise unterhalb der Hauptkarten ist eine HTML-Vorschau vorgesehen.

Technische Merkmale:

- Die Vorschau befindet sich in einem `iframe`.
- Sie ist 500 Pixel hoch.
- Ihre Breite entspricht der verfügbaren Fläche.
- Sie besitzt abgerundete Ecken und keinen sichtbaren Rahmen.
- Der Hintergrund ist weiß.

Die Vorschau erlaubt grundsätzlich die Darstellung der eingegebenen HTML-Ausgabe. Da der Quellcodeausschnitt die Aktualisierungslogik des `iframe` nicht vollständig zeigt, ist im bereitgestellten Material nicht eindeutig erkennbar, ob die Vorschau:

- automatisch aktualisiert wird,
- erst nach Betätigung einer Aktionsschaltfläche aktualisiert wird,
- den Code direkt oder über ein Dokument mit `srcdoc` darstellt.

---

## 3.7 Fußbereich

Im unteren Seitenbereich befindet sich ein zentrierter `footer`. Dieser nutzt die sekundäre Textfarbe und erhält zusätzlichen Abstand vom vorherigen Inhalt.

Der konkrete Footer-Text ist im gekürzten Quellcode nicht sichtbar. Im Quellcode nicht eindeutig erkennbar sind daher:

- Copyright-Angaben,
- verlinkte Datenschutz- oder Impressumsseiten,
- Versionsinformationen.

---

# 4. Bedienung von HTMLBuilder

## 4.1 HTML-Code erzeugen oder bearbeiten

1. Öffnen Sie HTMLBuilder in einem aktuellen Browser.
2. Wechseln Sie bei Bedarf über die Schaltfläche im Kopfbereich zwischen hellen und dunklen Farben.
3. Klicken Sie in das große Eingabefeld.
4. Geben Sie Ihren HTML-Code ein.
5. Betätigen Sie die sichtbare Aktionsschaltfläche, die Ihren Builder-Aktion entspricht.
6. Prüfen Sie das Ergebnis im Ausgabebereich.
7. Kontrollieren Sie die Darstellung in der Vorschau.
8. Korrigieren Sie Fehler direkt im Eingabefeld und wiederholen Sie den Vorgang.

Die genaue Bezeichnung der auslösenden Aktionsschaltfläche ist im gekürzten Quellcode nicht erkennbar. Maßgeblich sind daher die Beschriftungen, die in der vollständigen Website tatsächlich angezeigt werden.

---

## 4.2 Code aus der Vorschau übernehmen

Eine Funktion zum Zurückkopieren des Vorschauinhalts in das Eingabefeld ist im vorliegenden Ausschnitt nicht bestätigt.

Falls die vollständige Website eine solche Funktion enthält, sollte sie ausschließlich über die dort sichtbare Schaltflächenbezeichnung verwendet werden.

---

## 4.3 Code kopieren

Eine eigene Schaltfläche zum Kopieren ist im bereitgestellten Ausschnitt nicht sichtbar.

Bis eine solche Funktion nachgewiesen ist, kann der sichtbare Ausgabetext manuell über die üblichen Browserfunktionen eines Textbereichs kopiert werden, sofern der Ausgabebereich als auswählbarer Text dargestellt wird.

---

# 5. lamacHub Kundenservice

## 5.1 Zweck

Im unteren rechten Bildschirmbereich befindet sich eine feste runde Schaltfläche mit einem Unterstützungssymbol. Bei Betätigung öffnet sich das Chat-Fenster **„lamacHub Kundenservice“** mit der Unterzeile **„KI-gestützter Support“**.

Das Chat-Fenster wird rechts unten über der Website eingeblendet.

---

## 5.2 Chat öffnen

1. Klicken Sie auf die runde grüne Schaltfläche mit dem Unterstützungssymbol.
2. Das Fenster „lamacHub Kundenservice“ öffnet sich.
3. Eine Begrüßung erscheint:  
   **„Hallo! Wie kann ich dir weiterhelfen?“**

Die Schaltfläche besitzt die Barrierefreiheitsbezeichnung **„Kundensupport öffnen“**.

---

## 5.3 Nachricht senden

1. Klicken Sie in das Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“**.
2. Geben Sie Ihre Frage oder Problembeschreibung ein.
3. Klicken Sie auf das runde Senden-Symbol rechts neben dem Eingabefeld.
4. Ihre Nachricht erscheint im Chat als grüne Nachrichtenblase.
5. Während der Verarbeitung wird eine animierte Tipp-Anzeige angezeigt.
6. Die Antwort erscheint anschließend als helle Antwort des Kundenservice.

Bestätigte technische Eckpunkte:

- Das Eingabefeld ist erforderlich.
- Die maximale Nachrichtenlänge beträgt 1.800 Zeichen.
- Während laufender Anfragen wird die Sendeschaltfläche deaktiviert.
- Antworten können Markdown-ähnliche Formatierungen darstellen, darunter Überschriften, Listen, Tabellen, Zitate, Links, Codeblöcke, Fett-, Kursiv- und Durchgestrichen-Formatierung.
- Nur HTTP- und HTTPS-Links werden als klickbare Links zugelassen.
- Antworttexte werden vor der HTML-Darstellung maskiert, sodass HTML aus der Antwort nicht ungeprüft eingefügt wird.

---

## 5.4 Chat schließen

1
