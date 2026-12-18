<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-WEBcam -->
<!-- source-files: ["Live-WEBcam/index.html"] -->

# Live-WEBcam – Support-Dokumentation

**Website:** Live-WEBcam (Seitentitel laut Quellcode: „lamacOs — Live Kamera")
**Vermuteter Zweck:** Eine Web-Oberfläche, über die eine Live-Kamera (Webcam) im Browser verbunden, angezeigt und über einen angezeigten Zugangscode geteilt werden kann. Die Seite wirbt mit einem orangefarbenen Akzent, einem dunklen Videobereich, einem hellen/dunklen Farbschema und einem eingebauten KI-Chat.
**Quellcode-Pfad:** `Live-WEBcam` (Datei: `Live-WEBcam/index.html`)
**Erstellt am:** 30. Januar 2026

> **Hinweis zur Quellcode-Lage:** Die übermittelte Datei ist nur teilweise lesbar. Die CSS-Regeln, der Kopfbereich sowie der vollständige lamacHub-Chat-Widget sind analysierbar; der eigentliche Seiten-Body (Überschriften, Buttons, Skriptlogik für Kamera- und Code-Generierung) wurde in der Übermittlung durch einen nicht lesbaren RTF-Block ersetzt. Alle Aussagen zu diesen Teilen sind unten ausdrücklich als **„Im Quellcode nicht eindeutig erkennbar"** gekennzeichnet.

---

## 1. Wofür ist die Seite da?

Bestätigt im Quellcode:

* Ein **fest oben klebender Navigationsbereich** (`.navbar`) mit Logo-Bild (`.navbar-logo`), Seitentitel (`.navbar-title`) und einem Umschalter für das Farbschema (`.theme-toggle`).
* Ein **zentraler Inhaltsbereich** (`.container`) mit max. 1200 px Breite, in dem wechselnde Abschnitte (`.section` / `.section.active`) per Einblend-Animation dargestellt werden. Es existiert also mindestens eine Startansicht mit Auswahlbuttons und eine Ansicht mit Live-Video.
* Ein **Videobereich** (`.video-card`) mit einem HTML5-`<video>`-Element, schwarzem Hintergrund und Mindesthöhe von 200 px.
* Ein **Code-Anzeige-Bereich** (`.code-display`) mit großer, weit gesperrter Monospace-Überschrift in Akzentfarbe – ein Signal, dass ein Verbindungs-/Zugangscode für die Kamera angezeigt wird.
* Ein **Eingabefeld** (`.input`) für eine Eingabe; per CSS werden die Zeichen automatisch **Großbuchstaben** dargestellt (`text-transform: uppercase`), die Buchstabenabstände sind 2 px.
* Ein **Statusbereich** (`.status`) mit drei erkennbaren Zuständen: `connecting` (gelb), `connected` (grün), `error` (rot, mit rotem linken Rand).
* Ein Bereich mit **Steuerbuttons** (`.control-buttons`, senkrecht angeordnet).
* Ein **Fußbereich** (`.footer`) mit zentriertem, gedämpftem Text.
* Ein **KI-Chat-Widget „lamacHub Kundenservice"** mit eigenem Support-Chat.

Nicht eindeutig erkennbar (nicht behaupten): konkrete Button-Beschriftungen, ob die Seite über WebRTC, WebSocket oder einen Dienst streamt, ob Aufnahme/Ausgabe/Screenshot möglich ist, ob es Benutzerkonten oder Preise gibt, und ob eine Authentifizierung stattfindet.

---

## 2. Voraussetzungen

| Voraussetzung | Belegt? |
|---|---|
| Moderner Browser (Chrome, Edge, Firefox, Safari) | Vermutung – die Seite nutzt CSS-Variablen, Flexbox, `backdrop-filter`, `dvh` und moderne JS-Syntax |
| Erlaubnis für Kamera und Mikrofon | Sehr wahrscheinlich (Live-Kamera-Funktion), aber die konkrete `getUserMedia`-Anfrage ist im übermittelten Quellcode nicht sichtbar |
| HTTPS oder `localhost` | Standardanforderung der Browser für Kamerazugriff – im Quellcode nicht geprüft |
| JavaScript aktiviert | Ja – Chat-Widget und Seitenlogik sind JS-basiert |
| Internetverbindung | Für das Chat-Widget zwingend (externer Worker-Endpunkt); für die Kamerafunktion im Quellcode nicht eindeutig erkennbar |

---

## 3. Die sichtbaren Bereiche der Seite

### 3.1 Navigationsleiste (oben, bleibt beim Scrollen stehen)

Von links nach rechts:

1. **Logo** – quadratisches Bild mit abgerundeten Ecken (36 × 36 px).
2. **Seitentitel** – fett gesetzt, 16 px. Der sichtbare Textwert ist im übermittelten Quellcode nicht eindeutig erkennbar.
3. **Farbschema-Umschalter** (`.theme-toggle`) – Schaltfläche mit Rahmen und einem Symbol-/Text-Inhalt. Ein Klick wechselt zwischen hellem und dunklem Farbschema; das Farbschema wird über das Attribut `data-theme` am Wurzelelement gesteuert und per CSS-Variablen (`--bg`, `--text`, `--card-bg`, `--border` usw.) auf alle Bereiche angewendet. Der Wechsel wird mit einer 0,3-Sekunden-Übergangsanimation begleitet.

> Ob die gewählte Einstellung dauerhaft gespeichert wird (z. B. im `localStorage`), ist **im Quellcode nicht eindeutig erkennbar**.

### 3.2 Startbereich mit Auswahlbuttons

Der Startbereich nutzt `.button-group` (vertikal gestapelte Buttons, mind. 300 px breit) mit `.btn` (orange, weißer Text, abgerundet, mit Schatten-Effekt beim Überfahren) und `.btn-secondary` (transparent, nur Rahmen).

Zwei bzw. mehrere Schaltflächen sind wahrscheinlich, da die `.section`-Struktur mehrere aktive Zustände erlaubt. **Die genauen Beschriftungen der Schaltflächen sind im übermittelten Quellcode nicht eindeutig erkennbar.**

### 3.3 Live-Video-Bereich

* Videokarte mit weißem bzw. dunkelgrauem Hintergrund, 16 px Eckenradius, Schlagschatten.
* Das `<video>`-Element füllt die Breite der Karte, darunter schwarze Fläche, solange kein Bild läuft.
* Der Videobereich ist auf max. 800 px begrenzt und zentriert.

### 3.4 Code-Anzeige

* Beschriftender Text (`.code-display p`, gedämpfte Farbe) über einer großen Code-Zeile.
* Die Code-Zeile wird in Monospace mit 3 px Sperrung dargestellt – der Code ist also bewusst gut ablesbar und zum Abtippen gedacht.

**Ob der Code von der Seite selbst erzeugt wird, ob er eine Session-ID ist und ob er eine Zeitbegrenzung hat, ist im Quellcode nicht eindeutig erkennbar.**

### 3.5 Eingabefeld

* Vollbreite, zentrierter Text, 16 px Innenabstand, 12 px Eckenradius.
* Beim Fokussieren wird der Rahmen orange und ein weicher orange Ring angezeigt.
* Anzeige in Großbuchstaben, Buchstabenabstand 2 px.
* **Zweck des Eingabefelds (z. B. Code-Eingabe zum Verbinden) ist im Quellcode nicht eindeutig erkennbar.**

### 3.6 Statusanzeige

Drei definierte Zustände sind bestätigt:

| CSS-Klasse | Bedeutung (abgeleitet) | Farbe |
|---|---|---|
| `.status.connecting` | Verbindung wird hergestellt | gelb (#f59e0b) |
| `.status.connected` | Verbindung erfolgreich | grün (#10b981) |
| `.status.error` | Fehler aufgetreten | rot (#ef4444), roter Rand links |

Die Statusbox ist linksbündig, hat einen orangefarbenen Rand links und steht unterhalb des Eingabefelds.

### 3.7 Steuerbuttons

Ein vertikaler Stapel von Buttons unterhalb des Videobereichs. Welche Funktionen (z. B. Mikrofon, Aufnahme, Verbindung trennen) vorhanden sind, ist **im Quellcode nicht eindeutig erkennbar**. Deaktivierte Buttons (`.btn:disabled`) werden mit reduzierter Deckkraft und „nicht erlaubt"-Cursor dargestellt.

### 3.8 Fußbereich

Zentrierter, kleiner, gedämpfter Text auf Karten-Hintergrund, mit Trennlinie nach oben. Der konkrete Inhalt ist **im übermittelten Quellcode nicht eindeutig erkennbar**.

### 3.9 lamacHub-Kundenservice-Chat

Vollständig analysierbar:

* **Öffnen-Button**: runder grüner Knopf (60 × 60 px) rechts unten, mit „💬"-Symbol, feste Position, `aria-label="Kundensupport öffnen"`.
* **Chatfenster**: max. 390 px breit bzw. Viewportbreite minus 32 px, max. 570 px hoch, rechts unten über dem Knopf positioniert, mit Rahmen, 18 px Eckenradius und Schatten.
* **Kopfzeile**: grüner Balken mit „**lamacHub Kundenservice**" und Untertitel „**KI-gestützter Support**"; rechts ein Schließen-Knopf („×", `aria-label="Chat schließen"`).
* **Nachrichtenbereich**: scrollbar; Bot-Nachrichten links in Weiß, eigene Nachrichten rechts in hellgrün. Der Bereich ist mit `aria-live="polite"` versehen, damit Screenreader neue Antworten vorlesen.
* **Eingabezeile**: Feld mit Platzhalter „Nachricht schreiben 📝", maximal 1800 Zeichen, `required` (darf also nicht leer sein), plus runder Sende-Knopf („➤", `aria-label="Nachricht senden"`).
* **Darstellung**: Antworten werden als Markdown formatiert (Überschriften, Listen, Tabellen, Codeblöcke, Links, Zitate, Linien). Der Text der Antwort wird vor der HTML-Erzeugung escaped, die Umwandlung in HTML erfolgt kontrolliert über `renderMarkdown`.
* **Wartender Zustand**: Während der Antwort wird eine animierte Drei-Punkte-Anzeige („Tipp-Anzeige") eingeblendet; der Sende-Knopf ist in dieser Zeit deaktiviert (Variable `busy`).
* **Unterstützung für reduzierte Bewegung**: Bei `prefers-reduced-motion` werden Animationen abgeschaltet.

---

## 4. Bedienung Schritt für Schritt

### 4.1 Live-Kamera starten

1. Seite öffnen; die Navigationsleiste oben bleibt beim Scrollen stehen.
2. Im Startbereich die gewünschte Schaltfläche anklicken. *Welche Beschriftung die Startschaltfläche trägt, ist im Quellcode nicht eindeutig erkennbar – sie ist die orange hervorgehobene erste Schaltfläche der vertikalen Button-Gruppe.*
3. Der Browser fragt nach Erlaubnis für Kamera (und ggf. Mikrofon). Erlauben.
4. Beim Herstellen der Verbindung wechselt die Statusanzeige von „connecting“-Zustand (gelb) auf „connected“-Zustand (grün); die Farbe des Statusbereichs ist das deutlichste sichtbare Signal.
5. Das Videobild erscheint in der Videokarte; unterhalb steht der angezeigte Code im Code-Feld.

### 4.2 Code weitergeben oder eingeben

1. Den im Code-Feld angezeigten Code ablesen oder abtippen (er wird bewusst in Monospace und mit Sperrung dargestellt).
2. Bei einem zweiten Gerät: das Eingabefeld anklicken, den Code eintippen. Die Eingabe erscheint automatisch in Großbuchstaben – **Achtung: Die Umwandlung ist rein visuell (CSS). Ob der Code tatsächlich case-insensitiv verarbeitet wird, ist im Quellcode nicht eindeutig erkennbar.**
3. Enter drücken oder den Sende-Knopf der Status-/Steuerbereichs bedienen, um die Verbindung zu bestätigen.
4. Die Statusanzeige signalisiert Erfolg (grün) oder Fehler (rot).

### 4.3 Verbindung steuern

1. Die Schaltflächen im Bereich unterhalb des Videos (`.control-buttons`) nutzen.
2. Jederzeit über die Statusanzeige prüfen, in welchem Zustand sich die Verbindung befindet.

### 4.4 Farbschema wechseln

1. Den Umschalter oben rechts in der Navigationsleiste anklicken.
2. Die gesamte Seite wechselt zwischen hellem und dunklem Design (Hintergrund, Text, Karten, Rahmen).

### 4.5 Support-Chat nutzen

1. Den grünen „💬"-Knopf rechts unten anklicken.
2. Die Frage in das Feld „Nachricht schreiben 📝" eingeben und mit „➤" oder Enter senden.
3. Während die Antwort geladen wird, erscheint die Tipp-Anzeige; danach scrollt das Fenster automatisch ans Ende.
4. Mit „×" oben rechts im Chatkopf wird das Fenster geschlossen und der Knopf rechts unten wieder sichtbar.

---

## 5. Eingaben und Ausgaben

**Eingaben**

| Eingabe | Ort | Format | Wirkung |
|---|---|---|---|
| Code / Kennung | zentrale Eingabe | Großbuchstaben-Anzeige, zentriert | Verbindungsvers
