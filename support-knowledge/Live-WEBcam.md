<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-WEBcam -->
<!-- source-files: ["Live-WEBcam/index.html"] -->

# Live-WEBcam — Support-Dokumentation

**Website:** Live-WEBcam (Seitentitel laut Quellcode: „lamacOs — Live Kamera")
**Vermuteter Zweck:** Single-Page-Weboberfläche, über die eine Live-Kamera (Webcam) verbunden und angezeigt wird — mit Verbindungscode-Eingabe, Statusanzeige und eingebautem KI-Support-Chat.
**Quellcode-Pfad:** `Live-WEBcam/index.html`
**Datum der Erstellung:** 09.06.2025
**Grundlage:** Auszug aus `index.html` (CSS und Teil des HTML/JavaScript; Datei im Auszug gekürzt)

> **Wichtiger Hinweis zur Quellcode-Basis:** Der bereitgestellte Auszug ist gekürzt und enthält in Teilen unlesbare bzw. im RTF-Format eingebettete Markups (`{\rtf1\ansi...}`). Aussagen zu nicht sichtbaren Bereichen sind daher als **„Im Quellcode nicht eindeutig erkennbar“** gekennzeichnet.

---

## 1. Überblick

Die Seite ist eine klassische, in sich geschlossene HTML-Datei ohne erkennbare Build-Schritte. Sie besteht aus:

| Bereich | Bestätigt im Quellcode |
|---|---|
| Sticky-Navigationsleiste mit Logo, Titel und Theme-Umschalter | Ja |
| Zentraler Inhaltsbereich mit wechselnden Abschnitten (`.section` / `.section.active`) | Ja |
| Videokarte mit HTML5-`<video>`-Element | Ja |
| Anzeige eines Verbindungscodes (`.code-display`) | Ja (Inhalt/ID nicht sichtbar) |
| Eingabefeld für Code (Großbuchstaben-Erzwingung) | Ja (Beschriftung nicht sichtbar) |
- Statusanzeige mit drei Zuständen (`connecting`, `connected`, `error`) | Ja |
| Schaltflächenbereich (`.control-buttons`, `.btn`, `.btn-secondary`) | Ja (Beschriftungen nicht sichtbar) |
| Footer | Ja (Text nicht sichtbar) |
| KI-Support-Chat „lamacHub Kundenservice“ | Ja |
| Helles/Dunkles Farbschema über `data-theme` | Ja |
| Interne Navigations-Buttons (Menüpunkte, Sprachumschaltung, Login) | **Im Quellcode nicht eindeutig erkennbar** |

---

## 2. Voraussetzungen

1. **Aktueller Browser** mit Unterstützung für CSS Custom Properties, Flexbox und `data-theme`-Attributeing — alle modernen Browser (ab ca. 2021) erfüllen das.
2. **Internetzugang**: Die Seite lädt die Schriftart „Inter“ von `fonts.googleapis.com` nach. Fehlt der Internetzugang, wird ersatzweise eine Systemschrift verwendet — die Seite bleibt funktionsfähig.
3. **Kamera- bzw. WebRTC-Berechtigung**: Der Quellcode enthält ein `<video>`-Element und Statuszustände wie „connecting/connected/error“, was auf eine Kamera- oder Peer-Verbindung hindeutet. Ob die Seite Zugriff auf die lokale Webcam anfordert oder sich mit einem externen Gerät/Raum verbindet, ist **im Quellcode nicht eindeutig erkennbar**.
4. **Mikrofon-/Kamerarechte im Browser** müssen ggf. im Browserdialog bestätigt werden.
5. Für den Support-Chat wird eine externe KI-Backend-Adresse kontaktiert (siehe Abschnitt 9). Ohne erreichbares Backend antwortet der Chat nicht.

---

## 3. Sichtbare Bereiche im Detail

### 3.1 Navigationsleiste

- **Links:** rundes 36 × 36 px großes Logo (Bilddatei-Pfad im Auszug nicht sichtbar) und die Titelzeile (Navbar-Titel). Der sichtbare Seitentitel lautet **„lamacOs — Live Kamera“**; die kurze Navbar-Beschriftung ist im Auszug nicht lesbar.
- **Rechts:** ein **Theme-Umschalter** (`.theme-toggle`) mit Emoji-Zeichen. Er wechselt zwischen hellem und dunklem Farbschema.
- Die Leiste bleibt beim Scrollen oben stehen (`position: sticky`), ist halbtransparent und weich verschwommen (`backdrop-filter: blur`).
- Weitere Navigationspunkte, Suche oder Anmeldung: **im Quellcode nicht eindeutig erkennbar**.

### 3.2 Hauptnavigationsbuttons

Im zentralen Bereich existiert eine `.button-group` mit mindestens zwei Schaltflächen:

- eine **Hauptschaltfläche** (`.btn`, Akzentfarbe `#ff7a00`, weiße Schrift), die beim Überfahren nach oben wandert und einen Schatten erhält,
- eine **Nebenschaltfläche** (`.btn-secondary`, transparent mit Rahmen).

Die konkreten Beschriftungen der Schaltflächen sind im gekürzten Auszug **nicht sichtbar**; sie werden daher hier bewusst nicht benannt.

### 3.3 Videobereich

- `.video-card`: Karte mit Rahmen, abgerundeten Ecken und Schatten.
- Darin ein `<video>`-Element, das über die gesamte Kartenbreite gestreckt wird, schwarzen Hintergrund und eine Mindesthöhe von 200 px hat.
- Die Quelle des Streams (z. B. RTMP/HLS/WebRTC) ist im Auszug **nicht eindeutig erkennbar**.

### 3.4 Code-Anzeige

- `.code-display` ist ein hervorgehobener Kasten mit orangefarbenem Verlauf und orangefarbenem Rahmen.
- Inhalt: eine kleine graue Zeile (`<p>`) und darunter eine große Zeile in Monospace-Schrift mit weicher Zeichensperre (Letterspacing) — optisch ein **Verbindungs-/Raumcode**.
- Die beiden Texte selbst sind im Auszug nicht lesbar.

### 3.5 Eingabefeld

- Ein einzelnes Textfeld, das per CSS automatisch in **Großbuchstaben** umgewandelt wird (`text-transform: uppercase`), zentriert ist und weit gesperrte Zeichen nutzt (`letter-spacing: 2px`) — typisch für die Eingabe eines Codes.
- Beim Fokus erhält das Feld einen orangefarbenen Rand mit weichem Leuchteffekt.
- Ein Platzhalter-Text oder ein sichtbares Label ist im Auszug **nicht sichtbar**.

### 3.6 Statusanzeige

- Kasten mit orangefarbenem linken Rand, der Text ist linksbündig.
- Drei farbige Zustände sind im CSS definiert:
  - `connecting` — bernstein/orange (Verbindung wird aufgebaut),
  - `connected` — grün (Verbindung steht),
  - `error` — rot (Fehlerfall; auch der linke Rand wird rot).
- Der konkrete Text der Statusmeldungen ist im Auszug nicht sichtbar.

### 3.7 Steuerschaltflächen

- `.control-buttons`: senkrechte Anordnung der Aktionsschaltflächen (`.btn` / `.btn-secondary`), unterhalb des Videobereichs.
- Deaktivierte Schaltflächen werden mit reduzierter Deckkraft dargestellt und sind nicht anklickbar (`.btn:disabled`).
- Anzahl und Beschriftung der Schaltflächen sind im Auszug **nicht eindeutig erkennbar**.

### 3.8 Footer

- Eigener Bereich am Seitenende mit Rahmen oben, mittiger Ausrichtung und kleinerer grauer Schrift.
- Der Footer-Text ist im Auszug nicht lesbar.

---

## 4. Bedienung Schritt für Schritt

### 4.1 Seite öffnen und Kamera ansehen

1. Seite `Live-WEBcam/index.html` im Browser öffnen (oder die veröffentlichte Adresse aufrufen).
2. Die Navigationsleiste bleibt sichtbar; der zentrale Bereich zeigt den aktiven Abschnitt.
3. Ist das Video schwarz, liegt noch keine erfolgreiche Verbindung vor — beachten Sie die Statusanzeige unterhalb des Videos.

### 4.2 Verbindung herstellen

1. Den in der Code-Anzeige (`.code-display`) angezeigten Code ablesen.
2. Den Code in das Eingabefeld eintippen. Beachten Sie: Die Eingabe wird automatisch in Großbuchstaben umgewandelt — Kleinbuchstaben sind daher unproblematisch.
3. Die Eingabetaste drücken, um die verbindende Schaltfläche auszulösen.
4. Die Statusanzeige beobachten:
   - **orange** = Verbindung wird aufgebaut,
   - **grün** = Verbindung erfolgreich,
   - **rot** = Fehler (siehe Abschnitt 7).

*Der genaue Ablauf (welche Schaltfläche den Code absendet, ob Enter genügt) ist im gekürzten Auszug **nicht eindeutig erkennbar**.*

### 4.3 Video- und Steuerfunktionen nutzen

1. Sobald die Anzeige grün ist, läuft das Bild im `<video>`-Element.
2. Über die Schaltflächen im Bereich `.control-buttons` lassen sich Aktionen auslösen (z. B. Mikrofon stummschalten, Aufnahme starten, Verbindung beenden). Die Namen der Schaltflächen sind im Auszug nicht sichtbar.
3. Während laufender Aktionen können Schaltflächen deaktiviert sein (grau). Warten Sie, bis sie wieder aktiv werden.

### 4.4 Hell/Dunkel umschalten

1. Klicken Sie auf den Theme-Umschalter rechts oben in der Navigationsleiste.
2. Hintergrund, Text, Karten und Rahmen wechseln zwischen hellem und dunklem Schema; die Umschaltung erfolgt weich animiert.
3. Die Einstellung wird für die Dauer der Sitzung gespeichert — **eine dauerhafte Speicherung über einen Seiten-Neuladung hinweg ist im Quellcode nicht eindeutig erkennbar** (es ist kein `localStorage`-Einsatz sichtbar).

---

## 5. Eingaben und Ausgaben (Übersicht)

| Element | Eingabe | Ausgabe / Reaktion |
|---|---|---|
| Theme-Umschalter | Klick | Farbschema hell/dunkel |
| Code-Eingabefeld | Text (wird zu Großbuchstaben) | Wert wird an die Verbindungslogik übergeben |
| Verbindungsschaltfläche | Klick | Status wechselt zu `connecting` → `connected` oder `error` |
| Videokarte | — | Live-Bild im `<video>`-Element |
| Code-Anzeige | — | großer Code in Monospace |
| Steuerbuttons | Klick | Aktion auf der laufenden Sitzung; ggf. deaktiviert während der Verarbeitung |
| Support-Chat-Eingabe | Text, max. 1800 Zeichen, Pflichtfeld | Nutzernachricht erscheint im Chat, KI-Antwort folgt |

---

## 6. Der KI-Support-Chat „lamacHub Kundenservice“

### 6.1 Funktionsumfang (bestätigt)

- Ein runder grüner Button („💬“) ist **rechts unten** fest positioniert und immer sichtbar (`z-index: 99999`).
- Ein Klick darauf öffnet das Chat-Fenster (max. ca. 390 × 570 px, auf kleinen Bildschirmen randlos über die volle Breite).
- Kopfzeile: „**lamacHub Kundenservice**“ mit Untertitel „**KI-gestützter Support**“ und einem Schließen-Button („×“).
- Das Fenster enthält eine **Begrüßung**: „Hallo! Wie kann ich dir weiterhelfen?“
- Eingabefeld mit Platzhalter **„Nachricht schreiben“**, maximal **1800 Zeichen**, Pflichtfeld, kein automatisches Ausfüllen (Autocomplete aus).
- Senden per Enter oder über den runden Pfeil-Button.
- Während die Antwort erzeugt wird, erscheint eine animierte Tipp-Anzeige (drei Punkte); der Senden-Button ist in dieser Zeit deaktiviert.
- Antworten werden als Markdown formatiert (Überschriften, Listen, Tabellen, Codeblöcke, Links, Zitate).
- Unter 480 px Breite wird das Fenster an den unteren Bildschirmrand angepasst.
- Bei aktivierten Systemeinstellungen „Bewegung reduzieren“ werden Animationen ab
