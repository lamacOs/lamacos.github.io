<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# Support-Dokumentation: lamacOs Music Visualizer (coolvisualize)

| | |
|---|---|
| **Website-Name** | lamacOs Music Visualizer |
| **Repository-Pfad** | `coolvisualize` |
| **Datum der Erstellung** | 15. Juli 2025 |
| **Vermuteter Zweck** | Eine Einzel-Seiten-Webanwendung, die Musik-Lyrics (.lrc/.lcr-Dateien) zeitgesteuert über einem Hintergrundvideo anzeigt und dabei visuelle Animationselemente (pulsender Kreis, Fortschrittsbalken) bietet. Die Anwendung ist auf den Einsatz zusammen mit macOS-Kurzbefehlen und Apple Music ausgelegt. |

---

## 1. Überblick und Ziel der Anwendung

Der **lamacOs Music Visualizer** ist eine rein clientseitige Webanwendung (eine einzige `index.html`-Datei ohne Server-Kommunikation). Sie kombiniert:

- **Hintergrundvideo** (lokal ausgewählt)
- **Zeitgesteuerte Lyrics** im LRC/LCR-Format
- **Visuelle Elemente**: ein pulsierender Kreis („Orb"), ein Fortschrittsbalken, ein Coverbild
- **Integration mit macOS-Kurzbefehlen** und **Apple Music-Playlists**

Die Anwendung richtet sich an Nutzer:innen, die ihre Musik (z. B. über Apple Music) mit synchronisierten Lyrics und einem visuellen Hintergrund abspielen möchten – typischerweise auf einem macOS-System im Vollbildmodus.

---

## 2. Voraussetzungen

| Voraussetzung | Details |
|---|---|
| **Browser** | Ein moderner Browser, der HTML5-Video, `requestFullscreen`, `webkitdirectory` und `URL.createObjectURL` unterstützt (z. B. Safari, Chrome, Edge). |
| **Betriebssystem (empfohlen)** | macOS – wegen der Integration mit dem macOS-Kurzbefehl „Start" und Apple Music. |
| **macOS-Kurzbefehl** | Ein Kurzbefehl namens **„Start"** muss auf dem macOS-System installiert sein. Der zugehörige iCloud-Link befindet sich in der Datei `shortcut.txt`. |
| **Lyrics-Dateien** | Lyrics im **.lrc**- oder **.lcr**-Format mit Zeitstempeln (z. B. `[01:23.45]Text`). |
| **Hintergrundvideo** | Eine lokal verfügbare Videodatei (z. B. MP4, MOV). |
| **Apple-Music-Link (optional)** | Ein gültiger Link zu einer Apple-Music-Playlist (`music.apple.com` oder `itunes.apple.com`). |

---

## 3. Beschreibung der sichtbaren Bereiche

### 3.1 Startpanel (zentral, eingeblendet beim Laden)

Beim ersten Öffnen der Seite ist ein zentriertes, halbtransparentes Panel sichtbar. Es enthält:

| Element | Beschreibung |
|---|---|
| **Überschrift** | „🎵 Music Visualizer" mit dem Untertitel „Deine Musik. Dein Video. Dein Style." |
| **Apple-Music-Playlist-Link** | Ein Texteingabefeld für eine optionale Playlist-URL. |
| **Hintergrundvideo auswählen** | Eine Dateiauswahl für ein lokales Video. |
| **Einzelne Lyrics-Datei** | Eine Dateiauswahl für eine einzelne `.lrc`- oder `.lcr`-Datei. |
| **Lyrics-Ordner mit Unterordnern** | Eine Ordnerauswahl, die mehrere Lyrics-Dateien aus Unterordnern laden kann. |
| **Coverbild** | Eine optionale Dateiauswahl für ein Coverbild. |
| **Feste Animationsfarbe** | Ein Farbwähler (Standard: `#55ff9b` – ein Grün-Ton). |
| **▶ Alles starten** | Startet die Visualisierung. |
| **⛶ Vollbild** | Aktiviert den Vollbildmodus. |

### 3.2 Visualisierungs-Ansicht (sichtbar nach dem Start)

Nach dem Klick auf **„▶ Alles starten"** wird das Panel ausgeblendet und folgende Elemente werden angezeigt:

| Element | Position | Beschreibung |
|---|---|---|
| **Hintergrundvideo** | Vollbild, Hintergrund | Ein loopendes Video, das den gesamten Bildschirm bedeckt. |
| **Abdunkelungsschicht** | Vollbild | Ein leichter Farbverlauf, der das Video abdunkelt, damit Text lesbar bleibt. |
| **Coverbild** | Oben links | Ein quadratisches Albumcover (76 × 76 px, standardmäßig grau, falls kein Bild gewählt). |
| **Titel-/Statusanzeige** | Oben links (neben dem Cover) | Zeigt den Namen der aktuellen Lyrics-Datei und den Status (z. B. „Visualizer läuft"). |
| **Pulsierender Kreis („Orb")** | Oben rechts | Ein leuchtender Kreis in der gewählten Animationsfarbe, der in regelmäßigen Abständen pulsiert. |
| **Lyrics-Anzeige** | Mittig, zentriert | Zeigt den aktuellen Liedtext in großer, fetter Schrift mit schwarzer Kontur. |
| **Warteschlangen-Info** | Unten, über der Symbolleiste | Zeigt z. B. „Lyrics 3 / 10 · 3/song.lrc". |
| **Fortschrittsbalken** | Ganz unten | Ein dünner, farbiger Balken, der den Fortschritt des Videos anzeigt. |

### 3.3 Symbolleiste (unten, nach dem Start sichtbar)

| Button | Beschriftung | Funktion |
|---|---|---|
| ▶ | **▶ Start** | Setzt die Visualisierung fort (nach einer Pause). |
| Ⅱ | **Ⅱ Pause** | Pausiert Video, Lyrics und Animationen. |
| ⏮ | **⏮ Lyrics zurück** | Springt zur vorherigen Lyrics-Datei in der Warteschlange. |
| ⏭ | **Lyrics weiter ⏭** | Springt zur nächsten Lyrics-Datei in der Warteschlange. |
| ⚙ | **⚙** | Öffnet das Einstellungs-Panel erneut. |
| ⛶ | **⛶ Vollbild** | Aktiviert den Vollbildmodus (wird zu „⛶ Vollbild aktiv", wenn bereits aktiv). |

---

## 4. Bedienung – Schritt für Schritt

### 4.1 Ersteinrichtung und Start

1. **Öffnen Sie die Seite** `index.html` in einem Browser.
2. **(Optional)** Geben Sie im Feld **„Apple-Music-Playlist-Link"** eine gültige URL ein (z. B. `https://music.apple.com/...`).
3. **Klicken Sie auf „Hintergrundvideo auswählen"** und wählen Sie eine lokale Videodatei.
4. **Laden Sie Lyrics** auf eine der folgenden Weisen:
   - **Einzelne Datei:** Klicken Sie auf **„Einzelne Lyrics-Datei (.lrc oder .lcr)"** und wählen Sie eine Datei.
   - **Mehrere Dateien aus einem Ordner:** Klicken Sie auf **„Lyrics-Ordner mit Unterordnern auswählen"** und wählen Sie einen Ordner. Die Dateien werden numerisch sortiert (1, 2, …, 10).
5. **(Optional)** Klicken Sie auf **„Coverbild (optional)"** und wählen Sie ein Bild.
6. **(Optional)** Passen Sie die **Animationsfarbe** über den Farbwähler an.
7. **Klicken Sie auf „▶ Alles starten"**.

> **Was beim Start passiert:**
> - Der macOS-Kurzbefehl **„Start"** wird aufgerufen (erfordert eine Bestätigung beim ersten Mal).
> - Falls ein Playlist-Link eingegeben wurde, öffnet sich die Apple-Music-Seite in einem neuen Tab.
> - Der Vollbildmodus wird aktiviert.
> - Das Hintergrundvideo startet (falls ausgewählt).
> - Lyrics und Animationen beginnen.
> - Das Einstellungs-Panel wird ausgeblendet, die Symbolleiste eingeblendet.

### 4.2 Steuerung während der Visualisierung

- **Pause:** Klicken Sie auf **„Ⅱ Pause"** in der Symbolleiste. Video, Lyrics und Animationen werden angehalten.
- **Fortsetzen:** Klicken Sie auf **„▶ Start"** in der Symbolleiste.
- **Lyrics wechseln:** Nutzen Sie **„⏮ Lyrics zurück"** oder **„Lyrics weiter ⏭"**, um durch die Warteschlange zu blättern. Der Zeitgeber wird dabei auf null zurückgesetzt.
- **Vollbild:** Klicken Sie auf **„⛶ Vollbild"**, um in den Vollbildmodus zu wechseln. Der Button-Text ändert sich zu „⛶ Vollbild aktiv".
- **Einstellungen:** Klicken Sie auf **„⚙"**, um das Einstellungs-Panel erneut zu öffnen (z. B. um Video oder Lyrics zu ändern).

### 4.3 Lyrics-Formate

Die Anwendung unterstützt das Standard-**LRC-Format** mit Zeitstempeln:

```
[00:12.00]Erster Text
[00:15.30]Zweiter Text
[01:02.45]Dritter Text
```

- **Minuten** und **Sekunden** sind erforderlich.
- **Millisekunden** (nach `.` oder `:`) sind optional.
- Mehrere Zeitstempel pro Zeile werden unterstützt.
- Zeilen ohne Text werden ignoriert.
- Die Dateiendung muss `.lrc` oder `.lcr` sein (Groß-/Kleinschreibung egal).

---

## 5. Eingaben und Ausgaben

### 5.1 Eingaben

| Eingabe | Typ | Pflicht? | Beschreibung |
|---|---|---|---|
| Apple-Music-Playlist-Link | URL-Textfeld | Nein | Muss auf `music.apple.com` oder `itunes.apple.com` zeigen. |
| Hintergrundvideo | Datei (lokal) | Nein | Wird als `<video>`-Quelle geladen. |
| Lyrics-Datei(en) | `.lrc` / `.lcr` | Empfohlen | Einzelne Datei oder ganzer Ordner. |
| Coverbild | Datei (lokal) | Nein | Wird als `<img>` angezeigt. |
| Animationsfarbe | Farbwähler | Nein | Standard: `#55ff9b`. |

### 5.2 Ausgaben

| Ausgabe | Beschreibung |
|---|---|
| Hintergrundvideo | Loopendes Video im Vollbild. |
| Lyrics-Text | Wird zeitgesteuert in der Bildschirmmitte angezeigt. |
| Pulsierender Kreis | Pulsiert alle ~1,35 Sekunden in der gewählten Farbe. |
| Fortschrittsbalken | Zeigt den Abspiel-Fortschritt des Videos unten am Bildschirm. |
| Warteschlangen-Info | Zeigt die aktuelle Position in der Lyrics-Warteschlange. |
| Statusmeldung | Oben links unter dem Titel (z. B. „Visualizer läuft", „Visualizer pausiert"). |

---

## 6. Typische Probleme und Fehlerbehebung

### 6.1 Der macOS-Kurzbefehl „Start" wird nicht ausgeführt

- **Ursache:** Der Kurzbefehl ist möglicherweise nicht installiert oder der Browser hat das Aufrufen von `shortcuts://`-Links blockiert.
- **Lösung:**
  1. Stellen Sie sicher, dass der Kurzbefehl **„Start"** in der macOS-Kurzbefehle-App installiert ist.
  2. Der iCloud-Link zum Kurzbefehl befindet sich in der Datei `shortcut.txt` im Repository.
  3. Safari kann beim ersten Aufruf eine Bestätigung anfordern – bestätigen Sie diese.

### 6.2 Video startet nicht automatisch

- **Mögliche Ursache:** Der Browser blockiert das automatische Abspielen von Videos.
- **Im Quellcode vorgesehene Meldung:** „Video konnte nicht automatisch starten."
- **Lösung:** Klicken Sie in der Symbolleiste auf **„▶ Start"**, um das Video manuell fortzusetzen.

### 6.3 Lyrics werden nicht angezeigt

- **Mögliche Ursachen:**
  - Die Datei hat keine gültigen Zeitstempel im LRC-Format.
  - Die Dateiendung ist nicht `.lrc` oder `.lcr`.
  - Die Datei konnte nicht gelesen werden (z. B. falsches Encoding).
- **Im Quellcode vorgesehene Meldungen:**
  - „Keine .lrc- oder .lcr-Dateien gefunden."
  - „Keine zeitgestempelten Lyrics gefunden."
- **Lösung:** Überprüfen Sie das Format Ihrer Lyrics-Dateien. Jeder Text muss mit einem Zeitstempel wie `[MM:SS.xx]` beginnen.

### 6.4 Vollbild wird nicht aktiviert

- **Im Quellcode vorgesehene Meldung:** „Vollbild nicht verfügbar – bitte über das Browsermenü aktivieren."
- **Lösung:** Aktivieren Sie den Vollbildmodus manuell über das Browsermenü (z. B. `F11` unter Windows, `Cmd+Ctrl+F` unter macOS in Safari).

### 6.5 Apple-Music-Link wird abgelehnt

- **Ursache:** Die eingegebene URL zeigt nicht auf `music.apple.com` oder `itunes.apple.com`.
- **Im Quellcode vorgesehene Meldung:** „Bitte einen gültigen Apple-Music-Link eingeben."
- **Lösung:** Prüfen Sie, ob die URL mit `https://music.apple.com/` oder `https://itunes.apple.com/` beginnt.

### 6.6 Lyrics-Warteschlange ist leer nach Ordnerauswahl

- **Mögliche Ursachen:**
  - Der Ordner enthält keine `.lrc`- oder `.lcr`-Dateien.
  - Die Dateien haben keine gültigen Zeitstempel.
- **Lösung:** Stellen Sie sicher, dass der Ordner Unterverzeichnisse mit `.lrc`- oder `.lcr`-Dateien enthält.

---

## 7. Datenschutz und Berechtigungen

| Aspekt | Details |
|---|---|
| **Server-Kommunikation** | **Nein.** Die Anwendung ist vollständig clientseitig. Es werden keine Daten an einen Server gesendet. |
| **Dateizugriff** | Die Anwendung nutzt die Browser-API `URL.createObjectURL`, um lokal ausgewählte Dateien (Video, Lyrics, Cover) im Arbeitsspeicher zu verarbeiten. Die Dateien werden **nicht hochgeladen**. |
| **Ordnerzugriff** | Die Option „Lyrics-Ordner mit Unterordnern" verwendet das Attribut `webkitdirectory`, um den Zugriff auf eine lokale Ordnerstruktur zu ermöglichen. Auch hier findet **kein Upload** statt. |
| **macOS-Kurzbefehl** | Der Aufruf von `shortcuts://run-shortcut?name=Start` löst den lokalen macOS-Kurzbefehl aus. Was dieser Kurzbefehl tut, ist **im Quellcode der Webanwendung nicht eindeutig erkennbar** – es hängt von der Konfiguration des Kurzbefehls ab. |
| **Apple Music** | Ein eingegebener Playlist-Link wird nur in einem neuen Browser-Tab geöffnet. Die URL wird **nicht an Dritte übertragen**. |
| **Cookies / Tracking** | Im Quellcode sind **keine Cookies, Tracker oder Analyse-Tools** erkennbar. |

---

## 8. FAQ

### F: Welche Lyrics-Dateiformate werden unterstützt?

**A:** Die Anwendung unterstützt Dateien mit der End
