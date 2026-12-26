<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# Support-Dokumentation: lamacOs Music Visualizer (coolvisualize)

| | |
|---|---|
| **Website-Name** | lamacOs Music Visualizer |
| **Repository-Pfad** | `coolvisualize` |
| **Datum der Erstellung** | 6. Juli 2025 |
| **Quelldateien** | `coolvisualize/index.html`, `coolvisualize/shortcut.txt` |

---

## 1. Zweck der Website

Der **lamacOs Music Visualizer** ist eine einzelne, vollständig clientseitige HTML-Seite, die als visueller Begleiter für Musik-Wiedergabe dient. Er kombiniert:

- ein **Hintergrundvideo** (lokal),
- **zeitgestempelte Lyrics** im LRC-/LCR-Format,
- eine **simulierte Puls-Animation** (Kreis-Orb),
- eine **Fortschrittsleiste** und
- optional den Aufruf eines **macOS-Kurzbefehls** („Start") sowie das Öffnen einer **Apple-Music-Playlist**.

> **Wichtiger Hinweis:** Die Puls-Animation ist **nicht** an echte Audiodaten gekoppelt, sondern läuft in festen Zeitabständen (alle 1,35 Sekunden). Der Quellcode enthält keinen Audio-Analyse-Code.

---

## 2. Voraussetzungen

| Voraussetzung | Details |
|---|---|
| **Browser** | Ein moderner Browser, der HTML5-Video, `requestAnimationFrame`, `webkitdirectory` und die Fullscreen-API unterstützt (z. B. Safari, Chrome, Edge). |
| **Betriebssystem (für Kurzbefehl)** | macOS – der Kurzbefehl „Start" wird über das `shortcuts://`-Protokoll aufgerufen. |
| **Lyrics-Dateien** | `.lrc`- oder `.lcr`-Dateien mit Zeitstempeln im Format `[MM:SS]` oder `[MM:SS.cc]`. |
| **Hintergrundvideo** | Eine lokale Videodatei (z. B. MP4, MOV). |
| **Apple-Music-Link (optional)** | Ein gültiger Link zu `music.apple.com` oder `itunes.apple.com`. |

---

## 3. Übersicht der sichtbaren Bereiche

### 3.1 Startpanel (Mitte des Bildschirms)

Beim ersten Laden der Seite ist ein zentriertes, halbtransparentes Panel sichtbar:

| Element | Beschreibung |
|---|---|
| **Überschrift** | „🎵 Music Visualizer" mit dem Untertitel „Deine Musik. Dein Video. Dein Style." |
| **Apple-Music-Playlist-Link** | Eingabefeld für eine optionale Playlist-URL. |
| **Hintergrundvideo auswählen** | Dateiauswahl für ein lokales Video. |
| **Einzelne Lyrics-Datei** | Dateiauswahl für eine einzelne `.lrc`- oder `.lcr`-Datei. |
| **Lyrics-Ordner mit Unterordnern** | Ordnerauswahl; alle enthaltenen `.lrc`/`.lcr`-Dateien werden eingelesen. |
| **Coverbild** | Optionales Bild, das oben links als Miniatur angezeigt wird. |
| **Feste Animationsfarbe** | Farbwähler (Standard: `#55ff9b` – Grün). |
| **▶ Alles starten** | Startet den Visualizer. |
| **⛶ Vollbild** | Aktiviert den Vollbildmodus. |

### 3.2 Visualizer-Ansicht (nach dem Start)

Nach Klick auf „▶ Alles starten" verschwindet das Panel und folgende Elemente werden sichtbar:

| Element | Position | Beschreibung |
|---|---|---|
| **Hintergrundvideo** | Vollbild | Loopet das gewählte Video endlos. |
| **Abdunkelungsschicht** | Über dem Video | Leichter Farbverlauf, damit Text lesbar bleibt. |
| **Coverbild** | Oben links (76 × 76 px) | Angezeigtes Cover, falls hochgeladen. |
| **Titelanzeige** | Oben links (rechts vom Cover) | Dateiname der aktuellen Lyrics-Datei. |
| **Statuszeile** | Unter dem Titel | Text wie „Visualizer läuft", „Visualizer pausiert" etc. |
| **Puls-Orb** | Oben rechts (54 × 54 px) | Kreisförmige Animation in der gewählten Farbe; pulsiert alle 1,35 s. |
| **Lyrics-Anzeige** | Mittig, großer Text | Zeigt die aktuelle Lyrics-Zeile, synchronisiert mit der Videospule. |
| **Warteschlangen-Info** | Unten, über der Toolbar | Zeigt z. B. „Lyrics 3 / 10 · 3/song.lrc". |
| **Fortschrittsleiste** | Ganz unten (3 px hoch) | Grüner Balken, der den Fortschritt des Videos anzeigt. |

### 3.3 Toolbar (unten, nach dem Start)

Eine schwebende Leiste mit den folgenden Schaltflächen:

| Schaltfläche | Funktion |
|---|---|
| **▶ Start** | Setzt den Visualizer fort (nach Pause). |
| **Ⅱ Pause** | Pausiert Video, Lyrics und Animation. |
| **⏮ Lyrics zurück** | Springt zur vorherigen Lyrics-Datei in der Warteschlange. |
| **Lyrics weiter ⏭** | Springt zur nächsten Lyrics-Datei in der Warteschlange. |
| **⚙** | Öffnet das Einstellungspanel erneut. |
| **⛶ Vollbild** | Wechselt in den / aus dem Vollbildmodus. |

---

## 4. Bedienung – Schritt für Schritt

### 4.1 Ersteinrichtung

1. Öffne die Seite `index.html` in einem Browser.
2. **(Optional)** Gib einen Apple-Music-Playlist-Link in das Eingabefeld ein. Der Link muss mit `https://music.apple.com/` oder `https://itunes.apple.com/` beginnen.
3. Klicke auf **„Hintergrundvideo auswählen"** und wähle eine lokale Videodatei.
4. Lade Lyrics auf eine der beiden Weisen:
   - **Einzelne Datei:** Klicke auf **„Einzelne Lyrics-Datei (.lrc oder .lcr)"** und wähle eine Datei.
   - **Ganzer Ordner:** Klicke auf **„Lyrics-Ordner mit Unterordnern auswählen"** und wähle einen Ordner. Alle `.lrc`/`.lcr`-Dateien werden eingelesen und **numerisch sortiert** (1, 2, … 10 statt 1, 10, 2).
5. **(Optional)** Klicke auf **„Coverbild (optional)"** und wähle ein Bild.
6. **(Optional)** Passe die **Animationsfarbe** über den Farbwähler an.
7. Klicke auf **„▶ Alles starten"**.

### 4.2 Was beim Start passiert

1. Der Browser versucht, den **macOS-Kurzbefehl „Start"** aufzurufen (erforderlich: macOS mit installierter Kurzbefehl-App).
2. Falls ein Playlist-Link eingegeben wurde, wird die Apple-Music-Seite in einem **neuen Tab** geöffnet.
3. Der Browser wechselt in den **Vollbildmodus**.
4. Das Hintergrundvideo wird **ab Spielfeld 0** gestartet und **wiederholt** sich endlos.
5. Das Einstellungspanel wird ausgeblendet, die **Toolbar** eingeblendet.
6. Die Lyrics werden **zeitbasiert** angezeigt: Sobald die Videosekunde einen Zeitstempel überschreitet, erscheint die zugehörige Textzeile.
7. Der Puls-Orb beginnt zu **pulsierten** (alle 1,35 Sekunden).

### 4.3 Steuerung während der Wiedergabe

| Aktion | So geht's |
|---|---|
| **Pausieren** | Klicke auf **„Ⅱ Pause"** in der Toolbar. Video, Lyrics und Animation werden angehalten. |
| **Fortsetzen** | Klicke auf **„▶ Start"** in der Toolbar. Die Zeit wird nahtlos fortgesetzt. |
| **Nächster Titel (Lyrics)** | Klicke auf **„Lyrics weiter ⏭"**. Die Zeit wird auf 0 zurückgesetzt und die nächste Lyrics-Datei geladen. |
| **Vorheriger Titel (Lyrics)** | Klicke auf **„⏮ Lyrics zurück"**. Die Zeit wird auf 0 zurückgesetzt und die vorherige Lyrics-Datei geladen. |
| **Einstellungen ändern** | Klicke auf **„⚙"** in der Toolbar. Das Einstellungspanel erscheint wieder. |
| **Vollbild aktivieren/deaktivieren** | Klicke auf **„⛶ Vollbild"** in der Toolbar. |

---

## 5. Lyrics-Dateiformat

Die Website unterstützt das gängige **LRC-Format** (und die Variante `.lcr`).

### Unterstützte Zeitstempel-Formate

```
[MM:SS]          → Minuten:Sekunden
[MM:SS.cc]       → Minuten:Sekunden.Hundertstelsekunden
[MM:SS.ccc]      → Minuten:Sekunden.Tausendstelsekunden
```

### Beispiel

```
[00:12.00] Erste Zeile
[00:15.50] Zweite Zeile
[01:02.00] Dritte Zeile
```

- Mehrere Zeitstempel pro Zeile werden erkannt.
- Zeilen ohne Text werden ignoriert.
- Die Zeilen werden nach Zeitstempel sortiert angezeigt.
- Vor dem ersten Zeitstempel bleibt der Lyrics-Bereich leer.

---

## 6. Warteschlangen-Verwaltung

- Wenn mehrere Lyrics-Dateien geladen werden (einzeln oder per Ordner), bilden sie eine **Warteschlange**.
- Die Dateien werden **natürlich numerisch sortiert** (basierend auf dem relativen Pfad).
- Die Anzeige unten zeigt: `Lyrics X / Y · Dateiname`.
- Mit **„Lyrics weiter ⏭"** und **„⏮ Lyrics zurück"** navigierst du durch die Warteschlange.
- Beim Wechsel der Lyrics-Datei wird die **Zeit auf 0 zurückgesetzt**.

> **Hinweis:** Der Video-Player wird beim Titelwechsel **nicht** neu gestartet – nur die Lyrics-Datei wechselt.

---

## 7. Datenschutz und Berechtigungen

| Aspekt | Details |
|---|---|
| **Kein Server-Upload** | Alle Dateien (Video, Lyrics, Cover) werden **lokal im Browser** verarbeitet. Es gibt keine Netzwerkübertragung an einen Server. |
| **Dateizugriff** | Der Browser fragt beim Auswählen von Dateien/Ordnern die übliche Berechtigung ab. |
| **macOS-Kurzbefehl** | Der Aufruf von `shortcuts://run-shortcut?name=Start` kann beim ersten Mal eine macOS-Bestätigungsanforderung auslösen. |
| **Keine Cookies / kein Tracking** | Im Quellcode sind keine Cookies, Tracking-Skripte oder externe Analysedienste erkennbar. |
| **Externe Links** | Nur der optionale Apple-Music-Link wird in einem neuen Tab geöffnet. |

---

## 8. Typische Probleme und Fehlerbehebung

### 8.1 „Video konnte nicht automatisch starten."

**Ursache:** Der Browser blockiert das automatische Abspielen von Videos ohne vorherige Nutzerinteraktion.

**Lösung:**
1. Stelle sicher, dass du tatsächlich auf **„▶ Alles starten"** geklickt hast.
2. Klicke in der Toolbar auf **„▶ Start"**, um das Video manuell zu starten.
3. Prüfe, ob der Browser die Videodatei unterstützt (MP4/H.264 wird am besten unterstützt).

### 8.2 „Vollbild nicht verfügbar – bitte über das Browsermenü aktivieren."

**Ursache:** Der Browser hat den Vollbildmodus abgelehnt (z. B. weil die Fullscreen-API nicht unterstützt wird oder durch Einstellungen blockiert wird).

**Lösung:**
1. Aktiviere den Vollbildmodus manuell über das Browsermenü (z. B. `F11` unter Windows, `Strg+Cmd+F` unter macOS).
2. Manche Browser erfordern eine Interaktion (Klick), bevor Vollbild aktiviert werden kann.

### 8.3 „Keine .lrc- oder .lcr-Dateien gefunden."

**Ursache:** Im ausgewählten Ordner (oder als einzelne Datei) wurden keine Dateien mit der Endung `.lrc` oder `.lcr` gefunden.

**Lösung:**
1. Prüfe, ob deine Lyrics-Dateien tatsächlich die Endung `.lrc` oder `.lcr` haben.
2. Die Erkennung ist **nicht case-sensitiv** (`.LRC` funktioniert ebenfalls).
3. Achte darauf, dass keine überflüssigen Leerzeichen am Ende des Dateinamens stehen (der Code entfernt diese automatisch, aber ungewöhnliche Zeichen können Probleme verursachen).

### 8.4 „Keine zeitgestempelten Lyrics gefunden."

**Ursache:** Die geladene `.lrc`-Datei enthält keine erkennbaren Zeitstempel im Format `[MM:SS]`.

**Lösung:**
1. Öffne die Datei in einem Texteditor und prüfe, ob die Zeilen mit Zeitstempeln wie `[00:12.00]` beginnen.
2. Stelle sicher, dass die Datei im UTF-8-Format gespeichert ist (BOM-Zeichen werden automatisch entfernt).

### 8.5 macOS-Kurzbefehl wird nicht ausgeführt

**Ursache:** Der Kurzbefehl „Start" ist nicht installiert oder macOS blockiert den Aufruf.

**Lösung:**
1. Lade den Kurzbefehl über den in `shortcut.txt` bereitgestellten iCloud-Link und installiere ihn.
2. macOS kann beim ersten Aufruf eine **Bestätigungsabfrage** anzeigen – bestätige diese.
3. Der Kurzbefehl muss exakt den Namen **„Start"** tragen.

### 8.6 Apple-Music-Link wird abgelehnt

**Ursache:** Der eingegebene Link zeigt nicht auf `music.apple.com` oder `itunes.apple.com`.

**Lösung:**
1. Kopiere den Link direkt aus der Apple-Music-App oder -Website.
2. Der Link muss mit `https://music.apple.com/` oder `https://itunes.apple.com/` beginnen.
3. Andere Musikdienste werden nicht unterstützt.

### 8.7 Lyrics sind nicht synchron mit der Musik

**Ursache:** Die Lyrics-Zeitstempel basieren auf der **Videospule**, nicht auf der eigentlichen Musikwiedergabe. Wenn das Video nicht synchron zur Musik läuft, können die Lyrics ebenfalls nicht synchron sein.

**Lösung:**
1. Stelle sicher, dass das Hintergrundvideo zur Musik passt (gleiche Dauer, gleicher Startpunkt).
2. Der Code enthält keine manuelle Zeitverschiebung über die Benutzeroberfläche (der interne Offset-Wert `lyricOffset` ist immer 0).

---

## 9. FAQ

### F: Wird Musik direkt in der Website abgespielt?

**A:** Nein. Die Website enthält keinen Audio-Player. Die Musikwiedergabe erfolgt über
