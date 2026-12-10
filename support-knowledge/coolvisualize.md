<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# coolvisualize – Support-Dokumentation

**Website:** coolvisualize  
**Vermuteter Zweck:** Vollbild-Musicvisualizer für macOS, bei dem ein Hintergrundvideo, zeitgestempelte Lyrics, ein optionales Coverbild und ein farbiges pulsierendes Element gemeinsam dargestellt werden.  
**Quellcode-Pfad:** `coolvisualize`  
**Datum der Erstellung:** 18. März 2025

> **Hinweis zur Quellcode-Basis:** Diese Dokumentation basiert auf den bereitgestellten Auszügen aus `coolvisualize/index.html` und `coolvisualize/shortcut.txt`. Auszüge können unvollständig sein. Funktionen, die sich daraus nicht eindeutig ergeben, sind entsprechend gekennzeichnet.

---

## 1. Überblick

Bei **coolvisualize** handelt es sich um eine einzelne webbasierte Oberfläche mit folgenden bestätigten Funktionen:

- Auswahl eines lokalen Hintergrundvideos
- Auswahl einzelner oder mehrere lokaler Lyrics-Dateien
- Unterstützung der Formate `.lrc` und `.lcr`
- Natürliche numerische Sortierung einer Lyrics-Ordnerstruktur
- Anzeige zeitgestempelter Lyrics
- Navigation zwischen den geladenen Lyrics-Dateien
- Optionale Anzeige eines Coverbilds
- Einstellung einer festen Animationsfarbe
- Optionales Öffnen eines Apple-Music-Playlist-Links
- Vollbildmodus
- Starten, Pausieren und Fortsetzen des Visualizers
- Simulierte pulsierende Kreis-Animation
- Fortschrittsanzeige für das Hintergrundvideo

Die Seite verwendet den sichtbaren Seitentitel **„lamacOs Music Visualizer“** und in der Einstellungsoberfläche die Überschrift **„🎵 Music Visualizer“**.

---

## 2. Voraussetzungen

### Für die grundlegende Anzeige

- Ein aktueller Browser mit Unterstützung für:
  - HTML5-Video
  - JavaScript
  - lokale Dateiauswahl
  - Fullscreen API
- Eine lokale Video-Datei, die der verwendete Browser abspielen kann
- Eine oder mehrere lokale Lyrics-Dateien im Format `.lrc` oder `.lcr`

### Für die vollständige Integration in einen Musikablauf

- Ein macOS-System
- Apple Shortcuts
- Ein in Shortcuts eingerichteter Kurzbefehl mit dem Namen **„Start“**
- Der bereitgestellte Kurzlink muss dem Nutzer bekannt sein und in Apple Shortcuts importiert beziehungsweise eingerichtet worden sein

Der Quellcode enthält einen Verweis auf einen iCloud-Kurzlink. **Ein möglicher Geheimniswert beziehungsweise Zugangslink wurde aus Sicherheitsgründen nicht wiedergegeben.**

Es ist im Quellcode nicht eindeutig erkennbar, was der macOS-Kurzbefehl „Start“ konkret ausführt. Er wird unmittelbar beim Klick auf **„▶ Alles starten“** über die macOS-URL-Schemabehandlung aufgerufen.

### Für den optionalen Playlist-Link

- Eine gültige URL zu **music.apple.com** oder **itunes.apple.com**
- Ein Browser, der das Öffnen eines neuen Browser-Tabs erlaubt

---

## 3. Sichtbare Bereiche der Website

## 3.1 Hintergrundanzeige

Die Oberfläche besitzt einen dunklen, nahezu schwarzen Hintergrund.

### Hintergrundvideo

Im Hintergrund kann ein Video als großflächige, bildschirmfüllende Darstellung laufen. Es wird erst nach dem Start des Visualizers sichtbar geschaltet.

Bestätigte Eigenschaften:

- Das Video wird in einer Schleife wiedergegeben.
- Es läuft ohne Ton als Hintergrund der Visualisierung.
- Ein Fortschrittsbalken am unteren Bildschirmrand zeigt die Position innerhalb des Videos.
- Das Video wird beim Start auf `0` gesetzt.
- Das Video lässt sich über **„Ⅱ Pause“** pausieren und über **„▶ Start“** fortsetzen.

Ob das Video tatsächlich ohne Ton gestartet wird, ist im bereitgestellten Code nicht ausdrücklich festgelegt. Die HTML-Auszeichnung enthält jedoch kein Attribut zum Ein- oder Ausschalten des Tons.

## 3.2 Coverbild

Oben links ist ein quadratisches Cover vorgesehen. Es bleibt zunächst leer beziehungsweise zeigt den im CSS hinterlegten grauen Hintergrund.

Nach Auswahl eines Coverbilds wird das Bild dort angezeigt. Auf kleinen Bildschirmen verkleinert sich der Bereich automatisch.

## 3.3 Track-Anzeige

Neben dem Cover zeigt die Website den Titel des aktuell ausgewählten Lyrics-Dateinamens und darunter einen Status.

Mögliche Statusmeldungen sind:

- **„Bereit zum Starten“**
- **„Keine Lyrics geladen“**
- **„N Lyrics-Datei(en) geladen“**
- **„Visualizer läuft“**
- **„Visualizer pausiert“**
- **„Video konnte nicht automatisch starten.“**
- **„Vollbild nicht verfügbar – bitte über das Browsermenü aktivieren.“**

Die Statusanzeige informiert über den aktuellen Zustand. Einzelne Fehlermeldungen werden nicht in einem separaten Log oder Fehlerdialog ausgegeben.

## 3.4 Animationselement

Oben rechts befindet sich ein leuchtender Kreis.

- Die Farbe kann im Einstellungsbereich verändert werden.
- Der Kreis pulsiert in einem festen Intervall.
- Die Pulsbewegung ist rein simuliert und nicht an eine echte Audioanalyse gekoppelt.
- Während einer Pause wird die Animation beendet.
- Nach dem Fortsetzen beginnt sie erneut.

Die Pulstoleranz beträgt ungefähr 1,35 Sekunden zwischen den Pulsen.

## 3.5 Lyrics-Anzeige

In der Bildschirmmitte werden die aktuell zeitgestempelten Lyrics groß angezeigt.

Mögliche Texte:

- **„Wähle deine Lyrics aus“**
- **„Keine .lrc- oder .lcr-Dateien gefunden.“**
- **„Keine zeitgestempelten Lyrics gefunden.“**
- Der jeweils aktive Liedtext

Die Anzeige verwendet eine schwarze Kontur sowie einen Schlagschatten, damit der Text über einem Video lesbar bleibt.

## 3.6 Einstellungsbereich

Beim ersten Aufruf ist ein mittig positioniertes, halbtransparentes Panel mit der Überschrift **„🎵 Music Visualizer“** sichtbar. Darunter steht der Slogan:

> **„Deine Musik. Dein Video. Dein Style.“**

Der Einstellungsbereich enthält die unter Abschnitt 4 beschriebenen Eingaben.

## 3.7 Untere Bedienleiste

Nach dem Start wird die untere Bedienleiste eingeblendet. Sie enthält:

- **„▶ Start“**
- **„Ⅱ Pause“**
- **„⏮ Lyrics zurück“**
- **„Lyrics weiter ⏭“**
- **„⚙“**
- **„⛶ Vollbild“**

Der Vollbild-Button wechselt nach dem Wechsel in den Vollbildmodus zu **„⛶ Vollbild aktiv“**.

## 3.8 Queue-Anzeige

Oberhalb der unteren Bedienleiste wird die aktuelle Position innerhalb der geladenen Lyrics-Liste angezeigt, beispielsweise:

> **Lyrics 1 / 3 · 1/song.lrc**

Bei einer einzelnen Datei wird entsprechend **„Lyrics 1 / 1“** angezeigt.

---

## 4. Einstellungen im Detail

## 4.1 Apple-Music-Playlist-Link

### Sichtbare Beschriftung

**„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“**

### Eingabe

Das Feld ist als URL-Eingabe angelegt und enthält den Platzhalter:

```text
https://music.apple.com/...
```

### Funktionsweise

Wenn beim Start ein Link eingegeben wurde, wird zusätzlich ein Browser-Tab mit diesem Link geöffnet.

Akzeptierte Hostnamen sind:

- `music.apple.com`
- `itunes.apple.com`

Nicht akzeptiert werden beispielsweise:

- `example.com`
- `music.apple.com.example.org`
- beliebige andere Domains

Bei einem ungültigen Link erscheint der Browser-Hinweis:

> **„Bitte einen gültigen Apple-Music-Link eingeben.“**

Der Link ist optional. Ohne Eingabe öffnet die Website beim Start keinen zusätzlichen Tab.

> **Hinweis:** Dass der Link tatsächlich eine vollständige Playlist öffnet, kann nicht garantiert werden. Geprüft wird ausschließlich der Hostname. Ob die Apple-Music-Seite eine Playlist anzeigt, hängt vom eingegebenen Link und von Apple Music ab.

## 4.2 Hintergrundvideo

### Sichtbare Beschriftung

**„Hintergrundvideo auswählen“**

### Bedienung

1. Das Dateifeld anklicken.
2. Eine lokale Video-Datei auswählen.
3. Die Datei im Betriebssystem-Dialog bestätigen.

Die Datei wird im Browser lokal über eine temporäre Objekt-URL eingebunden. Ein Upload-Server ist im Quellcode nicht erkennbar.

Das Video startet zusammen mit dem Visualizer. Bei Browsern, die eine automatische Wiedergabe blockieren, kann der Start des Videos fehlschlagen. In diesem Fall erscheint die Statusmeldung:

> **„Video konnte nicht automatisch starten.“**

Die Bedienleiste mit **„▶ Start“** kann anschließend verwendet werden, um die Wiedergabe erneut zu versuchen.

## 4.3 Einzelne Lyrics-Datei

### Sichtbare Beschriftung

**„Einzelne Lyrics-Datei (.lrc oder .lcr)“**

### Bedienung

1. Das Dateifeld anklicken.
2. Eine `.lrc`- oder `.lcr`-Datei auswählen.
3. Die Datei bestätigen.

Danach zeigt die Statusanzeige:

> **„1 Lyrics-Datei(en) geladen“**

Die Datei bildet anschließend den einzigen Eintrag der Lyrics-Liste.

## 4.4 Lyrics-Ordner

### Sichtbare Beschriftung

**„Lyrics-Ordner mit Unterordnern auswählen“**

### Bedienung

1. Das Ordner-Auswahlfeld anklicken.
2. Einen Ordner auswählen, der Lyrics-Dateien enthält.
3. Den Ordnerauswahldialog bestätigen.

Der Browser übergibt dabei die enthaltenen Dateien einschließlich ihrer relativen Pfade.

Der Hilfetext nennt folgendes Beispiel:

```text
1/song.lrc, 2/song.lrc, 10/song.lrc.
```

Die Reihenfolge wird numerisch sortiert. Dadurch entsteht die Reihenfolge:

1. `1/song.lrc`
2. `2/song.lrc`
3. `10/song.lrc`

und nicht:

1. `1/song.lrc`
2. `10/song.lrc`
3. `2/song.lrc`

### Unterstützte Dateitypen

- `.lrc`
- `.lcr`

Die Endung wird ohne Rücksicht auf Groß- oder Kleinschreibung erkannt. Versehentliche Leerzeichen am Ende des Dateinamens werden beim Prüfen ignoriert.

### Duplikate

Dateien mit identischem relativem Pfad werden nur einmal übernommen. Die Erkennung erfolgt ohne Rücksicht auf Groß- und Kleinschreibung.

## 4.5 Coverbild

### Sichtbare Beschriftung

**„Coverbild (optional)“**

### Bedienung

1. Das Dateifeld anklicken.
2. Ein lokales Bild auswählen.
3. Die Datei bestätigen.

Das ausgewählte Bild wird oben links angezeigt.

Ein Neuladen einer bereits gewählten Bilddatei ist im Quellcode nicht ausdrücklich vorgesehen. In der Regel wird die neue Auswahl dennoch verarbeitet.

## 4.6 Feste Animationsfarbe

### Sichtbare Beschriftung

**„Feste Animationsfarbe“**

### Bedienung

1. Auf das Farbfeld klicken.
2. Eine Farbe auswählen.

Die gewählte Farbe wird unmittelbar auf den Kreis und den Fortschrittsbalken angewendet.

Bestätigt sind:

- grüner Standardwert `#55ff9b`
- keine automatische Farbrotation
- fortlaufende Übernahme der Farbauswahl

Die Farbe bleibt so eingestellt, bis sie geändert wird.

---

## 5. Bedienung Schritt für Schritt

## 5.1 Visualizer vorbereiten

1. Website öffnen.
2. Optional einen Apple-Music-Playlist-Link eingeben.
3. Ein Hintergrundvideo auswählen.
4. Eine einzelne Lyrics-Datei oder einen Lyrics-Ordner auswählen.
5. Optional ein Coverbild auswählen.
6. Bei Bedarf die Animationsfarbe ändern.
7. Auf **„▶ Alles starten“** klicken.

Beim Start passiert Folgendes:

1. Der macOS-Kurzbefehl **„Start“** wird aufgerufen.
2. Ein zuvor eingegebener Apple-Music-Link wird in einem neuen Tab geöffnet.
3. Der Vollbildmodus wird angefordert.
4. Das Video wird auf den Anfang gesetzt und gestartet.
5. Das Einstellungsfenster wird ausgeblendet.
6. Die untere Bedienleiste wird eingeblendet.
7. Die Lyrics werden anhand der seit dem Start vergangenen Zeit angezeigt.
8. Der Kreis beginnt zu pulsieren.

## 5.2 Lyrics vorwärts und rückwärts navigieren

Während des laufenden Visualizers stehen zwei Schaltflächen zur Verfügung:

- **„Lyrics weiter ⏭“** blendet die nächste geladene Lyrics
