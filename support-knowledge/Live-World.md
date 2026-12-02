<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-World -->
<!-- source-files: ["Live-World/index.html"] -->

# Live-World – Support-Dokumentation

**Vermuteter Zweck:** Live-World ist eine webbasierte Dashboard-Seite mit wechselndern Design sowie einem integrierten, KI-gestützten Kundenservice-Chat.  
**Quellcode-Pfad:** `Live-World`  
**Datum der Erstellung:** 14. März 2025

> **Hinweis zur Quellcode-Analyse:** Die bereitgestellten Auszüge aus `Live-World/index.html` sind unvollständig. Der Quellcode enthält umfangreiche Darstellungen für Navigation, Dashboard-Karten und den Kundenservice. Da der mittlere und untere Teil der HTML-Datei sowie das Ende des JavaScripts fehlen, sind nicht alle sichtbaren Inhalte und technischen Abläufe eindeutig überprüfbar. Nicht erkennbare Funktionen werden in dieser Dokumentation ausdrücklich als solche gekennzeichnet.

---

## 1. Überblick

Live-World besteht laut Quellcode aus zwei zusammengehörigen Bereichen:

1. **Dashboard-Oberfläche**
   - Eine obere Navigationsleiste mit Logo-Bereich.
   - Ein Dashboard aus mehreren Karten.
   - Jede Karte besitzt eine Beschriftung und eine hervorgehobene Zahl.
   - Eine Schaltfläche zum Umschalten zwischen einem hellen und einem dunklen Erscheinungsbild.

2. **„lamacHub Kundenservice“**
   - Eine dauerhaft sichtbare, runde Chat-Schaltfläche mit einem Sprechblasen-Symbol.
   - Ein aufklappbares Chat-Fenster.
   - Ein begrüßender Bot-Chat.
   - Ein Eingabefeld für Nachrichten.
   - Eine Schaltfläche zum Absenden.
   - Unterstützung der Antwortdarstellung mit Überschriften, Listen, Tabellen, Zitaten, Links und Codeblöcken.

Die genaue fachliche Aufgabe des Dashboards – beispielsweise Monitoring, Verwaltung, Auswertung oder Steuerung – ist aus den vorliegenden Auszügen **nicht eindeutig erkennbar**.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die Nutzung der Website werden ein moderner Webbrowser und eine Internetverbindung benötigt.

Bestätigt im Quellcode sind:

- HTML5
- responsives Design mit einer mobilen Darstellung
- CSS-Variablen für helles und dunkles Design
- JavaScript für den Kundenservice
- externe Schriftarten von Google Fonts
- eine externe Worker-/KI-Schnittstelle für den Kundenservice

Die exakten Mindestversionen der Browser sind **im Quellcode nicht eindeutig erkennbar**.

### 2.2 Zusätzliche Software oder Zugangsdaten

Im sichtbaren Quellcode ist kein Anmeldeformular und keine Anforderung eines Benutzerkontos erkennbar.

Ob die Website ohne Anmeldung vollständig nutzbar ist, kann anhand des unvollständigen Quellcodes nicht abschließend bestätigt werden.

### 2.3 Externe Ressourcen

Die Seite lädt die Schriftart **Inter** über Google Fonts. Dadurch wird beim Aufruf der Website grundsätzlich eine Verbindung zu einem externen Schriftarten-Dienst benötigt. Ist diese Ressource nicht erreichbar, sollte die Seite weiterhin nutzbar bleiben und auf eine Ersatzschrift wechseln.

Der Kundenservice ist für seine Antworten an einen externen KI-Dienst gebunden. Ohne erreichbare Verbindung zu diesem Dienst können geöffnete Chatfenster zwar weiterhin dargestellt, die Antworten jedoch möglicherweise nicht geladen werden.

---

# 3. Startseite und sichtbare Bereiche

## 3.1 Navigationsleiste

Im oberen Bereich der Seite befindet sich eine feste beziehungsweise mitlaufende Navigationsleiste.

Bestätigte Merkmale:

- links befindet sich ein Logo-Bereich;
- das Logo umfasst ein Bild mit einer Größe von 32 × 32 Pixeln sowie eine Textmarke;
- die Navigationsleiste bleibt beim Scrollen sichtbar;
- rechts befindet sich mindestens eine weitere Bedienoption;
- im Quellcode ist für diese Option die Klasse `.toggle` vorhanden.

Die sichtbare Beschriftung der rechten Schaltfläche ist im bereitgestellten Ausschnitt **nicht eindeutig erkennbar**. Es ist daher nicht möglich, die Klickanleitung mit dem tatsächlich angezeigten Text zu benennen.

### Zweck der Toggle-Schaltfläche

Die CSS-Regeln `.dark` ändern die Hintergrund-, Karten-, Text- und Rahmenfarben. Daher ist bestätigt, dass die Website einen hellen und einen dunklen Darstellungsmodus vorsieht.

Ob die Schaltfläche lediglich die Farben wechseln oder darüber hinaus weitere Funktionen ausführen, ist im vorliegenden Ausschnitt **nicht eindeutig erkennbar**.

---

## 3.2 Dashboard

Unterhalb der Navigationsleiste wird ein Dashboard angezeigt.

### Aufbau

Das Dashboard besteht aus einem Raster mit:

- einer maximalen Breite von 1100 Pixeln;
- automatischer Anpassung an die verfügbare Bildschirmbreite;
- einzelnen Dashboard-Karten mit einer Mindestbreite von 220 Pixeln;
- einem Abstand zwischen den Karten;
- zentriertem Inhalt auf großen Bildschirmen.

### Dashboard-Karten

Jede Karte besitzt:

- eine helle bzw. dunkle Kartenfläche;
- einen abgerundeten Rahmen;
- eine zentrierte Anordnung;
- eine graue oder hellgraue Beschriftung;
- eine größere orange hervorgehobene Zahl;
- eine leichte Aufwärtsbewegung beim Überfahren mit der Maus.

Die konkreten Kartenbezeichnungen, die angezeigten Zahlen und die Bedeutung der Kennzahlen sind im bereitgestellten Quellcode-Auszug **nicht eindeutig erkennbar**. Daher kann keine belastbare Erklärung der einzelnen Messwerte gegeben werden.

### Bedienung der Karten

Im sichtbaren Code ist keine eindeutige Klickfunktion für die Dashboard-Karten erkennbar. Die Karten reagieren sichtbar auf das Überfahren mit der Maus, werden in der gezeigten Definition jedoch nicht ausdrücklich als anklickbar definiert.

Ein späterer Auszug könnte zusätzliche Funktionen enthalten.

---

# 4. Der lamacHub Kundenservice

## 4.1 Zweck

Der Kundenservice ist als **„KI-gestützter Support“** gekennzeichnet. Er soll Besuchern offenbar ermöglichen, Fragen zu stellen und Antworten in einem Chatfenster zu erhalten.

Die sichtbaren Bestandteile sind:

- **„lamacHub Kundenservice“**
- **„KI-gestützter Support“**
- das Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“**
- eine Schaltfläche mit dem Sendesymbol **„➤“**

Die fachliche Ausrichtung der KI – beispielsweise allgemeiner Website-Support, Produktberatung oder Live-World-spezifische Auskünfte – ist im Quellcode **nicht eindeutig erkennbar**.

---

## 4.2 Chat-Schaltfläche öffnen

1. Rufen Sie die Website auf.
2. Suchen Sie unten rechts auf dem Bildschirm die runde grüne Schaltfläche mit dem Sprechblasen-Symbol **„💬“**.
3. Klicken Sie diese Schaltfläche an.

Danach öffnet sich rechts unten das Chatfenster.

Alternativ kann der Support über eine Tastatur bedient werden, sofern der Browser die fokussierbare Schaltfläche wie vorgesehen unterstützt. Der Quellcode enthält dafür keine eigene globale Tastenkombination.

---

## 4.3 Begrüßung

Beim Öffnen ist im Nachrichtenbereich folgende Bot-Nachricht sichtbar:

> Hallo! Wie kann ich dir weiterhelfen?

Die Nachricht wird in einem weißen Chatblock auf der linken Seite dargestellt.

---

## 4.4 Nachricht schreiben

1. Klicken Sie in das Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“**.
2. Geben Sie Ihre Frage oder Beschreibung ein.
3. Die maximale Länge beträgt **1.800 Zeichen**.
4. Klicken Sie auf die runde Schaltfläche **„➤“**, um die Nachricht abzusenden.

Alternativ kann die Eingabe mit der Eingabetaste abgeschickt werden, sofern das verwendete Formular den üblichen Standardbehaviour von Enter im Eingabefeld unterstützt. Diese Tastaturfunktion ist im sichtbaren Ausschnitt **nicht eindeutig geprüft**, da der abschließende Formularcode fehlt.

### Eingabevalidierung

Das Eingabefeld ist als `required` gekennzeichnet. Eine leere Nachricht kann daher vom Browser abgewiesen werden.

Weitere geprüfte Regeln, etwa eine Mindestlänge, sind im sichtbaren Quellcode nicht erkennbar.

---

## 4.5 Eigene Nachrichten

Eingereichte Nachrichten erscheinen:

- rechts im Chatverlauf;
- in einem hellgrünen Block;
- mit dem eingegebenen Text;
- oberhalb des Eingabefelds.

Der Text wird als normaler Text behandelt und nicht als HTML ausgeführt. Dadurch werden HTML-Elemente aus der Eingabe nicht direkt in der Seite ausgeführt.

---

## 4.6 Bot-Antwort

Während eine Antwort geladen wird, zeigt der Kundenservice eine Statusanzeige mit drei animierten Punkten an. Für Screenreader ist sie mit **„Kundenservice antwortet“** beschriftet.

Anschließend wird die Antwort im Chatverlauf dargestellt. Unterstützt sind laut Code:

- Absätze
- Überschriften der Ebenen 1 bis 4
- fett und kursiv
- durchgestrichener Text
- ungeordnete und geordnete Listen
- Inline-Code
- mehrzeilige Codeblöcke
- Zitate
- Tabellen
- Links
- horizontale Linien

Die Darstellung wird automatisch an die verfügbare Breite angepasst. Bei breiten Tabellen ist ein horizontal scrollbarer Bereich vorgesehen.

---

## 4.7 Links in Antworten

Links in Bot-Antworten öffnen sich in einem neuen Browser-Tab.

Im Quellcode sind nur HTTP- und HTTPS-Links zugelassen. Andere Protokolle, beispielsweise `javascript:`, werden nicht als Link übernommen.

Zusätzlich gelten für neu geöffnete Links die Attribute `noopener` und `noreferrer`. Dadurch soll verhindert werden, dass die neue Seite auf das Originalfenster zugreifen kann beziehungsweise unnötige Verweisdaten erhält.

---

## 4.8 Chat schließen

1. Öffnen Sie den Kundenservice über die Schaltfläche **„💬“**, falls er noch geschlossen ist.
2. Klicken Sie oben rechts im Chatfenster auf **„×“**.
3. Das Chatfenster wird ausgeblendet.

Der zuletzt angezeigte Chatverlauf bleibt im Quellcode erhalten. Beim erneuten Öffnen wird er daher voraussichtlich erneut dargestellt. Die genaue Behandlung der Chat-Historie – insbesondere deren Übertragung an den KI-Dienst – ist in den vorliegenden Auszügen **nicht eindeutig vollständig erkennbar**.

---

# 5. Darstellung und Bedienbarkeit

## 5.1 Helles und dunkles Design

Die Website besitzt zwei farbliche Hauptzustände:

### Helles Design

- hellgrauer Seitenhintergrund
- weiße Karten und Navigationsleiste
- dunkle Texte
- graue Sekundärtexte
- orange Kennzahlen

### Dunkles Design

- sehr dunkler Seitenhintergrund
- dunkelblaue bis schwarze Karten
- helle Texte
- hellere graue Sekundärtexte
- weiterhin orange hervorgehobene Kennzahlen

Der Wechsel wird über die Klasse `.dark` gesteuert.

## 5.2 Mobile Darstellung

Für schmale Bildschirme bis 480 Pixel Breite gelten besondere Regeln:

- Die Chat-Schaltfläche sitzt näher am rechten und unteren Bildschirmrand.
- Das Chatfenster nimmt fast die gesamte Breite ein.
- Die Höhe wird an die verfügbare Bildschirmhöhe angepasst.
- Der Abstand zwischen Nachrichten wird reduziert.

Die Dashboard-Karten passen sich dank des automatischen Rasters automatisch an die verfügbare Breite an.

## 5.3 Reduzierte Bewegung

Wenn im Betriebssystem beziehungsweise Browser die Option „Bewegung reduzieren“ aktiviert ist, werden folgende Animationen deaktiviert:

- Einblenden des Chatfensters
- Bewegung der drei Typing-Punkte
- Übergangseffekt der Chat-Schaltfläche

---

# 6. Typische Probleme und Fehlerbehebung

## 6.1 Der Kundenservice lässt sich nicht öffnen

### Prüfen

1. Kontrollieren Sie, ob die grüne Schaltfläche **„💬“** sichtbar ist.
2. Klicken Sie direkt auf das Symbol.
3. Falls eine Erweiterung die Seite überlagert, deaktivieren Sie diese testweise.
4. Laden Sie die Seite neu.

### Mögliche Ursache

Eine Überlagerung durch Browser-Erweiterungen, Inhalte anderer Seitenelemente oder eine blockierte Ausführung des JavaScripts ist möglich. Ob eine konkrete Fehlermeldung erzeugt wird, ist im sichtbaren Quellcode **nicht eindeutig erkennbar**.

---

## 6.2 Das Chatfenster öffnet sich, aber es erscheint keine Antwort

### Prüfen

1. Stellen Sie sicher, dass Ihre Nachricht nicht leer ist.
2. Versuchen Sie eine kürzere Nachricht.
3. Prüfen Sie die Internetverbindung.
4. Laden Sie die Seite neu und senden Sie die Frage erneut.
5. Öffnen Sie die Entwicklerwerkzeuge des Browsers, um den Status der Anfrage an den externen Supportdienst zu prüfen.

### Mögliche Ursache

Der externe KI-Dienst ist nicht erreichbar, antwortet langsam oder lehnt die Anfrage ab. Die konkrete technische Fehlerbehandlung ist im vorliegenden JavaScript-Auszug nicht vollständig erkennbar.

---

## 6.3 Eine Nachricht wird nicht gesendet

### Prüfen

1. Klicken Sie in das Eingabefeld.
2. Schreiben Sie mindestens ein Zeichen.
3. Ent
