<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-World -->
<!-- source-files: ["Live-World/index.html"] -->

# Live-World – Support-Dokumentation

**Vermuteter Zweck:** Dashboard-Ansicht mit Kennzahlen sowie integrierter KI-Kundenservice-Chat  
**Quellcode-Pfad:** `Live-World/index.html`  
**Datum der Erstellung:** 8. März 2025

> **Hinweis zur Quellcode-Analyse:** Der bereitgestellte Auszug aus `Live-World/index.html` ist gekürzt. Die vollständige Seitenstruktur und das Ende des JavaScripts liegen daher nicht vor. Funktionen, die aus dem sichtbaren Teil eindeutig hervorgehen, sind als **bestätigt** gekennzeichnet. Annahmen werden ausdrücklich als **begründete Vermutung** oder **im Quellcode nicht eindeutig erkennbar** bezeichnet.

---

## 1. Überblick

Bei **Live-World** handelt es sich um eine responsive Weboberfläche im Stil eines modernen Dashboards.

Im Quellcode sind folgende Bestandteile erkennbar:

- eine feste Navigationsleiste am oberen Seitenrand,
- ein Bereich für ein Logo und einen Website-Namen,
- eine Schaltfläche zum Umschalten zwischen einem hellen und einem dunklen Farbschema,
- ein Dashboard mit mehreren Kennzahlenkarten,
- ein integrierter Kundenservice-Chat mit dem sichtbaren Namen **„lamacHub Kundenservice“**,
- eine mobile Darstellung für schmale Bildschirme,
- Unterstützung für reduzierte Bewegungseinstellungen des Betriebssystems.

Die Website verwendet laut HTML-Titel die Bezeichnung **„Live Welt“**, während sie in der Anfrage **„Live-World“** genannt wird. Ob es sich um eine offizielle Umbenennung oder lediglich unterschiedliche Schreibweisen handelt, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die grundlegende Darstellung wird ein aktueller Browser mit Unterstützung für folgende moderne Webfunktionen empfohlen:

- CSS Grid,
- CSS Custom Properties,
- JavaScript,
- `fetch` beziehungsweise vergleichbare Netzwerkfunktionen für den Support-Dienst,
- SVG beziehungsweise ein entsprechendes Bildformat für das Logo.

Die Darstellungsgröße wird automatisch an das Browserfenster angepasst. Dadurch kann die Seite auf Desktop-, Tablet- und Mobilgeräten genutzt werden.

### 2.2 Internetverbindung

Für die Darstellung der Oberfläche ist grundsätzlich keine dauerhafte Internetverbindung erforderlich, sofern die verwendete Schriftart lokal verfügbar ist oder zwischengespeichert wurde.

Für den **lamacHub Kundenservice** wird jedoch ein externer KI-Dienst angesprochen. Für das Senden einer Supportanfrage ist daher eine funktionierende Internetverbindung erforderlich.

### 2.3 Zugangsberechtigungen

Im sichtbaren Quellcode ist **keine Anmeldung**, **kein Benutzerkonto** und **keine Rollen- oder Zugriffsprüfung** erkennbar.

Die gezeigte Dashboard-Seite ist daher nach dem vorliegenden Code grundsätzlich ohne erkennbare Anmeldung erreichbar. Ob zusätzliche Berechtigungen auf Server- oder Hosting-Ebene bestehen, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Navigationsleiste

**Bestätigt:** Die Navigationsleiste ist im Code definiert und wird am oberen Bildschirmrand fest angezeigt. Beim Scrollen bleibt sie sichtbar.

Sie enthält optisch:

- links einen Logo-Bereich,
- rechts einen Bereich für die farbliche Umschaltung.

Der sichtbare Text neben dem Logo sowie der genaue Zweck weiterer Navigationseinträge sind im gekürzten Quellcode nicht vollständig erkennbar.

### 3.2 Logo und Seitenname

**Bestätigt:** Für das Logo ist ein 32 × 32 Pixel großes Bild vorgesehen. Der HTML-Seitentitel lautet `Live Welt`.

**Im Quellcode nicht eindeutig erkennbar:**

- die konkrete Bilddatei,
- der vollständig sichtbare Text neben dem Logo,
- ob das Logo anklickbar ist,
- ob dadurch eine Startseite oder ein Dashboard neu geladen wird.

### 3.3 Design-Umschaltung

**Bestätigt:** Eine Schaltfläche mit der CSS-Klasse `toggle` ist vorgesehen. Die Farbdefinitionen enthalten ein helles und ein dunkles Farbschema.

**Vermutung:** Die Schaltfläche wechselt vermutlich zwischen den Modi, indem eine Klasse wie `dark` gesetzt oder entfernt wird.

**Im Quellcode nicht eindeutig erkennbar:**

- die sichtbare Beschriftung der Schaltfläche,
- ob der aktuelle Modus dauerhaft gespeichert wird,
- ob die Einstellung auch für andere Seiten gilt,
- ob die vollständige JavaScript-Implementierung der Umschaltung im gekürzten Teil enthalten ist.

Da die Datenlogik für diese Funktion nicht vollständig vorliegt, sollte die exakte Bedienung als **Aktualisieren der Seite und Klicken auf die sichtbare Design-Schaltfläche** beschrieben werden, sofern diese in der vollständigen Seite sichtbar ist.

### 3.4 Dashboard

**Bestätigt:** Das Dashboard verwendet ein responsives Raster. Es wird zentriert dargestellt und erhält innen sowie zwischen den Karten Abstand.

Vorgesehen sind:

- Karten mit einer kurzen Beschriftung,
- einer hervorgehobenen Zahl,
- einem hellen oder dunklen Kartenhintergrund,
- einem abgerundeten Rahmen,
- einer leichten Anhebung der Karte beim Überfahren mit der Maus.

**Vermutung:** Die Karten dienen als Kennzahlen- oder Statistikübersicht. Die im Quellcode vorhandenen CSS-Klassen `label` und `number` unterstützen diese Annahme.

**Im Quellcode nicht eindeutig erkennbar:**

- die tatsächlich angezeigten Kennzahlen,
- deren aktuelle Werte,
- die Einheiten,
- die Datenquelle,
- ob die Werte statisch, aus einer API oder live berechnet werden,
- ob Karten anklickbar sind oder Detailansichten öffnen,
- ob Aktualisierungs- oder Filterfunktionen vorhanden sind.

Die tatsächliche Body-Struktur liegt im gekürzten Auszug nicht vollständig vor. Die sichtbaren Dashboard-Inhalte sollten daher nicht weiter beschrieben werden, als sie aus dem CSS hervorgehen.

### 3.5 Integrierter Kundenservice

**Bestätigt:** Unten rechts auf der Seite befindet sich eine feste runde Schaltfläche mit dem Symbol **💬**. Sie besitzt die screenreaderbezogene Beschriftung **„Kundensupport öffnen“**.

Nach einem Klick wird ein Chat-Fenster mit folgenden Bereichen angezeigt:

- Kopfzeile mit **„lamacHub Kundenservice“**,
- Unterzeile **„KI-gestützter Support“**,
- Schaltfläche **„×“** zum Schließen des Chats,
- Nachrichtenbereich,
- Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“**,
- runde Senden-Schaltfläche mit dem Symbol **➤**.

---

## 4. Bedienung des Kundenservice-Chats

### 4.1 Chat öffnen

1. Öffnen Sie die Website **Live-World**.
2. Suchen Sie unten rechts die grüne runde Schaltfläche mit dem Symbol **💬**.
3. Klicken Sie auf diese Schaltfläche.
4. Das Fenster **„lamacHub Kundenservice“** öffnet sich oberhalb der Schaltfläche.
5. Im Chat erscheint die Begrüßung **„Hallo! Wie kann ich dir weiterhelfen?“**.

### 4.2 Eine Nachricht senden

1. Tippen Sie Ihre Frage in das Feld **„Nachricht schreiben …“**.
2. Die Eingabe ist auf **1.800 Zeichen** begrenzt.
3. Klicken Sie auf die runde Schaltfläche mit **➤**, oder drücken Sie die Eingabetaste, sofern das Formular den Standardversand unterstützt.
4. Ihre Nachricht erscheint rechts in einem hellgrünen Feld.
5. Während die Antwort vorbereitet wird, ist der Senden-Bereich deaktiviert und eine Tipp-Anzeige erscheint.
6. Nach Eingang der Antwort wird die Antwort als Chatnachricht dargestellt.
7. Das Chatfenster scrollt automatisch zum Ende der Unterhaltung.

### 4.3 Chat schließen

1. Klicken Sie oben rechts im Chatfenster auf **„×“**.
2. Das Chatfenster wird ausgeblendet.
3. Der bereits eingegebene Text bleibt im Eingabefeld sichtbar.
4. Die Unterhaltung kann über **💬** erneut geöffnet werden.

**Hinweis:** Der Quellcode enthält keine sichtbare Schaltfläche zum Löschen oder vollständigen Zurücksetzen des Chatverlaufs.

### 4.4 UnterstützteDarstellung in Antworten

Der Kundenservice kann Antworten in verschiedenen Formaten darstellen:

- Überschriften der Ebenen 1 bis 4,
- Absätze,
- fett und kursiv gesetzte Textteile,
- durchgestrichene Textteile,
- nummerierte und unnummerierte Listen,
- Inline-Code,
- mehrzeilige Codeblöcke,
- Zitate,
- Tabellen,
- Trennlinien,
- HTTP- und HTTPS-Links.

Eingebettete Links öffnen sich in einem neuen Browser-Tab. Der Quellcode setzt dabei `rel="noopener noreferrer"`, um einen direkten Zugriff des neuen Tabs auf das Ausgangsfenster zu vermindern.

### 4.5 Verhalten auf Mobilgeräten

Auf Bildschirmen mit höchstens 480 Pixeln Breite:

- befindet sich die Chat-Schaltfläche näher am unteren rechten Rand,
- nutzt das Chatfenster fast die gesamte Bildschirmbreite,
- wird die Höhe an den verfügbaren Viewport angepasst,
- reduzieren sich die Abstände innerhalb des Nachrichtenbereichs.

---

## 5. Typische Probleme und Fehlerbehebung

### 5.1 Die Chat-Schaltfläche ist nicht sichtbar

1. Scrollen Sie zum unteren rechten Bildschirmrand.
2. Prüfen Sie, ob eine andere Anwendung oder ein Browserfenster die Schaltfläche überdeckt.
3. Verkleinern Sie den Zoomfaktor des Browsers.
4. Laden Sie die Seite neu.
5. Aktualisieren Sie die Website gegebenenfalls auf die neueste Version.

Die Schaltfläche ist im Layout fest positioniert und sollte grundsätzlich auch beim Scrollen sichtbar bleiben.

### 5.2 Der Chat öffnet sich nicht

1. Klicken Sie direkt auf **💬**.
2. Prüfen Sie im Browser, ob JavaScript aktiviert ist.
3. Laden Sie die Seite vollständig neu.
4. Öffnen Sie die Website in einem anderen aktuellen Browser.
5. Falls eine Erweiterung die Seite verändert, testen Sie die Seite in einem privaten Fenster.

**Im Quellcode nicht eindeutig erkennbar:** Eine Fehlermeldung für fehlendes JavaScript oder nicht erreichbare Chat-Dienste ist im sichtbaren Ausschnitt nicht vorhanden.

### 5.3 Eine Nachricht wird nicht gesendet

1. Prüfen Sie, ob das Eingabefeld leer ist. Leere Nachrichten werden vom Formular nicht versendet.
2. Prüfen Sie, ob die Nachricht höchstens 1.800 Zeichen enthält.
3. Klicken Sie auf **➤**.
4. Warten Sie, bis die Tipp-Anzeige verschwindet.
5. Prüfen Sie Ihre Internetverbindung.
6. Laden Sie die Seite neu und versuchen Sie es erneut.

### 5.4 Der Support antwortet nicht

1. Prüfen Sie die Internetverbindung.
2. Warten Sie kurz, da die Tipp-Anzeige eine laufende Anfrage anzeigt.
3. Schließen und öffnen Sie den Chat.
4. Laden Sie die Seite neu und formulieren Sie die Frage.
5. Falls das Problem bestehen bleibt, kann im Quellcode kein konkreter technischer Fehlerkanal genannt werden.

Der Dienst wird über eine externe Worker-Adresse angesprochen. Eine mögliche Störung kann daher sowohl bei der Website als auch beim externen Support-Dienst liegen. Der genaue Fehlerstatus des Dienstes ist **im gekürzten Quellcode nicht eindeutig erkennbar**.

### 5.5 Eine Antwort enthält keine formatierte Tabelle oder Liste

Der Kundenservice interpretiert Antworten als Markdown. Die Darstellung hängt daher von der Form der Antwort ab. Eine Tabelle benötigt beispielsweise eine Kopfzeile und eine Trennzeile mit Bindestrichen.

Wenn eine Antwort nur als einfacher Text erscheint, liegt dies im Quellcode nicht eindeutig erkennbar an einer fehlerhaften Seitendarstellung. Es ist möglich, dass der KI-Dienst in dieser Situation kein entsprechend strukturiertes Markdown erzeugt.

### 5.6 Ein Link funktioniert nicht

1. Prüfen Sie, ob die Adresse mit `http://` oder `https://` beginnt.
2. Andere Protokolle, beispielsweise `javascript:`, werden absichtlich nicht als Links übernommen.
3. Öffnen Sie HTTP- beziehungsweise HTTPS-Links in einem aktuellen Browser.
4. Prüfen Sie zusätzlich, ob eine Firewall, ein Virenschutz oder eine Browser-Erweiterung den externen Zugriff blockiert.

### 5.7 Die Seite erscheint nicht im dunklen Design

1. Klicken Sie auf die sichtbare Design-Schaltfläche in der Navigationsleiste.
2. Warten Sie, bis die Farbübergänge abgeschlossen sind.
3. Falls die Einstellung nicht bleibt, laden Sie die Seite neu.

Eine dauerhafte Speicherung ist im sichtbaren Quellcode nicht eindeutig erkennbar.

---

## 6. Datenschutz und Berechtigungen

### 6.1 Lokale Verarbeitung im Browser

**
