<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# Support-Dokumentation: lamacOs Music Visualizer (coolvisualize)

| | |
|---|---|
| **Website-Name** | lamacOs Music Visualizer |
| **Vermuteter Zweck** | Ein browserbasiertes Musik-Visualisierungstool, das Lyrics im .lrc/.lcr-Format zeitgesteuert über einem Hintergrundvideo anzeigt und mit einer pulsierenden Animation sowie optionalen Apple-Music-Playlists kombiniert. |
| **Quellcode-Pfad** | `coolvisualize/` |
| **Datum der Erstellung** | 25.06.2025 |

---

## 1. Überblick und Funktionsprinzip

Die Anwendung ist eine einzelne HTML-Seite (`index.html`), die vollständig im Browser läuft. Sie kombiniert:

- **Hintergrundvideo** (lokal ausgewählt)
- **Zeitgesteuerte Lyrics** (.lrc- oder .lcr-Dateien)
- **Eine pulsierende Kreis-Animation** (simulierte Beat-Pulse, feste Farbe)
- **Fortschrittsbalken** am unteren Bildschirmrand
- **Optionalen Apple-Music-Playlist-Link** (wird in einem neuen Tab geöffnet)
- **macOS-Kurzbefehl-Integration** über ein `shortcuts://`-Protokoll

> **Wichtig:** Die Anwendung ist auf **macOS mit Safari** ausgelegt. Der macOS-Kurzbefehl („Start") wird über das URL-Schema `shortcuts://` aufgerufen und funktioniert nur auf einem Mac mit installierter macOS-Kurzbefehl-App.

---

## 2. Voraussetzungen

| Voraussetzung | Details |
|---|---|
| **Betriebssystem** | macOS (für Kurzbefehl-Funktion) |
| **Browser** | Safari (empfohlen, da `shortcuts://`-Protokoll nur auf macOS/Safari funktioniert) |
| **Lyrics-Dateien** | .lrc oder .lcr im Standard-LRC-Format mit Zeitstempeln |
| **Hintergrundvideo** | Eine lokale Videodatei (z. B. MP4, MOV) |
| **macOS-Kurzbefehl** | Ein Kurzbefehl namens **„Start"** muss auf dem Mac installiert sein (Download-Link in `shortcut.txt`) |

---

## 3. Benutzeroberfläche – Alle sichtbaren Bereiche

### 3.1 Startpanel (zentraler Dialog)

Beim ersten Laden der Seite ist ein zentriertes, halbtransparentes Panel sichtbar. Es enthält:

| Element | Beschreibung |
|---|---|
| **Überschrift** | „🎵 Music Visualizer" mit Untertitel „Deine Musik. Dein Video. Dein Style." |
| **Apple-Music-Playlist-Link** | Textfeld für eine optionale URL (z. B. `https://music.apple.com/...`) |
| **Hintergrundvideo auswählen** | Dateiauswahl-Dialog für eine Videodatei |
| **Einzelne Lyrics-Datei** | Dateiauswahl für eine einzelne .lrc- oder .lcr-Datei |
| **Lyrics-Ordner mit Unterordnern** | Ordnerauswahl (mit `webkitdirectory`), die mehrere Lyrics-Dateien einliest |
| **Coverbild** | Optionale Dateiauswahl für ein Coverbild |
| **Feste Animationsfarbe** | Farbwähler (Standard: `#55ff9b` – ein Grün-Ton) |
| **▶ Alles starten** | Primärer Start-Button (grün) |
| **⛶ Vollbild** | Sekundärer Button für Vollbildmodus |

### 3.2 Visualisierungs-Ansicht (nach Start)

Nach dem Klick auf **„▶ Alles starten"** wird das Panel ausgeblendet und folgende Elemente werden sichtbar:

| Element | Position | Beschreibung |
|---|---|---|
| **Hintergrundvideo** | Vollbild | Das gewählte Video wird in Endlosschleife abgespielt |
| **Abdunkelungsschicht** | Über dem Video | Ein leichter Farbverlauf, damit Text lesbar bleibt |
| **Coverbild** | Oben links (76×76 px) | Das gewählte Coverbild oder ein grauer Platzhalter |
| **Titel/Status** | Oben links (neben Cover) | Zeigt den Dateinamen des aktuellen Lyrics und den Status |
| **Puls-Kreis (Orb)** | Oben rechts (54×54 px) | Ein leuchtender Kreis in der gewählten Farbe, der im Rhythmus von ~1,35 Sekunden pulsiert |
| **Lyrics** | Bildschirmmitte | Der aktuell zeitgestempelte Liedtext in großer, fetter Schrift |
| **Warteschlangen-Info** | Unten (über Toolbar) | Zeigt z. B. „Lyrics 3 / 10 · 3/song.lrc" |
| **Fortschrittsbalken** | Ganz unten (3 px hoch) | Zeigt den Fortschritt des Hintergrundvideos in der Akzentfarbe |
| **Toolbar** | Unten zentriert | Steuerungsleiste mit Buttons (siehe unten) |

### 3.3 Toolbar-Buttons

| Button | Beschriftung | Funktion |
|---|---|---|
| ▶ Start | „▶ Start" | Setzt die Visualisierung fort (nach Pause) |
| Ⅱ Pause | „Ⅱ Pause" | Pausiert Video, Lyrics und Animation |
| ⏮ Lyrics zurück | „⏮ Lyrics zurück" | Wechselt zur vorherigen Lyrics-Datei in der Warteschlange |
| Lyrics weiter ⏭ | „Lyrics weiter ⏭" | Wechselt zur nächsten Lyrics-Datei in der Warteschlange |
| ⚙ | „⚙" | Öffnet das Einstellungs-Panel erneut |
| ⛶ Vollbild | „⛶ Vollbild" / „⛶ Vollbild aktiv" | Schaltet in den Vollbildmodus |

---

## 4. Bedienung – Schritt für Schritt

### 4.1 Ersteinrichtung und Start

1. **Öffne** die Seite `index.html` in Safari auf deinem Mac.
2. **(Optional)** Gib einen **Apple-Music-Playlist-Link** in das Textfeld ein. Nur Links von `music.apple.com` oder `itunes.apple.com` werden akzeptiert.
3. **Klicke** auf **„Hintergrundvideo auswählen"** und wähle eine lokale Videodatei.
4. **Wähle deine Lyrics:**
   - **Einzelne Datei:** Klicke auf **„Einzelne Lyrics-Datei (.lrc oder .lcr)"** und wähle eine Datei.
   - **Mehrere Dateien (Ordner):** Klicke auf **„Lyrics-Ordner mit Unterordnern auswählen"** und wähle einen Ordner. Die Dateien werden **natürlich numerisch sortiert** (1, 2, 3, …, 10 statt 1, 10, 2).
5. **(Optional)** Wähle ein **Coverbild** über die Dateiauswahl.
6. **(Optional)** Passe die **Animationsfarbe** über den Farbwähler an.
7. **Klicke auf „▶ Alles starten".**
   - Der macOS-Kurzbefehl **„Start"** wird ausgelöst.
   - Falls ein Playlist-Link eingegeben wurde, öffnet sich die Apple-Music-Seite in einem neuen Tab.
   - Der Vollbildmodus wird aktiviert.
   - Das Hintergrundvideo startet, die Lyrics-Anzeige beginnt, die Toolbar erscheint.

> **Hinweis:** macOS kann beim ersten Aufruf des Kurzbefehls eine **Berechtigungsabfrage** anzeigen. Bestätige diese, damit der Kurzbefehl future Aufrufe ohne Nachfrage ausführen kann.

### 4.2 Während der Visualisierung

- **Lyrics werden automatisch** angezeigt, sobald der Zeitstempel der jeweiligen Zeile erreicht wird.
- **Der Puls-Kreis** leuchtet alle ~1,35 Sekunden in der gewählten Farbe (simulierter Beat, keine echte Audioanalyse).
- **Der Fortschrittsbalken** unten zeigt den Fortschritt des Hintergrundvideos an.

### 4.3 Steuerung während des Betriebs

| Aktion | Vorgehen |
|---|---|
| **Pausieren** | Klicke auf **„Ⅱ Pause"** in der Toolbar. Video, Lyrics und Animation werden angehalten. |
| **Fortsetzen** | Klicke auf **„▶ Start"** in der Toolbar. |
| **Nächster Song (Lyrics)** | Klicke auf **„Lyrics weiter ⏭"**. Die Zeit wird auf null zurückgesetzt. |
| **Vorheriger Song (Lyrics)** | Klicke auf **„⏮ Lyrics zurück"**. Die Zeit wird auf null zurückgesetzt. |
| **Einstellungen ändern** | Klicke auf **„⚙"** in der Toolbar. Das Einstellungs-Panel wird erneut eingeblendet. |
| **Vollbild umschalten** | Klicke auf **„⛶ Vollbild"** in der Toolbar. |

### 4.4 Lyrics-Ordner-Struktur

Die Anwendung erwartet eine bestimmte Ordnerstruktur, wenn mehrere Songs verwendet werden sollen:

```
DeinLyricsOrdner/
├── 1/
│   └── song.lrc
├── 2/
│   └── song.lrc
├── 10/
│   └── song.lrc
```

- Die Dateien werden anhand ihres **relativen Pfads** numerisch sortiert.
- Nur Dateien mit der Endung `.lrc` oder `.lcr` (Groß-/Kleinschreibung egal) werden übernommen.
- **Doppelte Pfade** werden automatisch herausgefiltert.

---

## 5. Lyrics-Dateiformat (.lrc / .lcr)

Die Anwendung unterstützt das gängige **LRC-Format** mit Zeitstempeln:

```
[00:12.00]Erster Text
[00:15.50]Zweiter Text
[01:23.456]Dritter Text mit Millisekunden
```

**Unterstützte Zeitstempel-Formate:**

| Format | Beispiel |
|---|---|
| `[MM:SS]` | `[01:30]` |
| `[MM:SS.xx]` | `[01:30.45]` |
| `[MM:SS:xxx]` | `[01:30:456]` |
| `[MM:SS.xxx]` | `[01:30.456]` |

- Mehrere Zeitstempel pro Zeile werden unterstützt.
- Zeilen ohne Text werden ignoriert.
- Die Einträge werden nach Zeit sortiert.
- Ein BOM-Zeichen (Byte Order Mark) am Dateianfang wird automatisch entfernt.

---

## 6. macOS-Kurzbefehl-Integration

### 6.1 Funktion

Beim Klick auf **„▶ Alles starten"** wird über `window.location.href` das URL-Schema `shortcuts://run-shortcut?name=Start` aufgerufen. Dies löst einen auf dem Mac installierten **macOS-Kurzbefehl namens „Start"** aus.

### 6.2 Installation des Kurzbefehls

Ein iCloud-Link zum Herunterladen des Kurzbefehls befindet sich in der Datei `shortcut.txt`.

> **Hinweis:** Der genaue Inhalt des Kurzbefehls ist **im Quellcode nicht eindeutig erkennbar**. Vermutlich startet er eine Musik-App oder führt eine Automatisierung aus.

### 6.3 Berechtigungen

- **Erster Aufruf:** macOS/Safari kann eine Bestätigung anfordern, ob der Kurzbefehl ausgeführt werden darf.
- **Folgeaufrufe:** Nach der Bestätigung funktioniert der Aufruf in der Regel ohne weitere Nachfrage.

---

## 7. Datenschutz und Sicherheit

| Aspekt | Bewertung |
|---|---|
| **Datenübertragung** | Alle Dateien (Video, Lyrics, Cover) werden **lokal im Browser** verarbeitet. Es findet keine Übertragung an einen Server statt. |
| **Apple-Music-Link** | Der eingegebene Link wird nur als URL im neuen Tab geöffnet. Die Domain wird auf `music.apple.com` oder `itunes.apple.com` geprüft. |
| **Kurzbefehl** | Der macOS-Kurzbefehl wird über das lokale `shortcuts://`-Protokoll aufgerufen. Es werden keine Daten an externe Dienste übertragen (abgesehen davon, was der Kurzbefehl selbst tut – dies ist **im Quellcode nicht eindeutig erkennbar**). |
| **Keine Cookies / kein Tracking** | Im Quellcode sind keine Cookies, Tracking-Skripte oder externe Ressourcen eingebunden. |
| **Keine Geheimnisse im Code** | Es wurden keine API-Schlüssel, Tokens oder Passwörter im Quellcode gefunden. |

---

## 8. Typische Probleme und Fehlerbehebung

### 8.1 „Video konnte nicht automatisch starten."

**Ursache:** Der Browser hat das automatische Abspielen des Videos blockiert.

**Lösung:**
1. Stelle sicher, dass du die Seite in **Safari** öffnest.
2. Klicke nach dem Fehler auf **„▶ Start"** in der Toolbar, um das Video manuell zu starten.
3. Prüfe in den Safari-Einstellungen, ob **Autoplay** erlaubt ist.

### 8.2 „Vollbild nicht verfügbar – bitte über das Browsermenü aktivieren."

**Ursache:** Der Browser hat die Vollbildanfrage abgelehnt (z. B. weil sie nicht direkt aus einer Nutzeraktion stammt oder der Browser dies nicht unterstützt).

**Lösung:**
1. Aktiviere den Vollbildmodus manuell über das **Browsermenü** (in Safari: Ansicht → Vollbild).
2. Klicke erneut auf **„⛶ Vollbild"** in der Toolbar.

### 8.3 „Keine .lrc- oder .lcr-Dateien gefunden."

**Ursache:** Der ausgewählte Ordner enthält keine Dateien mit der Endung `.lrc` oder `.lcr`.

**Lösung:**
1. Prüfe, ob deine Lyrics-Dateien die richtige Endung haben.
2. Achte darauf, dass die Dateien keine führenden Leerzeichen im Namen haben (die Anwendung ignoriert nachgestellte Leerzeichen, aber führende könnten Probleme verursachen).
3. Wähle den **obersten Ordner** der Struktur, nicht einen Unterordner.

### 8.4 „Keine zeitgestempelten Lyrics gefunden."

**Ursache:** Die geladene .lrc-Datei enthält keine gültigen Zeitstempel im Format `[MM:SS.xx]`.

**Lösung:**
1. Öffne die Datei in einem Texteditor und prüfe, ob die Zeitstempel korrekt formatiert sind.
2. Gültige Formate: `[01:30]`, `[01:30.45]`, `[01:30.456]`.

### 8.5 „Bitte einen gültigen Apple-Music-Link eingeben."

**Ursache:** Der eingegebene Link ist keine gültige URL oder gehört nicht zu `music.apple.com` / `itunes.apple.com`.

**Lösung:**
1. Kopiere den Link direkt aus der **Apple Music App** oder von der Apple Music Website.
2. Stelle sicher, dass die URL mit `https://music.apple.com/` oder `https://itunes.apple
