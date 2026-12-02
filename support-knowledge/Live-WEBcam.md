<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-WEBcam -->
<!-- source-files: ["Live-WEBcam/index.html"] -->

# Support-Dokumentation: Live-WEBcam

**Website:** Live-WEBcam
**Vermuteter Zweck:** Single-Page-Weboberfläche, über die eine Live-Kamera (Webcam) bzw. ein Kamerastream angezeigt und mit einem Zugangscode verbunden wird.
**Quellcode-Pfad:** `Live-WEBcam` (Hauptdatei: `Live-WEBcam/index.html`)
**Erstellt am:** 2025-06-01 (Stand der vorliegenden Quellcode-Auszüge)
**Hinweis zur Quellcode-Lage:** Die bereitgestellte Datei ist nur teilweise lesbar; ein großer Teil des Dokument-Bodys sowie der abschließende JavaScript-Block liegen in einer RTF-kodierten bzw. abgeschnittenen Form vor. Alle Aussagen sind daher mit dem jeweiligen Quellcode-Status (bestätigt / Vermutung / nicht erkennbar) gekennzeichnet.

---

## 1. Überblick

Die Seite ist eine einzelne HTML-Datei mit eingebettetem CSS und JavaScript. Sie verwendet eine responsives Layout (max. Breite 1200 px) mit dunkel- und hellen Designvariablen sowie einem fest positionierten KI-Support-Chat, der über einen externen Worker-Endpunkt antwortet.

### 1.1 Technische Eckdaten

| Merkmal | Wert |
|---|---|
| Sprache der Seite | `lang="de"` |
| Seitentitel | `lamacOs — Live Kamera` |
| Schriftart | Inter (geladen von Google Fonts) |
| Layout | Flexbox, zentriert, max. 1200 px |
| Farbschema | Hell (Standard) / Dunkel (`data-theme="dark"`) |
| Video | natives HTML5-`<video>`-Element |
| Ton | Kein sichtbarer Audiokontroll-Button im CSS erkennbar |

---

## 2. Voraussetzungen

**Bestätigt aus dem Quellcode:**

1. Ein aktueller Browser mit Unterstützung für HTML5-`<video>` (Chrome, Edge, Firefox, Safari aktueller Versionen).
2. Eine Webcam bzw. ein Kamerastream, der über eine erreichbare Stream-Adresse (z. B. RTSP/HLS/WebRTC) eingebunden werden kann.
3. Eine stabile Internetverbindung, sofern der Stream nicht lokal erzeugt wird.
4. Für den Support-Chat: Internetverbindung, da die Antworten von einem externen Worker-Endpunkt geladen werden.

**Im Quellcode nicht eindeutig erkennbar:**

- Ob und wie die Berechtigung für die Kamera angefragt wird (z. B. `getUserMedia`) — im sichtbaren CSS/HTML ist kein Hinweis darauf erkennbar.
- Ob der Stream über eine direkte URL, einen WebSocket, eine Signaling-Server-Anbindung oder eine lokale Anwendung (z. B. lamacOs) bezogen wird.
- Welche Server-/Broker-Dienste im Hintergrund benötigt werden.

---

## 3. Sichtbare Bereiche der Seite

### 3.1 Navigationsleiste (oben, fixiert beim Scrollen)

- **Logo**: quadratisches Bild mit abgerundeten Ecken (36 × 36 px) im Bereich `.navbar-logo`.
- **Seitentitel**: Text neben dem Logo (`.navbar-title`, z. B. „Live-WEBcam“ bzw. „lamacOs“).
- **Themen-Schalter** (`.theme-toggle`): Schaltfläche mit einem Symbol (Emoji, z. B. ☀/🌙), mit der Border-Farbe des aktiven Designs. Wechselt zwischen hellem und dunklem Farbschema.
- Die Leiste bleibt beim Scrollen sichtbar (`position: sticky`) und verwendet einen halbtransparenten Hintergrund mit Weichzeichner-Effekt.

> Die Beschriftung des Schalters ist im Quellcode nicht als Text hinterlegt, sondern nur als Icon erkennbar. Im Quellcode nicht eindeutig erkennbar: ob die Wahl gespeichert bleibt (z. B. in `localStorage`).

### 3.2 Start-/Auswahlbereich

Im Quellcode ist ein `.section`-Container-System definiert: Alle Abschnitte sind standardmäßig ausgeblendet (`display: none`) und nur der Abschnitt mit der Klasse `.active` wird angezeigt. Beim Wechsel wird eine kurze Einblende-Animation (`fadeIn`, 0,3 s) ausgeführt.

- Es existiert ein `.button-group` mit orangefarbenen Haupt-Schaltflächen (`.btn`) und mindestens einer Sekundärschaltfläche (`.btn-secondary`, transparent mit Rahmen).
- **Im Quellcode nicht eindeutig erkennbar:** die konkreten sichtbaren Beschriftungen dieser Schaltflächen und die Reihenfolge/Ablauf, da der zugehörige HTML-Body-Abschnitt nicht lesbar vorliegt.

### 3.3 Video-Bereich (`.video-section`)

- Karte (`.video-card`) mit hellem bzw. dunklem Karten-Hintergrund, Rahmen, abgerundeten Ecken und Schatten.
- Darin ein natives `<video>`-Element, das die gesamte Kartenbreite nutzt, schwarzen Hintergrund hat und mindestens 200 px hoch ist.
- **Vermutung (begründet):** Der Stream wird per `src`-Attribut gesetzt, da kein Player-Framework (z. B. hls.js oder Video.js) im Quellcode eingebunden ist. Das ist nicht eindeutig bestätigt, da der relevante HTML-/JS-Abschnitt abgeschnitten ist.

### 3.4 Code-Anzeige (`.code-display`)

- Orange hinterlegter Kasten mit der Überschrift eines Codes.
- Die Code-Ziffern werden in Monospace-Schrift mit erhöhter Buchstabenabstand (Letter-Spacing) dargestellt – typisch für einen Zugangs- oder Verbindungscode.
- **Im Quellcode nicht eindeutig erkennbar:** die konkrete Beschriftung und der Zahlenwert des Codes.

### 3.5 Eingabefeld

- Zentrales Textfeld mit abgerundeten Ecken, orangefarbener Focus-Umrandung, Text in Großbuchstaben (`text-transform: uppercase`) und fixiertem Buchstabenabstand – das Format legt nahe, dass hier ein **Code** eingegeben wird.
- Das Feld ist zentriert, das visuelle Layout ist auf eine Code-Eingabe ausgelegt.

### 3.6 Statusanzeige (`.status`)

- Infobox mit farbigem linken Rand und drei definierten Statuszuständen:
  - `.status.connecting` – orange/gelb (Verbindung wird hergestellt)
  - `.status.connected` – grün (Verbindung erfolgreich)
  - `.status.error` – rot (Fehlerfall)
- Der Text wird linksbündig unter dem jeweiligen Bedienelement angezeigt.

### 3.7 Bedienleiste (`.control-buttons`)

- Eine vertikale Reihe von Schaltflächen unterhalb des Videos, z. B. für Verbinden/Trennen oder Neustart.
- **Im Quellcode nicht eindeutig erkennbar:** Anzahl und Beschriftung der Schaltflächen.

### 3.8 Fußbereich (Footer)

- Eigener Bereich am Seitenende mit Karten-Hintergrund, Obergrenze und zentriertem, smaller gedruckten Text in der gedämpften Textfarbe.

### 3.9 KI-Support-Chat „lamacHub Kundenservice“

Fest positioniert in der rechten unteren Ecke:

- **Runder grüner Auslöseknopf** (`.lamac-ai-open`, 60 × 60 px) mit Chat-Symbol; auf kleinen Bildschirmen leicht nach innen versetzt.
- **Chatfenster** (`.lamac-ai-window`), das sich öffnet und wieder schließen lässt:
  - Kopfzeile mit „**lamacHub Kundenservice**“ und dem Untertitel „KI-gestützter Support“.
  - Schließen-Schaltfläche oben rechts (aria-label „Chat schließen“).
  - Nachrichtenbereich mit der Begrüßung „Hallo! Wie kann ich dir weiterhelfen?“.
  - Eingabefeld mit Platzhalter „Nachricht schreiben …“, max. 1800 Zeichen, Pflichtfeld, keine Autovervollständigung.
  - Runder Senden-Knopf.
- Antworten werden als Markdown formatiert dargestellt (Überschriften, Listen, Tabellen, Codeblöcke, Zitate).
- Während der Antwortberechnung erscheint eine animierte „Tippt“-Anzeige (drei Punkte).
- **Barrierefreiheit:** Nachrichtenbereich mit `aria-live="polite"`, Fenster mit `aria-hidden`, alle Knöpfe mit `aria-label`.
- **Datenschutz:** Die eingegebenen Nachrichten und der Gesprächsverlauf (`history`) werden an einen externen KI-Endpunkt übertragen. Die Adresse des Endpunkts ist im Quellcode hinterlegt und wird hier aus Sicherheitsgründen nicht wiedergegeben. Es handelt sich um eine frei erreichbare Adresse, um keinen geheimen Zugangswert – dennoch sollte die Übertragung personenbezogener Daten vermieden werden.
- **Im Quellcode nicht eindeutig erkennbar:** ob und wie die Konversation serverseitig gespeichert oder protokolliert wird, sowie die konkreten inhaltlichen Antworten des Bots.

> **Redaktioneller Hinweis für den Betreiber:** Der Chat-Code ist in der Datei in RTF-kodierter Form eingebettet (erkennbar an `{rtf1\ansi...`-Blöcken). Damit ist er im Browser **nicht** als ausführbares Markup vorhanden. Der Chat kann so, wie die Datei aktuell vorliegt, nicht funktionieren. Vor dem Livegang sollte der Block in normale HTML-/JavaScript-Syntax überführt werden.

---

## 4. Bedienung Schritt für Schritt

### 4.1 Seite öffnen und Kamera starten

1. Seite im Browser öffnen.
2. Im Hauptbereich die gewünschte Schaltfläche im `.button-group` wählen (Beschriftung im vorliegenden Quellcode nicht eindeutig erkennbar).
3. Der Video-Bereich wird eingeblendet und die Statusanzeige wechselt auf „connecting“ (orange).
4. Nach erfolgreichem Verbindungsaufbau wechselt die Statusanzeige auf „connected“ (grün) und das `<video>`-Element zeigt das Kamerabild.

### 4.2 Code eingeben

1. Das Eingabefeld unterhalb der Code-Anzeige anklicken.
2. Den angezeigten Code eingeben – die Eingabe wird automatisch in Großbuchstaben dargestellt.
3. Enter drücken oder die zugehörige Schaltfläche in `.control-buttons` verwenden, um die Verbindung aufzubauen.

### 4.3 Verbindung steuern

1. Über die Schaltflächen unter dem Video (Beschriftungen im Quellcode nicht eindeutig erkennbar) lässt sich die Sitzung steuern, z. B. trennen oder neu verbinden.
2. Der Statusbereich zeigt jederzeit den aktuellen Zustand: Verbindung läuft, verbunden oder Fehler.

### 4.4 Darstellung anpassen

1. Themen-Schalter oben rechts anklicken.
2. Die Seite wechselt zwischen hellem und dunklem Farbschema; die Einstellung wird für die Dauer der Sitzung angewendet (Speicherung über einen Neuladen hinaus ist im Quellcode nicht eindeutig erkennbar).

### 4.5 Support-Chat nutzen

1. Den runden grünen Knopf unten rechts anklicken.
2. Nachricht in das Feld „Nachricht schreiben …“ eingeben (max. 1800 Zeichen) und senden.
3. Während der Verarbeitung erscheint die Tipp-Anzeige; danach folgt die formatierte Antwort.
4. Fenster über das „×“ oben rechts im Chatkopf schließen.

---

## 5. Eingaben und Ausgaben (Übersicht)

| Eingabe | Wo | Verhalten |
|---|---|---|
| Kameracode | Textfeld im Hauptbereich | Großbuchstaben, zentriert, für Verbindungsaufbau |
| Themen-Schalter | Navigationsleiste | Umschaltung hell/dunkel |
| Schaltflächen Start/Video | Hauptbereich | Wechsel des angezeigten Abschnitts |
| Chatnachricht | Chat-Eingabefeld | max. 1800 Zeichen, Pflichtfeld, Weiterleitung an KI-Endpunkt |

| Ausgabe | Ort | Bedeutung |
|---|---|---|
| Videobild | `.video-card` | Livebild der Kamera |
| Code | `.code-display` | angezeigter Zugangs-/Verbindungscode |
| Statustext | `.status` | connecting / connected / error |
| Bot-Antwort | Chatfenster | formatierte KI-Antwort |

---

## 6. Typische Probleme und Fehlerbehebung

### 6.1 Video bleibt schwarz, Status bleibt auf „connecting“

- **Mögliche Ursachen:** Stream-Adresse nicht erreichbar; Netzwerk/VPN blockiert die Übertragung; falscher Stream-Typ (HLS/RTSP wird vom Browser nicht direkt abgespielt); Kamera bzw. Quelle liefert keine Daten.
- **Prüfschritte:** 1) Ist die Statusanzeige orange (Verbinde) oder rot (Fehler)? 2) Funktioniert die gleiche Adresse in einem anderen Player bzw. im mobilen Browser? 3) Ist das Gerät im selben Netzwerk wie der Stream-Server?
- **Hinweis:** Browsers blockieren gemischte Inhalte (http-Stream auf https-Seite) und den Autoplay mit Ton. Diese Einschränkungen sind im CSS nicht sichtbar, aber als Browser-Verhalten üblich.

### 6.2 Fehlermeldung (roter Status)

- Der Code setzt die Statusfarbe auf Rot und wechselt den linken Rand. Ein konkreter Fehlertext ist im sichtbaren Quellcode nicht eindeutig erkennbar.
- **Vorgehen:** Code erneut korrekt eingeben, dann die Seite neu laden und die Verbindung erneut versuchen. Bleibt der Fehler bestehen, die Stream-Quelle pr
