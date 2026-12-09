<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# coolvisualize – Support-Dokumentation

- **Website-Name:** coolvisualize
- **Vermuteter Zweck:** Musikvisualizer für Videos und zeitgestempelte Lyrics mit Hintergrundvideo, optionalem Coverbild, farbigen Animationen, Lyrics-Warteschlange und macOS-Kurzbefehl
- **Quellcode-Pfad:** `coolvisualize`
- **Datum der Erstellung:** 16.03.2026

> Der Quellcode besteht aus einer einzelnen HTML-Anwendung (`coolvisualize/index.html`) und einer Verknüpfung zu einem macOS-Kurzbefehl (`coolvisualize/shortcut.txt`). Die tatsächliche Funktionsweise des macOS-Kurzbefehls „Start“ ist im Quellcode nicht eindeutig erkennbar, da die Inhalte des Kurzbefehls nicht vorliegen.

---

## 1. Überblick

**coolvisualize** ist eine lokale Visualizer-Anwendung für den Browser. Mit ihr können Besucher:

- ein Hintergrundvideo auswählen,
- einzelne Lyrical-Dateien oder einen Ordner mit Lyrical-Dateien laden,
- die Lyrical-Dateien in einer numerisch sortierten Warteschlange anzeigen,
- ein optionales Coverbild einblenden,
- eine feste Animationsfarbe auswählen,
- eine Apple-Music-Playlist in einem neuen Tab öffnen,
- Video und Lyrics gemeinsam starten, pausieren und fortsetzen,
- zwischen Lyrics-Dateien wechseln,
- die Darstellung in den Vollbildmodus versetzen.

Die Website ist offenbar für **macOS in Verbindung mit Safari** konzipiert. Das ergibt sich aus der Integration mit dem macOS-Kurzbefehl „Start“ über die URL-Schemabehandlung `shortcuts://`.

**Im Quellcode nicht eindeutig erkennbar:**

- ob der macOS-Kurzbefehl „Start“ auf einem anderen System oder ohne den passenden Kurzbefehl automatisch ein Ersatzprogramm startet,
- welche zusätzlichen Aktionen der macOS-Kurzbefehl ausführt,
- ob die Website als öffentlicher Webserver, lokale Datei oder in einer speziellen App verwendet wird,
- ob die Lyrics- und Videodaten dauerhaft gespeichert werden,
- welche Videoformate der verwendete Browser unterstützt.

---

## 2. Voraussetzungen

### Für die grundlegende Browserfunktionen

Für die Auswahl von Dateien und die Darstellung im Browser wird Folgendes vorausgesetzt:

- ein aktueller Browser mit Unterstützung für die HTML-Eingabe `type="file"`,
- Unterstützung für die Verzeichnisauswahl über `webkitdirectory`,
- Unterstützung für JavaScript,
- Unterstützung für das Vollbild-API des Browsers.

Die Auswahl eines Ordners mit Unterordnern funktioniert besonders zuverlässig in Chromium-basierten Browsern. **Im Quellcode nicht eindeutig erkennbar** ist, ob die Verzeichnisauswahl in allen Zielbrowsern identisch funktioniert.

### Für die vollständige Integration

- ein macOS-System,
- ein in der macOS-Kurzbefehle-App verfügbarer Kurzbefehl mit der Bezeichnung **„Start“**,
- eine Safari-Version, die externe Kurzbefehle über `shortcuts://` öffnen kann.

Beim ersten Aufruf kann macOS beziehungsweise Safari nach einer Bestätigung fragen. Diese Bestätigung wird in der Oberfläche nicht automatisch vorausgesetzt.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Hauptoberfläche

Beim Öffnen ist zunächst ein zentrales Einstellungsfenster mit der Überschrift **„🎵 Music Visualizer“** sichtbar.

Darunter stehen der Untertitel **„Deine Musik. Dein Video. Dein Style.“** sowie die Eingabemöglichkeiten und Schaltflächen.

### 3.2 Kopfbereich

Oben links befinden sich:

- ein quadratisches Coverbild,
- der Name des aktuell ausgewählten Lyrics-Videos,
- ein Statushinweis, anfangs **„Bereit zum Starten“**.

Der Coverbereich ist zunächst grau, solange kein Coverbild ausgewählt wurde.

### 3.3 Farbige Kreisanimation

Oben rechts ist ein leuchtender grüner Kreis zu sehen. Während der Visualizer läuft, wird dieser regelmäßig größer und leuchtet stärker.

Die Pulsbewegung ist **simuliert**. Sie wird nicht aus der tatsächlichen Musik oder der Videolautstärke berechnet.

### 3.4 Lyrics-Bereich

In der Bildschirmmitte wird der aktuelle Liedtext angezeigt. Vor dem Start steht dort:

> Wähle deine Lyrics aus

Während der Wiedergabe erscheinen dort die zeitgestempelten Textzeilen der aktuell ausgewählten Lyrical-Datei.

### 3.5 Untere Werkzeugleiste

Nach dem Start wird am unteren Bildschirmrand eine Werkzeugleiste mit folgenden Schaltflächen eingeblendet:

- **„▶ Start“**
- **„Ⅱ Pause“**
- **„⏮ Lyrics zurück“**
- **„Lyrics weiter ⏭“**
- **„⚙“**
- **„⛶ Vollbild“**

Oberhalb der Werkzeugleiste zeigt eine kurze Informationsanzeige, welcher Eintrag der Lyrics-Warteschlange aktiv ist.

### 3.6 Fortschrittsanzeige

Am untersten Bildschirmrand befindet sich eine dünne grüne Linie. Sie zeigt den Fortschritt des ausgewählten Hintergrundvideos an.

Die Anzeige wird nur gefüllt, wenn die Videodauer bekannt und größer als null ist.

### 3.7 Anpassung für kleinere Bildschirme

Bis zu einer Bildschirmbreite von 520 Pixeln werden Cover, Track-Anzeige, Kreis und Werkzeugleiste verkleinert beziehungsweise neu positioniert.

---

## 4. Eingaben und Ausgaben

### 4.1 Apple-Music-Playlist-Link

**Beschriftung:**

> Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)

**Eingabefeld:** `playlist`

**Beispielplatzhalter:**

```text
https://music.apple.com/...
```

Akzeptiert werden ausschließlich URLs mit einem dieser Hostnamen:

- `music.apple.com`
- `itunes.apple.com`

Andere Hostnamen werden abgelehnt.

**Ausgabe bei Fehler:**

> Bitte einen gültigen Apple-Music-Link eingeben.

Beim Start öffnet die Website den Link zusätzlich in einem neuen Browser-Tab. Es wird keine Playlist automatisch in die Visualizer-Warteschlange eingelesen.

### 4.2 Hintergrundvideo

**Beschriftung:**

> Hintergrundvideo auswählen

**Eingabefeld:** `videoFile`

Es kann eine einzelne Videodatei ausgewählt werden. Die Datei wird lokal in das HTML-`<video>`-Element eingebunden.

**Ausgabe:**

- Das Video wird als Hintergrund dargestellt.
- Beim Start wird es von Beginn abgespielt.
- Die untere Fortschrittslinie zeigt den Wiedergabefortschritt.

Unterstützte Container- und Codec-Formate sind nicht ausdrücklich angegeben. Sie hängen daher vom verwendeten Browser und Betriebssystem ab.

### 4.3 Einzelne Lyrics-Datei

**Beschriftung:**

> Einzelne Lyrics-Datei (.lrc oder .lcr)

**Eingabefeld:** `lyricsFile`

Es kann eine einzelne Datei mit einer der folgenden Endungen ausgewählt werden:

- `.lrc`
- `.lcr`

Die Endung wird ohne Rücksicht auf Groß- und Kleinschreibung erkannt. Unerwartete Leerzeichen am Ende des Dateinamens werden beim Prüfen toleriert.

### 4.4 Lyrics-Ordner

**Beschriftung:**

> Lyrics-Ordner mit Unterordnern auswählen

**Eingabefeld:** `folderFiles`

Der Ordner kann mehrere Unterordner enthalten. Die dort gefundenen Dateien werden nach ihrem relativen Pfad sortiert.

Der Hilfetext nennt folgendes Beispiel:

```text
1/song.lrc, 2/song.lrc, 10/song.lrc.
```

Die Sortierung erfolgt numerisch. Dadurch wird beispielsweise folgende Reihenfolge verwendet:

1. `1/song.lrc`
2. `2/song.lrc`
3. `10/song.lrc`

Nicht `.lrc`- oder `.lcr`-Dateien werden ignoriert. Doppelte relative Pfade werden nur einmal übernommen.

### 4.5 Coverbild

**Beschriftung:**

> Coverbild (optional)

**Eingabefeld:** `coverFile`

Das ausgewählte Bild erscheint oben links in der Website.

### 4.6 Animationsfarbe

**Beschriftung:**

> Feste Animationsfarbe

**Eingabefeld:** `accent`

Die Farbe kann über die HTML-Farbwahl geändert werden. Sie wirkt auf:

- den Kreis,
- die Leuchteffekte des Kreises,
- die Fortschrittsanzeige,
- die Hintergrundfarbe der Schaltflächen **„▶ Alles starten“** und **„▶ Start“**.

Die Farbe bleibt fest. Es findet kein automatischer Farbwechsel statt.

---

## 5. Bedienung Schritt für Schritt

### 5.1 Vorbereiten

1. Öffnen Sie die Website im Browser.
2. Wählen Sie bei Bedarf einen Apple-Music-Playlist-Link ein.
3. Wählen Sie ein Hintergrundvideo aus.
4. Wählen Sie entweder:
   - eine einzelne Lyrics-Datei oder
   - einen Ordner mit Lyrics-Dateien.
5. Wählen Sie optional ein Coverbild aus.
6. Wählen Sie bei Bedarf eine andere Animationsfarbe.

### 5.2 Lyrics-Datei laden

Nach der Auswahl einer einzelnen Datei oder eines Ordners erscheint in der Statusanzeige:

```text
X Lyrics-Datei(en) geladen
```

Die Warteschlangeninformation zeigt anschließend:

```text
Lyrics 1 / X · relativer Pfad der Datei
```

Wenn keine unterstützten Lyrics-Dateien gefunden wurden, erscheint:

> Keine .lrc- oder .lcr-Dateien gefunden.

und der Status lautet:

> Keine Lyrics geladen

### 5.3 Visualizer starten

1. Betätigen Sie **„▶ Alles starten“**.
2. Die Website versucht, den macOS-Kurzbefehl **„Start“** zu öffnen.
3. Falls ein Playlist-Link eingetragen wurde, wird die Apple-Music-Seite zusätzlich in einem neuen Tab geöffnet.
4. Die Website versucht, in den Vollbildmodus zu wechseln.
5. Das Hintergrundvideo beginnt – sofern eine Videodatei ausgewählt wurde – bei `00:00`.
6. Das Einstellungsfenster wird ausgeblendet.
7. Die untere Werkzeugleiste wird eingeblendet.
8. Der Status lautet:

> Visualizer läuft

Die Lyrics beginnen zeitgleich mit dem Startzeitpunkt des Visualizers.

### 5.4 Pausieren und fortsetzen

- **„Ⅱ Pause“** stoppt Video, Lyrics-Zeitberechnung und Kreisanimation.
- Der Status lautet danach:

> Visualizer pausiert

- **„▶ Start“** setzt die Wiedergabe fort.

Beim Fortsetzen wird das Video – falls vorhanden – an seiner bisherigen Position weitergeführt.

### 5.4.1 Zwischen Lyrics-Dateien wechseln

- **„Lyrics weiter ⏭“** wählt den nächsten Eintrag der Warteschlange.
- **„⏮ Lyrics zurück“** wählt den vorherigen Eintrag.

Beim Wechsel:

1. Der Dateiname oben links wird aktualisiert.
2. Die neue Datei wird geladen.
3. Die Lyrics-Zeit wird auf null zurückgesetzt.
4. Der aktuelle Liedtext wird zurückgesetzt.
5. Die Warteschlangeninformation wird aktualisiert.

Am Ende beziehungsweise Anfang der Liste haben die Schaltflächen keine weitere Wirkung.

### 5.5 Einstellungen erneut öffnen

Betätigen Sie **„⚙“** in der unteren Werkzeugleiste.

Das zentrale Einstellungsfenster wird wieder eingeblendet. Das Video und die laufende Visualisierung werden dadurch nicht ausdrücklich pausiert.

### 5.6 Vollbild

Der Vollbildmodus kann über folgende Schaltflächen aktiviert werden:

- **„⛶ Vollbild“** im Einstellungsfenster,
- **„⛶ Vollbild“** in der unteren Werkzeugleiste.

Ist der Vollbildmodus aktiv, ändert sich die Beschriftung der Werkzeugleisten-Schaltfläche zu:

> ⛶ Vollbild aktiv

Das Beenden des Vollbildmodus erfolgt über das Browser- oder macOS-Menü.

---

## 6. Unterstütztes LRC-Format

Die Website erkennt timegestempelte Textzeilen nach dem Grundmuster:

```text
[mm:ss]
[mm:ss.x]
[mm:ss.xxx]
```
