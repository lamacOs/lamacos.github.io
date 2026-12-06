<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# coolvisualize – Support-Dokumentation

**Website:** coolvisualize  
**Seitentitel:** „lamacOs Music Visualizer“  
**Vermuteter Zweck:** Vollbild-Visualizer für Musikvideos mit synchronisierten Lyrics, einer Warteschlange aus LRC/LCR-Dateien, optionalem Coverbild und einer frei wählbaren Animationsfarbe.  
**Quellcode-Pfad:** `coolvisualize`  
**Datum der Erstellung:** 08.03.2025

---

## 1. Überblick

Bei **coolvisualize** handelt es sich um eine browserbasierte Präsentationsseite. Im Zentrum steht ein großformatiger Lyrics-Bereich, hinter dem ein ausgewähltes Hintergrundvideo laufen kann. Ein leuchtender Kreis bildet einen rhythmischen Puls. Zusätzlich zeigt die Oberfläche den aktuellen Song, die Covergrafik und den Status der Wiedergabe.

Die Seite ist für einen **macOS-Kurzbefehl namens „Start“** ausgelegt. Beim Betätigen von **„▶ Alles starten“** versucht die Website, diesen Kurzbefehl über die macOS-URL-Schema-Funktion zu öffnen.

### Bestätigter Funktionsumfang

- Lokales Hintergrundvideo auswählen und abspielen
- Coverbild auswählen
- Einzelne Lyrics-Datei im Format `.lrc` oder `.lcr` laden
- Lyrics-Ordner mit Unterordnern auswählen
- Mehrere Lyrics-Dateien numerisch sortieren
- Lyrics anhand von Zeitstempeln zeitlich anzeigen
- Lyrics-Dateien vorwärts und zurückwählen
- Video und Lyrics gemeinsam pausieren und fortsetzen
- Apple-Music-Playlist zusätzlich in einem neuen Tab öffnen
- Vollbildmodus aktivieren
- Animationsfarbe frei wählen
- Status, Warteschlangeninformation und Fortschrittsanzeige einblenden

---

## 2. Voraussetzungen

### Für die vollständige Nutzung

1. Ein aktueller Webbrowser mit Unterstützung für:
   - HTML5-Video
   - Datei-Uploads
   - JavaScript
   - Vollbildmodus
   - Verzeichnisauswahl über `webkitdirectory`
2. Ein **macOS-System**, sofern der macOS-Kurzbefehl „Start“ verwendet werden soll.
3. Ein installierter macOS-Kurzbefehl mit der exakten Bezeichnung **„Start“**.
4. Eine lokale Videodatei für den Hintergrund.
5. Eine oder mehrere lokale Lyrics-Dateien mit den Endungen `.lrc` oder `.lcr`.
6. Optional:
   - eine Coverbilddatei,
   - einen Link zu einer Apple-Music-Playlist,
   - einen bereits eingerichteten Kurzbefehl.

### Browser- und Betriebssystemhinweise

Die Seite nutzt für die Ordnerauswahl das browsereigene Attribut `webkitdirectory`. Die Unterstützung kann je nach Browser und Betriebssystem unterschiedlich ausfallen. Der Quellcode enthält keine eigene Alternative für die Auswahl eines Verzeichnisses.

Der Vollbildmodus benötigt in der Regel eine Benutzeraktion. Die Website versucht deshalb, ihn direkt im Zusammenhang mit den Schaltflächen **„⛶ Vollbild“**, **„⛶ Vollbild aktiv“** und **„▶ Alles starten“** aufzurufen.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Hintergrundvideo

Im Hintergrund kann ein lokal ausgewähltes Video in Endlosschleife angezeigt werden. Das Video wird erst sichtbar geschaltet, wenn der Visualizer gestartet wurde.

- Es wird vom ersten Frame ab gestartet.
- Der Fortschritt des Videos wird als grüner Balken am unteren Bildschirmrand dargestellt.
- Das Video wird beim Pausieren angehalten.
- Beim erneuten Startversuch beziehungsweise Fortsetzen wird die Wiedergabe erneut gestartet.

Die tatsächliche Synchronisation zwischen Musik aus Apple Music, Video und Lyrics erfolgt nicht im JavaScript der Website. Diese kann nur über Zeitstempel in den Lyrics-Dateien gesteuert werden.

### 3.2 Coverbild

Oben links befindet sich ein quadratisches Coverbild.

- Ohne Auswahl bleibt der vorgesehene Hintergrund sichtbar.
- Ein ausgewähltes Bild wird in dem Bereich dargestellt.
- Das Coverbild wird auf kleine Displays verkleinert und an eine neue Position angepasst.

### 3.3 Song- und Statusanzeige

Neben dem Cover stehen:

- der Name der aktuell ausgewählten Lyrics-Datei,
- darunter der aktuelle Zustand, beispielsweise:
  - „Bereit zum Starten“
  - „1 Lyrics-Datei(en) geladen“
  - „Visualizer läuft“
  - „Visualizer pausiert“
  - „Keine Lyrics geladen“

Bei einer Warteschlange wird der oben angezeigte Name durch `queue[queueIndex].file.name` ersetzt. Die vollständige Queue-Information steht zusätzlich im Bereich über der unteren Werkzeugleiste.

### 3.4 Animationskreis

Oben rechts befindet sich ein runder, leuchtender Farbbereich.

- Die Farbe kann im Einstellungsbereich unter **„Feste Animationsfarbe“** geändert werden.
- Der Kreis pulsiert in einem festen Takt.
- Der Puls ist technisch simuliert und wird nicht aus der tatsächlichen Musik erkannt.
- Die Animationsfarbe wechselt nicht automatisch.

### 3.5 Lyrics-Bereich

In der Bildschirmmitte werden die aktuellen Lyrics groß angezeigt.

- Die Schriftgröße passt sich an die Fensterbreite an.
- Mehrere Textzeilen werden unterstützt.
- Vor dem ersten Zeitstempel bleibt der Bereich leer.
- Bei einer Datei ohne gültige Zeitstempel erscheint „Keine zeitgestempelten Lyrics gefunden.“.
- Der Lyrics-Bereich reagiert nicht auf Mausklicks.

### 3.6 Einstellungsbereich

Der mittig angeordnete Bereich trägt die Überschrift **„🎵 Music Visualizer“** und den Untertitel **„Deine Musik. Dein Video. Dein Style.“**.

Er enthält:

1. ein optionales Eingabefeld für einen Apple-Music-Playlist-Link,
2. eine Dateiauswahl für das Hintergrundvideo,
3. eine Dateiauswahl für eine einzelne Lyrics-Datei,
4. eine Dateiauswahl für einen Lyrics-Ordner,
5. eine optionale Coverbildauswahl,
6. eine Farbauswahl,
7. die Schaltflächen **„▶ Alles starten“** und **„⛶ Vollbild“**.

### 3.7 Untere Werkzeugleiste

Nach dem Start wird die Werkzeugleiste eingeblendet. Sie enthält:

- **„▶ Start“**
- **„Ⅱ Pause“**
- **„⏮ Lyrics zurück“**
- **„Lyrics weiter ⏭“**
- **„⚙“**
- **„⛶ Vollbild“**

Die Werkzeugleiste ist in der Quellcode-Datei mit **„⚙“** beschriftet. Eine zusätzliche sichtbare Beschriftung für diese Schaltfläche ist nicht vorhanden.

### 3.8 Warteschlangeninformation

Über der Werkzeugleiste erscheint nach dem Laden von Lyrics eine Information in der Form:

> Lyrics 1 / 5 · relativer/pfad/der/datei.lrc

Sie zeigt:

- die Position in der Warteschlange,
- die Gesamtzahl der geladenen Lyrics-Dateien,
- den normalisierten relativen Pfad der ausgewählten Datei.

### 3.9 Fortschrittsanzeige

Am unteren Bildschirmrand befindet sich ein dünner Fortschrittsbalken. Er wird nur dann mit einem Prozentwert gefüllt, wenn das Video eine gültige Dauer kennt. Die Anzeige bezieht sich ausschließlich auf die Videolänge, nicht auf die Dauer der Apple-Music-Wiedergabe.

---

## 4. Vorbereitung der Lyrics-Dateien

### 4.1 Unterstützte Dateitypen

Akzeptiert werden:

- `.lrc`
- `.lcr`

Die Endung wird ohne Rücksicht auf Groß- und Kleinschreibung erkannt. Unerwünschte Leerzeichen am Ende des Dateinamens werden beim Prüfen der Dateiendung berücksichtigt.

Andere Dateitypen werden aus einer ausgewählten Ordnerstruktur herausgefiltert.

### 4.2 Unterstütztes LRC-Format

Ein LRC-Zeitstempel besteht im Wesentlichen aus:

```text
[Minuten:Sekunden]
```

Optional kann ein Bruchteilteil mit einem Punkt oder Doppelpunkt folgen:

```text
[00:12]
[00:12.5]
[00:12:500]
```

Beispiel:

```text
[00:00.00]Erster Liedtext
[00:04.50]Zweiter Liedtext
[01:02.25]Dritter Liedtext
```

Mehrere Zeitstempel in einer Zeile werden unterstützt:

```text
[00:10.00][01:10.00]Wiederholter Text
```

### 4.3 Verarbeitungsregeln

- Die Dateien werden anhand des normalisierten Pfads sortiert.
- Die Sortierung ist natürlich: `1` kommt vor `2`, `2` vor `10`.
- Bei der Ordnerauswahl werden Unterordner berücksichtigt.
- Doppelte relative Pfade werden entfernt.
- Eine einzelne nicht lesbare Datei verhindert nicht das Laden der übrigen Dateien.
- Ein mögliches Byte-Order-Mark am Dateianfang wird entfernt.
- Metadaten in eckigen Klammern werden von der Anzeige getrennt.
- Zeilen ohne verwertbaren Text werden übersprungen.

---

## 5. Bedienung Schritt für Schritt

## 5.1 Hintergrundvideo auswählen

1. Öffnen Sie den Einstellungsbereich.
2. Klicken Sie auf **„Hintergrundvideo auswählen“**.
3. Wählen Sie eine lokale Videodatei aus.
4. Der Dateiname wird im Browser im Auswahlfeld angezeigt.

Das Video wird noch nicht automatisch gestartet. Die Wiedergabe beginnt mit **„▶ Alles starten“** oder mit **„▶ Start“**, sofern bereits ein Lauf aktiv war beziehungsweise das Video bereits geladen ist.

### Unterstützte Videoformate

Die konkreten Video- und Codecformate werden nicht ausdrücklich definiert. Verwendbar sind daher nur Formate, die der eingesetzte Browser unterstützt.

---

## 5.2 Coverbild auswählen

1. Klicken Sie auf **„Coverbild (optional)“**.
2. Wählen Sie ein lokales Bild aus.
3. Das Bild wird links oben in der Coverfläche angezeigt.

---

## 5.3 Eine einzelne Lyrics-Datei laden

1. Klicken Sie auf **„Einzelne Lyrics-Datei (.lrc oder .lcr)“**.
2.
