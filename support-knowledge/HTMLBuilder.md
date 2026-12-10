<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder – Support-Dokumentation

- **Website-Name:** HTML Builder
- **Vermuteter Zweck:** Eine browserbasierte Website zum Erstellen beziehungsweise Bearbeiten von HTML-Inhalten mit Eingabefeld, Ausgabefeld, Vorschau und optionalem KI-Support.
- **Quellcode-Pfad:** `HTMLBuilder`
- **Datum der Erstellung:** 2025

> **Hinweis zur Quellcodeanalyse:** Der bereitgestellte Auszug ist gekürzt und enthält einen RTF-artigen Block innerhalb von `HTMLBuilder/index.html`. Dadurch sind nicht alle sichtbaren Beschriftungen, JavaScript-Funktionen und Bedienabläufe eindeutig lesbar. Die folgende Dokumentation beschreibt daher nur, was im vorliegenden Quellcode tatsächlich erkennbar ist. Nicht eindeutig belegbare Funktionen werden ausdrücklich als solche gekennzeichnet.

---

## 1. Zweck der Website

HTML Builder erscheint als einfaches, clientseitig gestaltetes Werkzeug zur Eingabe und Ausgabe von HTML-Code.

Aus dem Quellcode sind folgende Bestandteile erkennbar:

- ein Kopfbereich mit Branding,
- eine Schaltfläche zum Wechseln zwischen heller und dunkler Darstellung,
- ein größerer Einführungsbereich,
- ein zweispaltiger Arbeitsbereich,
- ein Eingabebereich mit einem mehrzeiligen Textfeld,
- Schaltflächen für Aktionen,
- ein Ausgabebereich,
- eine HTML-Vorschau in einem eingebetteten Rahmen,
- ein lamacHub-Kundenservice-Chat,
- ein Fußbereich.

Die genaue fachliche Aufgabe der Website – beispielsweise ob ein HTML-Dokument erzeugt, formatiert, gespeichert oder als Datei exportiert wird – ist im gekürzten Quellcode **nicht eindeutig erkennbar**.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die Nutzung wird ein aktueller Browser mit folgenden Fähigkeiten erwartet:

- JavaScript,
- CSS Grid,
- `iframe`,
- Webfonts beziehungsweise eine Internetverbindung zum Laden der Schrift „Inter“.

Die verwendete Schrift wird über einen externen Google-Fonts-Dienst geladen. Die Hauptfunktionen des HTML Builders sind im vorliegenden Auszug jedoch als statische HTML-, CSS- und JavaScript-Elemente angelegt. Ob die Website vollständig ohne Internetverbindung nutzbar ist, ist **im Quellcode nicht eindeutig erkennbar**.

### 2.2 Besondere Voraussetzungen für den Kundenservice

Der integrierte „lamacHub Kundenservice“ verwendet im Quellcode einen externen KI-Dienst hinter einer Worker-Adresse.

- Für den Chat ist eine funktionierende Netzwerkverbindung erforderlich.
- Eine Anmeldung oder Registrierung ist im sichtbaren Chat-Bereich nicht vorgesehen.
- Eine bestehende Berechtigung ist im Quellcode nicht erkennbar.

Die konkrete technische Konfiguration des externen Dienstes wird aus Sicherheitsgründen nicht wiedergegeben.

---

## 3. Sichtbare Bereiche der Website

## 3.1 Navigations- und Kopfbereich

Im oberen Bereich befindet sich eine Navigationsleiste mit:

- einem Logo als Bild,
- dem sichtbaren Namen „HTML Builder“,
- mindestens einer orangefarbenen Schaltfläche.

Die Schaltfläche verwendet die CSS-Klasse `theme-btn`. Nach dem Quellcode ist damit sehr wahrscheinlich die Umschaltung zwischen hellem und dunklem Farbschema gemeint. Der genaue sichtbare Text dieser Schaltfläche ist im bereitgestellten Auszug jedoch **nicht eindeutig erkennbar**.

Die Seite unterstützt zwei Farbschemata:

- **helles Design** mit hellem Hintergrund,
- **dunkles Design** mit dunkelblau bis schwarzem Hintergrund.

### Designwechsel durchführen

1. Öffnen Sie die Website.
2. Suchen Sie oben rechts die orangefarbene Schaltfläche.
3. Klicken Sie auf diese Schaltfläche.
4. Prüfen Sie, ob sich Hintergrund, Textfarben und Kartenfarben geändert haben.

> Da die sichtbare Beschriftung und die zugehörige JavaScript-Funktion im gekürzten Auszug nicht vollständig enthalten sind, wird die Funktion als **begründete Vermutung** eingestuft.

---

## 3.2 Hero- oder Einführungsbereich

Unterhalb der Navigationsleiste befindet sich ein zentrierter Einführungsbereich mit:

- einer großen Überschrift,
- einem erklärenden Text,
- einer hervorgehobenen orangefarbenen Überschrift.

Die konkreten Texte dieser Überschrift und Beschreibung sind im bereitgestellten Auszug nicht enthalten.

---

## 3.3 Arbeitsbereich

Der zentrale Arbeitsbereich besteht aus einem Raster mit zwei Karten.

### Desktop-Ansicht

Bei einer Bildschirmbreite von mehr als 1000 Pixeln werden die beiden Karten nebeneinander angezeigt:

1. eine Karte mit Eingabefeld und Aktionen,
2. eine Karte mit Ausgabe beziehungsweise Vorschau.

### Mobile und kleinere Bildschirme

Bei einer maximalen Breite von 1000 Pixeln werden die Karten untereinander angezeigt. Diese栅格anpassung ist im Quellcode ausdrücklich festgelegt.

---

## 3.4 Eingabebereich

Im linken beziehungsweise oberen Arbeitsbereich befindet sich ein mehrzeiliges Textfeld mit folgenden Eigenschaften:

- Es ist mindestens 250 Pixel hoch.
- Seine Höhe kann durch Ziehen des unteren Randes verändert werden.
- Es verwendet eine monospaced Schrift, typisch für Code.
- Der Inhalt folgt dem aktuell gewählten Farbschema.

Die Beschriftung des Textfelds ist im Auszug nicht enthalten. Es handelt sich nach Position und Gestaltung sehr wahrscheinlich um den Bereich, in dem HTML- oder anderer Quelltext eingegeben wird. Dies ist eine **begründete Vermutung**; eine explizite Beschriftung oder Beschreibung ist nicht sichtbar.

### Code eingeben

1. Klicken Sie in das große Textfeld.
2. Geben Sie den gewünschten Text oder Quellcode ein.
3. Passen Sie bei Bedarf die Höhe des Feldes an, indem Sie dessen unteren Rand ziehen.
4. Prüfen Sie, ob die Eingabe als normaler Text angezeigt wird und keine Formatierung automatisch verändert wird.

Der Quellcode enthält keine erkennbare Syntaxhervorhebung, automatische Vervollständigung oder Rechtschreibprüfung.

---

## 3.5 Aktionsschaltflächen

Unterhalb des Eingabefelds befindet sich ein Bereich mit mehreren Schaltflächen. Diese verwenden die CSS-Klasse `action-btn` und sind orangefarben.

- Die Anzahl der sichtbaren Aktionen ist im Auszug nicht vollständig erkennbar.
- Die einzelnen Beschriftungen und die zugehörigen Funktionen sind nicht enthalten.
- Ein Kopieren-, Generieren-, Vorschau-, Speichern-, Exportieren- oder Zurücksetzen-Vorgang lässt sich allein aus dem CSS-Code nicht bestätigen.

Die dokumentierten Schritte beschränken sich daher auf die tatsächlich erkennbare Bedienung:

1. Geben Sie Inhalt in das Textfeld ein.
2. Betätigen Sie eine der sichtbaren orangefarbenen Aktionsschaltflächen.
3. Beobachten Sie, ob sich das Ausgabefeld oder die Vorschau verändert.

Welche Aktion welches Ergebnis erzeugt, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 3.6 Ausgabefeld

Unterhalb des Aktionsbereichs ist ein Ausgabebereich mit der Kennung `output` vorgesehen.

Er besitzt:

- eine Mindesthöhe von 250 Pixeln,
- dieselbe Gestaltung wie das Eingabefeld,
- eine eigene technische Kennung, über die JavaScript auf das Element zugreifen kann.

Das Ausgabefeld ist im bereitgestellten Quellcode-Auszug nicht mit Text, Platzhaltern oder einer sichtbaren Beschriftung ausgefüllt. Daher ist nicht eindeutig erkennbar, ob darin:

- generierter HTML-Code,
- eine Fehlermeldung,
- ein Statusbericht oder
- eine Zusammenfassung der Eingabe

angezeigt wird.

---

## 3.7 Vorschau

Im Ausgabebereich ist ein eingebetteter Rahmen mit der Klasse `preview` vorgesehen.

Eigenschaften:

- Breite: 100 Prozent des verfügbaren Bereichs,
- Höhe: 500 Pixel,
- weißer Hintergrund,
- abgerundete Ecken,
- kein sichtbarer Rahmen,
- unterhalb des Ausgabefelds positioniert.

Die Vorschau dient sehr wahrscheinlich dazu, HTML-Code im Browser darzustellen. Dies ist durch die Verwendung eines `iframe` strukturell naheliegend, aber der vollständige JavaScript-Code zur Aktualisierung ist im Auszug nicht enthalten.

### Vorschau prüfen

1. Geben Sie HTML-Code in das Eingabefeld ein.
2. Verwenden Sie eine der sichtbaren Aktionsschaltflächen.
3. Prüfen Sie, ob die Vorschau aktualisiert wird.
4. Beachten Sie, dass die Vorschau in einem separaten Browser-Kontext liegt. Links oder Styles der umgebenden Seite können daher anders wirken als in der Vorschau.

---

## 3.8 LamacHub-Kundenservice

Rechts unten befindet sich eine feste, runde grüne Schaltfläche. Sie öffnet den „lamacHub Kundenservice“.

### Chat öffnen

1. Klicken Sie auf die grüne, runde Schaltfläche rechts unten.
2. Der Kundenservice öffnet sich als schwebendes Fenster.
3. Im Fenster erscheint die Begrüßung:  
   **„Hallo! Wie kann ich dir weiterhelfen?“**
4. Geben Sie Ihre Frage in das Feld **„Nachricht schreiben …“** ein.
5. Klicken Sie auf die Pfeil-Schaltfläche rechts neben dem Eingabefeld.
6. Warten Sie auf die Antwort des Kundenservice.

### Chat schließen

Klicken Sie oben rechts im geöffneten Chat-Fenster auf das **„×“**.

### Sichtbare Funktionen

Der Chat bietet:

- eine begrüßende Bot-Nachricht,
- ein einzeiliges Eingabefeld,
- eine Schaltfläche zum Senden,
- eine maximale Eingabelänge von 1.800 Zeichen,
- eine laufende Chat-Historie während der aktuellen Sitzung,
- eine animierte Anzeige während der Antwortgenerierung,
- eine formatierte Darstellung von Antworten.

Unterstützt werden in Bot-Antworten unter anderem:

- Überschriften,
- Absätze,
- fett und kursiv formatierter Text,
- Listen,
- Links,
- Inline-Code,
- Codeblöcke,
- Tabellen,
- Zitate,
- horizontale Linien.

### Datenschutz und Berechtigungen

- Der Chat sendet die eingegebene Nachricht zur Verarbeitung an einen externen KI-Dienst.
- Es ist im Quellcode nicht erkennbar, ob personenbezogene Daten anonymisiert, gespeichert oder zu Trainingszwecken verwendet werden.
- Es ist nicht erkennbar, ob es eine Einwilligungsanzeige oder eine Datenschutzerklärung im Chat gibt.
- Die Chat-Historie wird im Frontend gehalten. Ob sie dauerhaft gespeichert oder beim Neuladen wiederhergestellt wird, ist im gekürzten Quellcode **nicht eindeutig erkennbar**.
- Es ist keine Anmeldung sichtbar.

> Geben Sie keine Passwörter, API-Schlüssel, Tokens oder sonstigen vertraulichen Zugangsdaten in den Support-Chat ein.

---

## 4. Bedienung von HTML Builder

## 4.1 Grundworkflow

1. Website öffnen.
2. Bei Bedarf über die obere Schaltfläche das Farbschema wechseln.
3. Gewünschten HTML- oder sonstigen Quellcode in das große Eingabefeld schreiben.
4. Eine der sichtbaren Aktionsschaltflächen betätigen.
5. Ausgabefeld und Vorschau kontrollieren.
6. Bei auftretenden Problemen den lamacHub-Kundenservice verwenden.

Die konkrete Bedeutung der einzelnen Aktionsschaltflächen ist im gekürzten Quellcode nicht eindeutig erkennbar.

## 4.2 Code aus dem Ausgabefeld übernehmen

1. Markieren Sie den gewünschten Text im Ausgabefeld.
2. Verwenden Sie die Kopierfunktion Ihres Browsers, beispielsweise über das Rechtsklickmenü oder die Tastenkombination **Strg + C**.
3. Fügen Sie den Text bei Bedarf in ein anderes Programm ein.

Eine eigene sichtbare Kopier-Schaltfläche ist im Auszug nicht erkennbar.

## 4.3 Vorschau aktualisieren

Ob die Vorschau automatisch bei jeder Eingabe aktualisiert wird oder eine Aktionsschaltfläche benötigt, ist im gekürzten Quellcode nicht eindeutig erkennbar.

Praktisch empfiehlt sich:

1. Eingabe vollständig prüfen.
2. Die jeweilige Aktionsschaltfläche betätigen.
3. Warten, bis sich Ausgabe oder Vorschau verändert.
4. Falls keine Änderung angezeigt wird, die Aktion erneut auslösen und die Seite neu laden.

---

## 5. Eingaben und Ausgaben

| Element | Eingabe oder Bedienung | Ausgabe beziehungsweise Wirkung |
|---|---|---|
| HTML-Eingabefeld | Mehrzeiliger Text, vermutlich HTML-Code | Text wird im Browser bearbeitbar angezeigt |
| Aktionsschaltflächen | Mausklick oder Tastaturaktivierung | Aktion ist im Auszug nicht eindeutig benannt |
| Ausgabefeld | Keine direkte Eingabe erkennbar | Anzeige eines Verarbeitungsergebnisses; genauer Inhalt nicht eindeutig erkennbar |
| Vorschau | Keine direkte Eingabe erkennbar | Eingebettete Browserdarstellung, vermutlich des HTML-Codes |
| Farbschema-Schaltfläche | Mausklick oder Tastaturaktivierung | Wechsel zwischen hellem und dunklem Design; im Auszug nur strukturell erkennbar |
| Chat-Eingabefeld |
