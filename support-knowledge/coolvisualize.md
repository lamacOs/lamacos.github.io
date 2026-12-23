<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# Support-Dokumentation: lamacOs Music Visualizer (coolvisualize)

| | |
|---|---|
| **Website-Name** | lamacOs Music Visualizer |
| **Repository-Pfad** | `coolvisualize` |
| **Datum der Erstellung** | 25.06.2025 |
| **Vermuteter Zweck** | Eine Einzel-Seiten-Webanwendung, die Musik-Lyrics im `.lrc`/`.lcr`-Format zeitgesteuert über einem Hintergrundvideo anzeigt, visuell mit einem pulsierenden Kreis (Orb) und einem Fortschrittsbalken ergänzt und optional einen Apple-Music-Playlist-Link öffnet. Der Visualizer ist auf den Einsatz zusammen mit einem macOS-Kurzbefehl ausgelegt. |

---

## 1. Überblick und Voraussetzungen

### 1.1 Was macht die Website?

Die Anwendung „lamacOs Music Visualizer" kombiniert mehrere Elemente zu einer visuellen Musik-Erfahrung:

- **Hintergrundvideo** – ein vom Nutzer ausgewähltes Video wird als Vollbild-Hintergrund abgespielt.
- **Lyrics-Anzeige** – zeitgestempelte Songtexte (`.lrc` oder `.lcr`) werden synchron zum Video/Timer in der Mitte des Bildschirms angezeigt.
- **Pulsierender Kreis (Orb)** – ein dekorativer Kreis pulsiert in regelmäßigen Abständen (alle ~1,35 Sekunden) in einer vom Nutzer gewählten Farbe.
- **Fortschrittsbalken** – ein dünner Balken am unteren Bildschirmrand zeigt den Abspielfortschritt des Videos an.
- **Coverbild** – ein optionales Album-Cover wird oben links angezeigt.
- **Apple-Music-Playlist-Link** – optional kann ein Link zu einer Apple-Music-Playlist angegeben werden, die beim Start in einem neuen Tab geöffnet wird.
- **macOS-Kurzbefehl-Integration** – beim Klick auf „▶ Alles starten" wird ein macOS-Kurzbefehl namens „Start" aufgerufen (Details in Abschnitt 4.1).

### 1.2 Technische Voraussetzungen

| Voraussetzung | Details |
|---|---|
| **Browser** | Ein moderner Browser, der HTML5-Video, `requestAnimationFrame`, `URL.createObjectURL`, die Fullscreen-API und `webkitdirectory` unterstützt (z. B. Safari, Chrome, Edge). |
| **Betriebssystem** | Für die vollständige Funktionalität (Kurzbefehl-Integration) ist **macOS** erforderlich. Die Website ist auf macOS ausgelegt. |
| **macOS-Kurzbefehl** | Ein Kurzbefehl mit dem Namen **„Start"** muss auf dem macOS-System installiert sein. Der zugehörige iCloud-Link zur Installation befindet sich in der Datei `coolvisualize/shortcut.txt`. |
| **Lyrics-Dateien** | Lyrics im `.lrc`- oder `.lcr`-Format mit Zeitstempeln im Muster `[MM:SS]` oder `[MM:SS.cc]`. |
| **Hintergrundvideo** | Eine lokal verfügbare Videodatei (z. B. MP4, MOV – im Quellcode nicht eindeutig welches Format erzwungen wird, da `URL.createObjectURL` verwendet wird und der Browser die Wiedergabe entscheidet). |

---

## 2. Beschreibung der Benutzeroberfläche

### 2.1 Startpanel (Konfigurationsdialog)

Beim ersten Aufruf der Seite ist ein zentriertes, halbtransparentes Panel sichtbar. Es enthält folgende Elemente:

| Element | Typ | Beschreibung |
|---|---|---|
| **Überschrift** | Text | „🎵 Music Visualizer" mit dem Untertitel „Deine Musik. Dein Video. Dein Style." |
| **Apple-Music-Playlist-Link** | Texteingabe (URL) | Optional. Hier kann ein Link zu einer Apple-Music-Playlist eingetragen werden. |
| **Hintergrundvideo auswählen** | Dateiauswahl | Hier wird eine lokal gespeicherte Videodatei ausgewählt. |
| **Einzelne Lyrics-Datei** | Dateiauswahl | Eine einzelne `.lrc`- oder `.lcr`-Datei auswählen. |
| **Lyrics-Ordner mit Unterordnern** | Ordnerauswahl | Einen Ordner mit mehreren Lyrics-Dateien (inklusive Unterordner) auswählen. Die Dateien werden numerisch sortiert. |
| **Coverbild** | Dateiauswahl | Optional. Ein Bild, das oben links als Cover angezeigt wird. |
| **Feste Animationsfarbe** | Farbwähler | Die Farbe des pulsierenden Kreises festlegen (Standard: `#55ff9b`, ein Grün-Ton). |
| **▶ Alles starten** | Button | Startet den Visualizer (siehe Abschnitt 4.1). |
| **⛶ Vollbild** | Button | Aktiviert den Vollbildmodus. |

### 2.2 Visualizer-Ansicht (nach dem Start)

Nach dem Start verschwindet das Konfigurationspanel und folgende Elemente werden angezeigt:

| Element | Position | Beschreibung |
|---|---|---|
| **Hintergrundvideo** | Vollbild | Das ausgewählte Video wird in Endlosschleife abgespielt. |
| **Abdunkelungsschicht** | Vollbild | Ein leichter Farbverlauf über dem Video für bessere Lesbarkeit. |
| **Coverbild** | Oben links (76 × 76 px) | Das optionale Album-Cover. |
| **Titel / Status** | Oben links (neben dem Cover) | Zeigt den Namen der aktuellen Lyrics-Datei und den Status (z. B. „Visualizer läuft", „Visualizer pausiert"). |
| **Pulsierender Kreis (Orb)** | Oben rechts (54 × 54 px) | Ein in der gewählten Farbe leuchtender Kreis, der in regelmäßigen Abständen pulsiert. |
| **Lyrics** | Bildschirmmitte | Der aktuell angezeigte Songtext, in großer, fett gedruckter Schrift mit schwarzer Kontur. |
| **Warteschlangen-Info** | Unten (über der Toolbar) | Zeigt an, welche Lyrics-Datei aus der Warteschlange gerade aktiv ist (z. B. „Lyrics 3 / 10 · 3/song.lrc"). |
| **Fortschrittsbalken** | Unten (3 px hoch) | Ein farbiger Balken, der den Abspielfortschritt des Videos anzeigt. |

### 2.3 Toolbar (Steuerleiste)

Die Toolbar ist am unteren Bildschirmrand zentriert und wird nach dem Start eingeblendet. Sie enthält folgende Buttons:

| Button | Beschriftung | Funktion |
|---|---|---|
| **▶ Start** | „▶ Start" | Setzt den Visualizer fort (nach einer Pause). |
| **Ⅱ Pause** | „Ⅱ Pause" | Pausiert den Visualizer (Video, Lyrics-Timer, Puls-Animation). |
| **⏮ Lyrics zurück** | „⏮ Lyrics zurück" | Wechselt zur vorherigen Lyrics-Datei in der Warteschlange. |
| **Lyrics weiter ⏭** | „Lyrics weiter ⏭" | Wechselt zur nächsten Lyrics-Datei in der Warteschlange. |
| **⚙** | „⚙" | Öffnet das Konfigurationspanel erneut. |
| **⛶ Vollbild** | „⛶ Vollbild" / „⛶ Vollbild aktiv" | Schaltet in den Vollbildmodus um. |

---

## 3. Lyrics-Dateiformat

### 3.1 Unterstützte Formate

- **`.lrc`** (LRC – Lyric File Format)
- **`.lcr`** (ebenso unterstützt, gleiche Verarbeitung)

Die Dateiendung wird **nicht case-sensitiv** erkannt (`.LRC`, `.Lrc` etc. funktionieren ebenfalls).

### 3.2 Zeitstempel-Muster

Die Anwendung erkennt Zeitstempel im folgenden Format:

```
[MM:SS]
[MM:SS.cc]
[MM:SS.ccc]
[MM:SS:cc]
```

- `MM` = Minuten (1–2 Ziffern)
- `SS` = Sekunden (2 Ziffern)
- `cc` / `ccc` = optionale Hundertstel/Tausendstelsekunden (1–3 Ziffern)
- Als Trennzeichen zwischen Sekunden und Nachkommastellen können `.` oder `:` verwendet werden.

### 3.3 Beispiel einer Lyrics-Datei

```
[00:00.00] intro
[00:12.50] Das ist der erste Text
[00:18.20] Und das ist der zweite
[01:05.00] Späterer Text
```

### 3.4 Verhalten

- Jede Zeile mit einem oder mehreren Zeitstempeln wird als eigener Lyrics-Eintrag gespeichert.
- Mehrere Zeitstempel in einer Zeile erzeugen separate Einträge.
- Zeilen ohne Text werden ignoriert.
- Die Einträge werden aufsteigend nach Zeit sortiert.
- Vor dem ersten Zeitstempel wird kein Text angezeigt.
- Ein BOM-Zeichen (Byte Order Mark) am Dateianfang wird automatisch entfernt.

---

## 4. Bedienung: Schritt für Schritt

### 4.1 Erster Start

1. **Öffne die Website** in einem Browser. Das Konfigurationspanel wird zentriert angezeigt.

2. **(Optional) Apple-Music-Playlist-Link eingeben:**
   Trage in das Feld „Apple-Music-Playlist-Link" eine gültige URL ein, die mit `https://music.apple.com/` oder `https://itunes.apple.com/` beginnt. Beim Start wird dieser Link in einem neuen Browser-Tab geöffnet.

3. **Hintergrundvideo auswählen:**
   Klicke auf das Feld „Hintergrundvideo auswählen" und wähle eine Videodatei von deinem Computer.

4. **Lyrics-Dateien laden** – eine der beiden Methoden wählen:
   - **Einzelne Datei:** Klicke auf „Einzelne Lyrics-Datei (.lrc oder .lcr)" und wähle eine Datei.
   - **Ganzer Ordner:** Klicke auf „Lyrics-Ordner mit Unterordnern auswählen" und wähle einen Ordner. Alle `.lrc`/`.lcr`-Dateien im Ordner und seinen Unterordnern werden automatisch erkannt und **numerisch sortiert** (1, 2, 3, …, 10 statt 1, 10, 2).

5. **(Optional) Coverbild auswählen:**
   Klicke auf „Coverbild (optional)" und wähle ein Bild.

6. **(Optional) Animationsfarbe festlegen:**
   Klicke auf den Farbwähler „Feste Animationsfarbe" und wähle eine Farbe. Die Voreinstellung ist ein Grün-Ton (`#55ff9b`).

7. **Klicke auf „▶ Alles starten".**
   - Der macOS-Kurzbefehl „Start" wird aufgerufen.
   - Falls ein Playlist-Link eingegeben wurde, wird er in einem neuen Tab geöffnet.
   - Der Vollbildmodus wird aktiviert.
   - Das Hintergrundvideo startet (falls ausgewählt).
   - Das Konfigurationspanel wird ausgeblendet, die Toolbar eingeblendet.
   - Der Status ändert sich zu „Visualizer läuft".
   - Der pulsierende Kreis beginnt zu animieren.
   - Die Lyrics werden synchron zum Timer angezeigt.

### 4.2 Während des Betriebs

| Aktion | So geht's |
|---|---|
| **Pausieren** | Klicke auf „Ⅱ Pause" in der Toolbar. Video, Lyrics-Timer und Puls-Animation werden angehalten. Der Status ändert sich zu „Visualizer pausiert". |
| **Fortsetzen** | Klicke auf „▶ Start" in der Toolbar. Die Wiedergabe wird an der pausierten Stelle fortgesetzt. |
| **Zur vorherigen Lyrics wechseln** | Klicke auf „⏮ Lyrics zurück". Die Zeit wird auf 0 zurückgesetzt und die vorherige Lyrics-Datei aus der Warteschlange geladen. |
| **Zur nächsten Lyrics wechseln** | Klicke auf „Lyrics weiter ⏭". Die Zeit wird auf 0 zurückgesetzt und die nächste Lyrics-Datei aus der Warteschlange geladen. |
| **Einstellungen ändern** | Klicke auf „⚙" in der Toolbar. Das Konfigurationspanel wird über der aktuellen Ansicht eingeblendet. |
| **Vollbild aktivieren/deaktivieren** | Klicke auf „⛶ Vollbild" in der Toolbar. |

### 4.3 Warten mit mehreren Lyrics-Dateien

Wenn mehrere Lyrics-Dateien geladen wurden, wird die Warteschlange folgendermaßen angezeigt:

- **Warteschlangen-Info:** Über der Toolbar erscheint ein Balken mit der Anzeige „Lyrics *X* / *Y* · *Dateiname*", z. B. „Lyrics 3 / 10 · 3/song.lrc".
- **Titelbereich:** Oben links wird der Name der aktuellen Datei angezeigt.
- **Navigation:** Mit „⏮ Lyrics zurück" und „Lyrics weiter ⏭" kann man durch die Warteschlange blättern. Bei jedem Wechsel wird die Zeitzählung auf null zurückgesetzt.

---

## 5. macOS-Kurzbefehl-Integration

### 5.1 Funktionsweise

Beim Klick auf „▶ Alles starten" ruft die Website einen macOS-Kurzbefehl mit dem Namen **„Start"** über das URL-Schema `shortcuts://run-shortcut?name=Start` auf.

### 5.2 Einrichtung

1. Öffne den folgenden iCloud-Link in einem Browser auf deinem Mac, um den Kurzbefehl zu installieren:
   - Der Link befindet sich in der Datei `coolvisualize/shortcut.txt`.
2. Folge den Anweisungen von macOS, um den Kurzbefehl zu installieren.
3. Stelle sicher, dass der Kurzbefehl exakt den Namen **„Start"** trägt.

### 5.3 Erster Aufruf

Beim ersten Aufruf des Kurzbefehls kann macOS eine **Bestätigungsabfrage** anzeigen. Dies ist ein Sicherheitsfeature von macOS und muss einmalig bestätigt werden.

### 5.4 Was der Kurzbefehl tut

> **Hinweis:** Der genaue Inhalt des Kurzbefehls ist im bereitgestellten Quellcode **nicht eindeutig erkennbar**, da nur der iCloud-Link zur Verfügung steht. Basierend auf dem Kontext (Name „Start", Musik-Visualizer) ist zu vermuten, dass der Kurzbefehl eine Musikwiedergabe-App oder eine Automatisierung startet.

---

## 6. Datenschutz und Berechtigungen

### 6.1 Keine Server-Kommunikation

Die Website ist eine **reine clientseitige Anwendung** (Single-Page, keine Backend-Kommunikation im Quellcode erkennbar). Alle Dateien werden lokal im Browser verarbeitet:

- **Videodateien** werden über `URL.createObjectURL` als lokale Blob-URLs geladen – sie werden **nicht hochgeladen**.
- **Lyrics-Dateien** werden mit der `File.text()`-Methode lokal ausgelesen.
- **Coverbilder** werden ebenfalls lokal als Blob-URLs verarbeitet.

### 6.2 Browser-Berechtigungen

| Berechtigung | Wann erforderlich |
|---|---|
| **Dateizugriff
