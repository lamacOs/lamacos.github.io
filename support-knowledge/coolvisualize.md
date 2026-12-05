<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# coolvisualize

**Vermuteter Zweck:** `coolvisualize` ist eine browserbasierte Music-Visualizer-Seite. Sie kann ein Hintergrundvideo, ein Coverbild, zeitgestempelte Lyrics aus `.lrc`- oder `.lcr`-Dateien sowie eine feste Animationsfarbe anzeigen. Optional kann ein Apple-Music-Playlist-Link geöffnet und ein macOS-Kurzbefehl namens **„Start“** aufgerufen werden.

**Quellcode-Pfad:** `coolvisualize`  
**Relevante Dateien:** `coolvisualize/index.html`, `coolvisualize/shortcut.txt`  
**Datum der Erstellung:** 08.03.2025

> **Hinweis zur Quellcodebasis:** Die Angaben in dieser Dokumentation beziehen sich auf den bereitgestellten Quellcode. Im Quellcode nicht eindeutig erkennbare Funktionen werden ausdrücklich als solche gekennzeichnet.

---

## 1. Überblick

Die Website besteht aus zweiHauptbereichen:

1. **Start-/Einstellungsbereich** mit Datei- und Linkauswahl
2. **Visualizer-Ansicht** mit Video, Cover, Titel, Status, Lyrics, Puls-Kreis und Bedienleiste

Die Seite ist vollständig in einer HTML-Datei umgesetzt. Das Styling und die Bedienlogik werden direkt über HTML, CSS und JavaScript gesteuert.

### Haupteigenschaften

- Hintergrundvideo aus einer lokalen Datei
- Einzelnes Coverbild aus einer lokalen Datei
- Einzelne Lyrics-Datei im Format `.lrc` oder `.lcr`
- Auswahl eines gesamten Ordners mit mehreren Lyrics-Dateien
- Numerische Sortierung der Ordnerstruktur, beispielsweise `1`, `2`, `10`
- Anzeige zeitgestempelter Lyrics
- Navigation zwischen mehreren Lyrics-Dateien
- Starten, Pausieren und Fortsetzen
- Vollbildmodus
- Einstellbare, feste Animationsfarbe
- Optionaler Apple-Music-Playlist-Link
- Optionaler Aufruf eines macOS-Kurzbefehls namens **„Start“**
- Simulierte Puls-Animation

---

## 2. Voraussetzungen

### Für die normale Visualizer-Funktion

- Ein aktueller Browser mit JavaScript-Unterstützung
- Zugriff auf lokale Dateien
- Für eine Videoanzeige wird eine vom Browser unterstützte Videodatei benötigt
- Für eine Lyrics-Anzeige werden `.lrc`- oder `.lcr`-Dateien benötigt

Die Dateityp der Videoauswahl ist im Quellcode nicht auf eine bestimmte Erweiterung beschränkt. Ob der Browser eine gewählte Datei abspielen kann, hängt daher vom Format und vom Browser ab. **Im Quellcode nicht eindeutig erkennbar** ist, welche Videoformate ausdrücklich unterstützt werden.

### Für den Apple-Music-Link

Es wird eine URL mit einem der Hostnamen:

- `music.apple.com`
- `itunes.apple.com`

akzeptiert. Andere Hostnamen werden abgelehnt.

### Für den macOS-Kurzbefehl

Der Start versucht, den Kurzbefehl **„Start“** über die Adresse `shortcuts://run-shortcut` aufzurufen. Das setzt voraus, dass:

- die Seite in einem Browser auf einem Apple-System mit der App „Kurzbefehle“ ausgeführt wird,
- ein entsprechender Kurzbefehl mit dem Namen **„Start“** verfügbar ist,
- der Browser oder das Betriebssystem den Aufruf zulässt.

Die im Projekt enthaltene Datei `shortcut.txt` enthält einen Verweis auf einen iCloud-Kurzbefehl. **Im Quellcode nicht eindeutig erkennbar** ist, ob dieser Kurzbefehl bereits importiert, eingerichtet oder auf dem verwendeten Gerät verfügbar ist.

---

## 3. Sichtbare Bereiche

## 3.1 Start- und Einstellungsbereich

Beim Öffnen der Seite ist ein mittig platziertes Panel mit der Überschrift **„🎵 Music Visualizer“** und dem Untertitel **„Deine Musik. Dein Video. Dein Style.“** sichtbar.

Das Panel enthält die folgenden Eingaben und Schaltflächen:

- **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“**
- **„Hintergrundvideo auswählen“**
- **„Einzelne Lyrics-Datei (.lrc oder .lcr)“**
- **„Lyrics-Ordner mit Unterordnern auswählen“**
- **„Coverbild (optional)“**
- **„Feste Animationsfarbe“**
- **„▶ Alles starten“**
- **„⛶ Vollbild“**

Das Panel kann nach dem Start ausgeblendet und über die Schaltfläche **„⚙“** in der unteren Bedienleiste wieder eingeblendet werden.

### Apple-Music-Playlist-Link

Das Eingabefeld ist mit dem Platzhalter `https://music.apple.com/...` versehen.

Ein Link wird erst beim Klick auf **„▶ Alles starten“** geöffnet. Die Validierung akzeptiert ausschließlich die oben genannten Apple-Music-Hostnamen.

### Hintergrundvideo

Über **„Hintergrundvideo auswählen“** kann eine lokale Videodatei ausgewählt werden. Die Datei wird lokal über eine temporäre Browser-Objekt-URL geladen; im Quellcode ist kein Upload auf einen Server erkennbar.

### Lyrics-Datei

Über **„Einzelne Lyrics-Datei (.lrc oder .lcr)“** kann eine einzelne Datei ausgewählt werden.

### Lyrics-Ordner

Über **„Lyrics-Ordner mit Unterordnern auswählen“** kann ein ganzer Ordner ausgewählt werden. Die Auswahl unterstützt mehrere Dateien und ordnerübergreifend verschachtelte Unterordner.

Der Quellcode weist ausdrücklich darauf hin, dass beispielsweise folgende Struktur unterstützt wird:

```text
1/song.lrc
2/song.lrc
10/song.lrc
```

Innerhalb der Auswahl werden nur Dateien mit der Endung `.lrc` oder `.lcr` übernommen. Groß-/Kleinschreibung und Leerzeichen am Ende des Dateinamens werden bei der Dateierkennung berücksichtigt.

### Coverbild

Über **„Coverbild (optional)“** kann ein lokales Bild ausgewählt werden. Es wird links oben in einem abgerundeten Quadrat angezeigt.

### Animationsfarbe

Das Farbfeld **„Feste Animationsfarbe“** ist standardmäßig auf einen grünen Farbton eingestellt. Eine Änderung wirkt sich unmittelbar auf den leuchtenden Kreis und den Fortschrittsbalken aus.

Die Farbe bleibt ausdrücklich fest. Es gibt keine automatische Farbrotation.

---

## 3.2 Visualizer-Ansicht

Nach dem Start wird das Einstellungspanel ausgeblendet und die Bedienleiste am unteren Bildschirmrand eingeblendet.

### Hintergrundvideo

Das ausgewählte Video wird als Hintergrund über die gesamte Seite gelegt. Es läuft in Schleife und wird so angepasst, dass die Bildschirmfläche ausgefüllt wird.

Ein leichter dunkler Verlauf liegt über dem Hintergrund, um Titel und Lyrics lesbarer zu machen.

### Cover und Titel

Links oben werden angezeigt:

1. das Coverbild,
2. der Name der aktuell ausgewählten Lyrics-Datei,
3. der Status.

Mögliche Statusmeldungen sind unter anderem:

- **„Bereit zum Starten“**
- **„… Lyrics-Datei(en) geladen“**
- **„Keine Lyrics geladen“**
- **„Visualizer läuft“**
- **„Visualizer pausiert“**
- **„Video konnte nicht automatisch starten.“**
- **„Vollbild nicht verfügbar – bitte über das Browsermenü aktivieren.“**

### Puls-Kreis

Oben rechts befindet sich ein leuchtender Kreis. Dieser wird in einem festen Rhythmus vergrößert und wieder verkleinert.

Die Pulsbewegung ist **simuliert**. Sie wird nicht aus der tatsächlichen Audio- oder Videofrequenz berechnet.

### Lyrics

In der Bildschirmmitte werden die aktuell zeitgestempelten Lyrics angezeigt. Die Schriftgröße passt sich an die Bildschirmbreite an.

Der Text wird nur während der Wiedergabe beziehungsweise nach dem Pausieren anhand der verstrichenen Visualizer-Zeit aktualisiert.

### Warteschlangeninformation

Oberhalb der unteren Bedienleiste erscheint eine Information in der Form:

```text
Lyrics 1 / 3 · 1/song.lrc
```

Sie zeigt die Position in der Warteschlange und den relativen Pfad der aktuellen Datei.

### Fortschrittsbalken

Am unteren Bildschirmrand befindet sich ein dünner Fortschrittsbalken. Er zeigt den Fortschritt des Hintergrundvideos an.

Der Balken wird nur gefüllt, wenn die Videodauer korrekt ermittelt werden kann.

---

## 3.3 Untere Bedienleiste

Nach dem Start sind folgende Schaltflächen sichtbar:

| Schaltfläche | Funktion |
|---|---|
| **„▶ Start“** | Setzt einen pausierten Visualizer fort |
| **„Ⅱ Pause“** | Pausiert Video, Lyrics und Puls-Animation |
| **„⏮ Lyrics zurück“** | Wechselt zur vorherigen Lyrics-Datei |
| **„Lyrics weiter ⏭“** | Wechselt zur nächsten Lyrics-Datei |
| **„⚙“** | Blendet das Einstellungspanel wieder ein |
| **„⛶ Vollbild“** | Aktiviert den Vollbildmodus |

Die Beschriftung der Vollbildschaltfläche ändert sich im Vollbildmodus zu **„⛶ Vollbild aktiv“**.

---

# 4. Bedienung

## 4.1 Vorbereitung

1. Öffnen Sie die Website `coolvisualize/index.html` in einem modernen Browser.
2. Wählen Sie bei Bedarf unter **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“** einen Apple-Music-Link ein.
3. Wählen Sie unter **„Hintergrundvideo auswählen“** ein lokales Video aus.
4. Wählen Sie entweder:
   - eine einzelne Datei unter **„Einzelne Lyrics-Datei (.lrc oder .lcr)“**, oder
   - einen Ordner unter **„Lyrics-Ordner mit Unterordnern auswählen“**.
5. Wählen Sie bei Bedarf unter **„Coverbild (optional)“** ein Coverbild aus.
6. Passen Sie bei Bedarf die Farbe unter **„Feste Animationsfarbe“** an.

Die Dateiauswahl kann auch vor dem Start jederzeit geändert werden.

## 4.2 Lyrics einzeln laden

1. Klicken Sie auf **„Einzelne Lyrics-Datei (.lrc oder .lcr)“**.
2. Wählen Sie eine `.lrc`- oder `.lcr`-Datei aus.
3. Die Statusanzeige meldet die Anzahl der geladenen Lyrics-Dateien.
4. Falls keine gültigen Zeitstempel vorhanden sind, erscheint der Hinweis **„Keine zeitgestempelten Lyrics gefunden.“**

## 4.3 Mehrere Lyrics aus einem Ordner laden

1. Klicken Sie auf **„Lyrics-Ordner mit Unterordnern auswählen“**.
2. Wählen Sie den gewünschten Ordner aus.
3. Die Website übernimmt nur `.lrc`- und `.lcr`-Dateien.
4. Die Dateien werden numerisch nach ihrem relativen Pfad sortiert.
5. Die Reihenfolge wird unterhalb der Lyrics in der Warteschlangeninformation angezeigt.

Beispiel:

```text
1/erster.lrc
2/zweiter.lrc
10/zehnter.lrc
```

Die Reihenfolge ist dann:

1. `1/erster.lrc`
2. `2/zweiter.lrc`
3. `10/zehnter.lrc`

## 4.4 Visualizer starten

1. Klicken Sie auf **„▶ Alles starten“**.
2. Die Website versucht:
   - den macOS-Kurzbefehl **„Start“** aufzurufen,
   - einen angegebenen Apple-Music-Link in einem neuen Tab zu öffnen,
   - den Vollbildmodus zu aktivieren,
   - das Hintergrundvideo abzuspielen,
   - Lyrics und Puls-Animation zu starten.
3. Das Einstellungspanel wird ausgeblendet.
4. Die untere Bedienleiste wird eingeblendet.
5. Der Status wechselt zu **„Visualizer läuft“**.

Ohne ausgewähltes Video kann der Visualizer trotzdem gestartet werden. In diesem Fall laufen Lyrics-Anzeige und Puls-Animation, während kein Hintergrundvideo vorhanden ist.

## 4.5 Pausieren und fortsetzen

### Pausieren

1. Klicken Sie in der unteren Bedienleiste auf **„Ⅱ Pause“**.
2. Das Video wird pausiert.
3. Die Lyrics-Zeitmessung und die Puls-Animation werden angehalten.
4. Der Status zeigt **„Visualizer pausiert“**.

### Fortsetzen

1. Klicken Sie auf **„▶ Start“**.
2. Das Video wird – sofern vorhanden – fortgesetzt.
3. Lyrics und Puls-Animation laufen wieder.
4. Der Status zeigt **„Visualizer läuft“**.

## 4.6 Zwischen Lyrics-Dateien wechseln

### Zur nächsten Datei

Klicken Sie auf **„Lyrics weiter ⏭“**. Wenn noch eine weitere Datei vorhanden ist, wird diese geladen und die interne Zeitmessung zurückgesetzt.

### Zur vorherigen Datei

Klicken Sie auf **„⏮ Lyrics zurück“**. Wenn eine vorherige Datei vorhanden ist, wird diese geladen und die interne Zeitmessung zurückgesetzt.

Am Anfang bzw. Ende der Liste bewirken diese Schaltflächen keine Navigation.

## 4.7 Einstellungen erneut öffnen

1. Klicken Sie in der unteren Bedienleiste auf **„⚙“**.
2. Das Einstellungspanel wird wieder über der Visualizer-Ansicht eingeblendet.
3. Änderungen an Video, Cover, Lyrics, Farbe oder Playlist-Link können vorgenommen werden.

**Im Quellcode nicht eindeutig erkennbar** ist, ob das er
