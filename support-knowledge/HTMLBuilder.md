<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder – Support-Dokumentation

**Website-Name:** HTMLBuilder  
**Vermuteter Zweck:** HTMLBuilder ist eine browserbasierte Website zum Bearbeiten und Vorschauen von HTML-Code. Im Quellcode sind außerdem ein Licht-/Dunkelmodus und ein KI-gestützter Kundenservice vorgesehen.  
**Quellcode-Pfad:** `HTMLBuilder/index.html`  
**Datum der Erstellung:** 18. März 2025

> **Hinweis zur Quellcodeanalyse:** Der bereitgestellte Auszug ist gekürzt. Die Beschreibung enthält daher nur Funktionen, die im sichtbaren Code eindeutig erkennbar sind. insbesondere ist die Implementierung der eigentlichen HTML-Erzeugung nur teilweise sichtbar. Nicht eindeutig belegte Funktionen werden ausdrücklich als solche gekennzeichnet.

---

## 1. Überblick

HTMLBuilder ist eine einzelne HTML-Seite mit einem responsiven Layout. Im Quellcode sind folgende Bestandteile erkennbar:

- eine Navigationsleiste mit Branding,
- eine einleitende Hero-Sektion,
- zwei nebeneinander angeordnete Karten,
- ein Eingabebereich für Code,
- ein Ausgabebereich,
- eine HTML-Vorschau in einem eingebetteten Rahmen,
- eine Schaltfläche zum Wechseln zwischen hellem und dunklem Design,
- ein fest positionierter Kundenservice-Chat,
- eine Fußzeile.

Die Seite verwendet keine sichtbare Anmeldung oder Registrierung.

---

## 2. Voraussetzungen

### Für Besucherinnen und Besucher

- Ein aktueller Browser mit JavaScript-Unterstützung.
- Eine Internetverbindung, sofern die externe Schrift „Inter“ und der externe Kundenservice benötigt werden.
- Für die gemeinsame Nutzung oder Veröffentlichung erzeugter Inhalte können zusätzlich die üblichen Anforderungen des jeweiligen Zieldienstes gelten.

### Im Quellcode nicht eindeutig erkennbar

- Ob HTMLBuilder vollständig ohne Internetverbindung arbeiten kann.
- Ob es serverseitige Funktionen, Benutzerkonten oder eine Speicherung von Projekten gibt.
- Ob der Kundenservice personenbezogene Daten verarbeitet.
- Welche genaue Datenverarbeitung beim externen Supportdienst stattfindet.

---

## 3. Sichtbare Bereiche der Website

## 3.1 Navigationsleiste

Ganz oben befindet sich eine Navigationsleiste mit:

- einem Bild beziehungsweise Logo,
- dem sichtbaren Text **„HTML Builder“**,
- einer orangefarbenen Schaltfläche mit der Klasse `theme-btn`.

Die genaue sichtbare Beschriftung der Design-Schaltfläche ist im bereitgestellten Auszug nicht enthalten. Der Code zeigt jedoch, dass sie für den Wechsel des Farbschemas verwendet wird.

## 3.2 Hero-Bereich

Unterhalb der Navigationsleiste befindet sich ein zentral ausgerichteter Bereich mit:

- einer großen Überschrift,
- einem erklärenden Text,
- der Schriftfarbe in Orange beziehungsweise einem dunkleren Orange im dunklen Design.

Die konkreten Texte der Überschrift und des Einleitungstextes sind im Auszug nicht enthalten.

## 3.3 Eingabebereich

Die erste Karte enthält einen mehrzeiligen Textbereich mit:

- monospaced Schrift,
- einer Mindesthöhe von 250 Pixeln,
- vertikaler Größenänderung durch Ziehen des unteren Randes,
- einem transparenten Hintergrund, der dem aktuellen Farbschema folgt.

Dieser Bereich ist dafür vorgesehen, HTML- oder allgemeinen Quellcode einzugeben. Der genaue Platzhalter oder die Überschrift dieser Karte ist im Auszug nicht sichtbar.

## 3.4 Aktionsbereich

Unterhalb des Eingabebereichs ist ein Bereich mit der Klasse `actions` vorgesehen. Darin können mehrere Schaltflächen nebeneinander angezeigt werden.

Im bereitgestellten Auszug ist jedoch weder die Beschriftung noch die konkrete Funktion dieser Schaltflächen vollständig erkennbar. Insbesondere lässt sich aus dem gekürzten Code nicht bestätigen:

- wie HTML erzeugt wird,
- ob der eingegebene Code formatiert,
- ob eine Vorlage eingesetzt,
- ob der Code kopiert,
- ob eine Datei gespeichert oder geladen,
- ob der Code zurückgesetzt,
- ob Einstellungen verfügbar sind.

Die sichtbaren CSS-Klassen `action-btn` und der Ausgabebereich `#output` bestätigen lediglich, dass Aktionen und eine technische Ausgabe vorgesehen sind.

## 3.5 Ausgabebereich

Unter den Aktionen befindet sich ein Ausgabebereich mit der ID `output`. Auch dieser besitzt eine Mindesthöhe von 250 Pixeln.

Im Quellcode-Auszug ist nicht eindeutig erkennbar, ob dort:

- der erzeugte HTML-Code,
- Fehlermeldungen,
- Validierungsergebnisse,
- Statusinformationen,
- oder eine Kombination aus diesen Angaben

angezeigt werden.

## 3.6 HTML-Vorschau

Neben dem Eingabebereich ist eine Vorschau vorgesehen. Sie wird über einen eingebetteten Rahmen mit der Klasse `preview` dargestellt.

Bestätigte Eigenschaften:

- Breite: 100 Prozent des verfügbaren Bereichs
- Höhe: 500 Pixel
- weißer Hintergrund
- abgerundete Ecken
- Anzeige unterhalb beziehungsweise im zweiten Bereich der Seite

Auf schmalen Bildschirmen werden die beiden Hauptkarten untereinander angezeigt.

Der genaue Mechanismus, mit dem der Quellcode in die Vorschau übernommen wird, ist im gekürzten Auszug nicht vollständig sichtbar.

## 3.7 Designwechsel

Im Quellcode ist ein Dunkelmodus über das Attribut `data-theme="dark"` definiert. Bei diesem Design werden unter anderem folgende Farben geändert:

- Hintergrund,
- Kartenhintergrund,
- Textfarbe,
- sekundäre Textfarbe,
- Rahmen,
- Schatten.

Die Navigation besitzt dafür eine Schaltfläche mit der Klasse `theme-btn`.

Im Auszug ist nicht eindeutig erkennbar:

- ob die aktuelle Einstellung dauerhaft gespeichert wird,
- ob sie die Systemeinstellung des Browsers berücksichtigt,
- welche genaue Beschriftung oder Symbolanzeige die Schaltfläche verwendet,
- ob der Wechsel auch den eingebetteten Kundenservice beeinflusst.

## 3.8 Fußzeile

Am Ende der Seite befindet sich eine zentrierte Fußzeile. Sie verwendet die sekundäre Textfarbe und ist durch einen oberen Abstand vom Hauptinhalt getrennt.

Der konkrete Fußzeilentext ist im Auszug nicht enthalten.

---

## 4. HTMLBuilder Schritt für Schritt bedienen

Die folgenden Schritte beschreiben nur die im Quellcode bestätigten Bereiche. Da die Beschriftungen und die vollständige JavaScript-Implementierung der Builder-Schaltflächen fehlen, sollten die tatsächlich angezeigten Beschriftungen maßgeblich sein.

## 4.1 HTML-Code eingeben

1. HTMLBuilder im Browser öffnen.
2. Zum mehrzeiligen Eingabefeld im Editorbereich navigieren.
3. Den gewünschten HTML- oder Quellcode eingeben.
4. Das Eingabefeld bei Bedarf am unteren Rand nach unten ziehen, um mehr Arbeitsfläche zu erhalten.

Im Quellcode ist keine automatische Formatierung, Syntaxhervorhebung oder direkte Zeilennummernanzeige erkennbar. Die Schrift erscheint lediglich in einer monospaced Darstellung.

## 4.2 Eine Builder-Aktion ausführen

1. Nach der Eingabe zu den Schaltflächen im Bereich `actions` navigieren.
2. Die sichtbare Schaltfläche auswählen, die zur gewünschten Funktion gehört.

> **Wichtiger Hinweis:** Im bereitgestellten Auszug sind die tatsächlichen Aktionsbeschriftungen und ihre Funktionen nicht vollständig sichtbar. Es ist daher nicht möglich, eine eindeutige Anleitung wie „Generieren“, „Formatieren“ oder „Kopieren“ zu bestätigen.

## 4.3 Ergebnis prüfen

1. Den Ausgabebereich `#output` prüfen.
2. Die HTML-Vorschau beziehungsweise den eingebetteten Rahmen kontrollieren.
3. Bei Abweichungen zwischen Ausgabe und Vorschau den eingegebenen Code auf fehlerhafte Tags, nicht geschlossene Elemente oder ungültige Attribute prüfen.

Ob die Vorschau automatisch aktualisiert wird oder erst durch eine bestimmte Schaltfläche, ist im gekürzten Quellcode nicht eindeutig erkennbar.

## 4.4 Zwischen hellem und dunklem Design wechseln

1. Die Design-Schaltfläche in der Navigationsleiste auswählen.
2. Prüfen, ob Hintergrund, Karten, Text und Rahmen die Farben gewechselt haben.

Die genaue sichtbare Beschriftung der Schaltfläche ist nicht im Auszug enthalten.

---

## 5. Kundenservice-Chat

## 5.1 Zweck

In der rechten unteren Ecke ist eine runde Schaltfläche mit einem Support-Symbol fest positioniert. Sie öffnet den „lamacHub Kundenservice“.

Der Kundenservice wird im Quellcode als „KI-gestützter Support“ bezeichnet.

## 5.2 Chat öffnen

1. Die runde Support-Schaltfläche rechts unten anklicken.
2. Das Chat-Fenster „lamacHub Kundenservice“ öffnet sich.
3. Die Begrüßung „Hallo! Wie kann ich dir weiterhelfen?“ wird angezeigt.

Auf kleinen Bildschirmen wird das Chat-Fenster fast über die gesamte Breite des sichtbaren Bereichs geöffnet.

## 5.3 Nachricht senden

1. Das Feld mit dem Platzhalter **„Nachricht schreiben …“** anklicken.
2. Die Frage oder Beschreibung eingeben.
3. Die Nachricht mit der Pfeil-Schaltfläche rechts neben dem Eingabefeld senden.

Zusätzliche Eingaberegeln:

- Das Eingabefeld ist erforderlich.
- Eine leere Nachricht kann nicht gesendet werden.
- Die maximale Länge beträgt 1800 Zeichen.
- Während eine Anfrage verarbeitet wird, ist die Sendeschaltfläche deaktiviert.
- Der Chat scrollt automatisch zum Ende der Unterhaltung.

## 5.4 Antworten lesen

Der Kundenservice kann Antworten mit Markdown-ähnlicher Formatierung darstellen. Im Quellcode sind folgende Formatierungen erkennbar:

- Überschriften,
- Absätze,
- Aufzählungen und nummerierte Listen,
- fett und kursiv,
- durchgestrichener Text,
- Inline-Code,
- Codeblöcke,
- Zitate,
- Tabellen,
- horizontale Trennlinien,
- Links.

Während die Antwort geladen wird, erscheint eine animierte Statusanzeige **„Kundenservice antwortet“**.

## 5.5 Chat schließen

1. Im Kopf des Chat-Fensters die Schaltfläche **„×“** anklicken.
2. Das Chat-Fenster wird ausgeblendet.
3. Die runde Support-Schaltfläche rechts unten bleibt sichtbar und kann den Chat erneut öffnen.

---

## 6. Eingaben und Ausgaben

## 6.1 Builder

### Eingabe

- HTML- beziehungsweise Quellcode im mehrzeiligen Textfeld.
- Eine Design-Auswahl über die Schaltfläche in der Navigationsleiste.

### Ausgabe

- technischer Inhalt im Ausgabebereich `#output`,
- gerenderte oder eingebettete Anzeige im Vorschau-Bereich,
- hellere oder dunklere Farbdarstellung der Oberfläche.

Nicht eindeutig erkennbar sind:

- Datei-Upload,
- Datei-Download,
- Zwischenablage-/Kopierfunktion,
- Speichern und Laden,
- Undo/Redo,
- Suchen und Ersetzen,
- Validierungsfunktionen,
- mehrere gleichzeitige Projekte.

## 6.2 Kundenservice

### Eingabe

- Freitextnachrichten mit bis zu 1800 Zeichen.

### Ausgabe

- formatierte Antworten des Supportdienstes,
- Statusanzeige während der Verarbeitung.

Im sichtbaren JavaScript wird eine interne Chat-History geführt. Der konkrete Umfang dieser History, ihre Lebensdauer und eine Speicherung im Browser sind aus dem gekürzten Auszug nicht vollständig feststellbar.

---

## 7. Typische Probleme und Fehlerbehebung

## 7.1 Der Code erscheint nicht in der Vorschau

1. Prüfen, ob im Eingabefeld überhaupt HTML-Code vorhanden ist.
2. Prüfen, ob die im sichtbaren Bereich angebotene Builder-Aktion ausgeführt wurde.
3. Das Eingabefeld auf versehentlich eingegebene Fließzeichen oder Textfragmente kontrollieren.
4. Alle geöffneten Elemente schließen und die Vorschau erneut aktualisieren.
5. Die Seite neu laden und den Code erneut eingeben.

Ein automatischer Aktualisierungsmechanismus ist im gekürzten Quellcode nicht eindeutig erkennbar.

## 7.2 Die Vorschau ist leer oder fehlerhaft

1. Prüfen, ob der HTML-Code vollständig kopiert wurde.
2. Nach fehlenden schließenden Tags suchen, beispielsweise:

   ```html
   <div>
   ```

   ohne zugehöriges:

   ```html
   </div>
   ```

3. Verschachtelung und Reihenfolge der Elemente prüfen.
4. CSS- und JavaScript-Verweise auf nicht vorhandene Dateien kontrollieren.
5. Zuerst einen einfachen Testcode verwenden:

   ```html
   <h1>Test</h1>
   <p>Dies ist eine Vorschau.</p>
   ```

## 7.3 Der Kundenservice öffnet sich nicht

1. Prüfen, ob JavaScript im Browser aktiviert ist.
2. Prüfen, ob eine Erweiterung, Firewall oder Browser-Sicherheitseinstellung Inhalte blockiert.
3. Die Seite neu laden.
4. Einen anderen aktuellen Browser verwenden.
5. Die Seite in einem privaten Fenster öffnen.

Da der Kundenservice einen externen Dienst verwendet, kann die Antwort zusätzlich von der Netzwerkverbindung abhängen. Die konkrete Fehlerbehandlung ist im gekürzten Auszug nicht vollständig erkennbar.

## 7.4 Es kommt keine Antwort

1. Prüfen, ob die Nachricht tats
