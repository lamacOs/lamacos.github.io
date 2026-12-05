<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-WEBcam -->
<!-- source-files: ["Live-WEBcam/index.html"] -->

# Live-WEBcam — Support-Dokumentation

**Website:** Live-WEBcam (Seitentitel im Code: „lamacOs — Live Kamera“)  
**Vermuteter Zweck:** Die Website dient dazu, eine Live-Kamera bzw. einen Video-Stream im Browser anzuzeigen. Über eine Eingabemaske wird eine Verbindungs- bzw. Stream-Adresse eingetragen; anschließend wird die Verbindung hergestellt und das Live-Bild in einem Videobereich dargestellt. Zusätzlich ist ein KI-gestützter Kundenservice-Chat („lamacHub Kundenservice“) integriert.

**Quellcode-Pfad:** `Live-WEBcam/index.html`  
**Datum der Erstellung:** 14.02.2026  
**Analysestandard:** Der Quellcode liegt nur als Auszug vor (gekürzt). Aussagen sind daher als *bestätigt* (im Code erkennbar) oder *begründet vermutet* (aus CSS/Struktur abgeleitet) gekennzeichnet.

---

## 1. Zielgruppe und Voraussetzungen

### 1.1 Wer die Seite nutzt

Besucherinnen und Besucher, die eine Kamera live im Browser beobachten möchten — z. B. zur Kontrolle eines Raums, einer Baustelle, eines Tieres oder eines weiteren Geräts.

### 1.2 Technische Voraussetzungen

- Ein aktueller Browser (Chrome, Edge, Firefox, Safari — die genauen unterstützten Browser sind im Quellcode **nicht eindeutig erkennbar**, da keine Browser-Erkennung eingebaut ist).
- Eine stabile Internet- oder Netzwerkverbindung.
- Eine gültige Adresse der Kamera bzw. des Streams (das Eingabefeld ist als „code“ beschriftet; das genaue erwartete Format ist **im Quellcode nicht eindeutig erkennbar**).
- Erforderliche Browser-Berechtigungen: Ob die Seite eine Kamera- oder Mikrofon-Freigabe anfragt, ist **im vorliegenden Auszug nicht eindeutig erkennbar** — es ist kein `getUserMedia`-Aufruf sichtbar. Sichtbar ist lediglich ein `<video>`-Element.

---

## 2. Aufbau der Seite (bestätigt)

### 2.1 Navigationsleiste (oben, fixiert beim Scrollen)

- Links: ein Logo-Bildchen (`.navbar-logo`) und der Text **„lamacOs — Live Kamera“** als Seitenüberschrift in der Leiste.
- Rechts: eine Schaltfläche mit dem Zeichen **„◐“** (`.theme-toggle`) zum Umschalten zwischen hellem und dunklem Erscheinungsbild.
- Die Leiste ist halbtransparent, mit weichem Hintergrund-Weichzeichner-Effekt (`backdrop-filter`) und unterer Trennlinie.

**Bedienung:** Klick auf **„◐“** wechselt das Farbschema. Der Wechsel wird über das Attribut `data-theme="dark"` gesteuert; eine dauerhafte Speicherung (z. B. im `localStorage`) ist im sichtbaren Code **nicht erkennbar**. Vermutlich gilt die Einstellung daher nur für die aktuelle Sitzung.

### 2.2 Hauptbereich

Der Inhalt liegt in einem zentrierten Container mit maximaler Breite von 1200 px. Sichtbar sind mehrere gleichartige „Sektionen“, von denen immer nur eine aktiv ist (CSS-Klassen `section` und `section.active`); beim Umschalten erscheint die neue Sektion mit einer kurzen Einblend-Animation.

Aus den CSS-Klassen sind folgende Bereiche erkennbar (die zugehörigen Texte/Beschriftungen sind nur teilweise sichtbar):

| Bereich | Bestätigte Merkmale |
|---|---|
| Start-/Übersichtsbereich | große Überschrift (`h1`), Erklärungstext, Button-Gruppe (`.button-group`, min. 300 px Breite), große orange Schaltfläche `.btn` und eine Variante `.btn-secondary` |
| Eingabebereich | Eingabefeld mit Zentrierung, Großbuchstaben-Umwandlung (`text-transform: uppercase`), Buchstabenabstand, oranges Rahmen-Fokus |
| Code-/Adressenanzeige | hervorgehobener Kasten `.code-display` mit orange Rand und großer, monospacegesetzter Zeichenkette (`h2`) |
| Verbindungsanzeige | Textblock `.status` mit den Zuständen „connecting“, „connected“, „error“ (Farben: orange, grün, rot) |
| Video-/Kamerabereich | Karte `.video-card` mit eingebettetem `<video>`-Element, schwarzer Fläche und mindestens 200 px Höhe |
| Steuerungsbereich | `.control-buttons` mit vertikal angeordneten Schaltflächen |

### 2.3 Fußbereich

Ein Footer mit zentriertem, kleinerem Text in gedämpfter Farbe und oberer Trennlinie.

### 2.4 Kundenservice-Chat (rechts unten, fixiert)

- Rund, grüner Schaltknopf **„💬 2“** mit der Beschriftung „Kundensupport öffnen“ (`aria-label`).
- Beim Öffnen erscheint ein Fenster mit der Kopfzeile **„lamacHub Kundenservice“** und dem Untertitel **„KI-gestützter Support“**.
- Im Fenster: Verlaufsbereich mit Begrüßung „Hallo! Wie kann ich dir weiterhelfen?“, ein Eingabefeld mit dem Platzhalter **„Nachricht schreiben …
