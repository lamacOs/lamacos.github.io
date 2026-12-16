<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# coolvisualize – Support-Dokumentation

**Website-Name:** coolvisualize  
**Vermuteter Zweck:** Musik-Visualizer für Lyrics, Hintergrundvideo und Coverdarstellung mit optionaler Verknüpfung zu einem Apple-Music-Playlist-Link und einem macOS-Kurzbefehl.  
**Quellcode-Pfad:** `coolvisualize`  
**Datum der Erstellung:** 08.03.2025

> **Hinweis zur Quellcode-Prüfung:** Die Dokumentation basiert auf `coolvisualize/index.html` und `coolvisualize/shortcut.txt`. Die Quellcode-Auszüge können unvollständig sein. Funktionen, die sich nicht eindeutig aus dem vorliegenden Code ergeben, werden ausdrücklich als **„Im Quellcode nicht eindeutig erkennbar“** gekennzeichnet.

---

## 1. Überblick

Bei **coolvisualize** handelt es sich um eine einzelne, im Browser laufende Visualizer-Seite. Sie kann:

- ein Hintergrundvideo anzeigen,
- eine oder mehrere LRC-/LCR-Lyrics-Dateien laden,
- den Text einer Lyrics-Datei zeitgesteuert anzeigen,
- ein optional ausgewähltes Coverbild einblenden,
- die Akzentfarbe der Animation festlegen,
- eine Apple-Music-Playlist zusätzlich in einem neuen Browser-Tab öffnen,
- in den Vollbildmodus wechseln,
- den macOS-Kurzbefehl **„Start“** aufrufen.

Die Seite ist vollständig clientseitig aufgebaut. Im Quellcode ist kein Upload der ausgewählten Dateien auf einen Server erkennbar.

---

## 2. Voraussetzungen

### 2.1 Browser und Betriebssystem

Für die grundlegenden Funktionen wird ein aktueller Browser benötigt.

Für die Unterstützung des Kurzbefehls werden zusätzlich erwartet:

- macOS,
- ein Browser, der die_scheme-URL `shortcuts://run-shortcut?...` öffnen kann, insbesondere Safari auf macOS,
- der auf dem Mac installierte beziehungsweise freigegebene Kurzbefehl **„Start“**.

> **Im Quellcode nicht eindeutig erkennbar:** Ob der Kurzbefehl auf jedem Mac bereits vorhanden ist. In `coolvisualize/shortcut.txt` ist lediglich ein Verweis auf einen iCloud-Kurzbefehl hinterlegt. Dessen tatsächliche Inhalte, Berechtigungen und Abläufe sind anhand des bereitgestellten Codes nicht überprüfbar.

### 2.2 Unterstützte Lyrics-Dateien

Die Website erkennt Dateien mit folgenden Endungen:

- `.lrc`
- `.lcr`

Die Endung wird ohne Rücksicht auf Groß- und Kleinschreibung geprüft. Leerzeichen am Ende des Dateinamens werden beim Erkennen der Endung berücksichtigt.

Erwartetes Format:

```text
[00:12.50] Erster Liedtext
[00:16.00] Zweiter Liedtext
[00:21.25] Dritter Liedtext
```

Mögliche Zeitformate:

```text
[00:12]
[00:12.5]
[00:12.50]
[00:12.500]
```

Mehrere Zeitstempel in derselben Zeile werden unterstützt. Der Text hinter den Zeitstempeln wird als Anzeigetext verwendet.

### 2.3 Weitere Dateitypen

Zusätzlich kann der Visitor folgende lokale Dateien auswählen:

- ein Hintergrundvideo,
- ein Coverbild,
- eine einzelne Lyrics-Datei,
- einen Ordner mit Lyrics-Dateien und optionalen Unterordnern.

Die akzeptierten Video- und Bildformate werden im Quellcode nicht ausdrücklich eingeschränkt. Die tatsächliche Unterstützung hängt daher vom Browser ab.

> **Im Quellcode nicht eindeutig erkennbar:** Eine feste Liste unterstützter Video-, Audio- oder Bildformate.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Hintergrund

Die gesamte Seite besitzt einen dunklen Hintergrund. Ein ausgewähltes Hintergrundvideo wird als großflächiges, fixiertes Element hinter allen Inhalten angezeigt. Es läuft in einer Schleife und wird auf die verfügbare Bildschirmfläche abgedehnt.

Zwischen Video und Bedienelementen liegt eine dezente dunkle Overlay-Schicht, damit Texte und Schaltflächen lesbar bleiben.

### 3.2 Coverbild

Oben links befindet sich ein quadratisches Coverbild mit abgerundeten Ecken.

- Ohne Auswahl bleibt der Bereich dunkel.
- Nach Auswahl eines Coverbilds wird die Datei lokal als Vorschau verwendet.
- Das Coverbild wird nicht an den Bildschirm angepasst; das verwendete Hintergrundobjekt kann je nach Cover zugeschnitten appear.

### 3.3 Track-Anzeige

Neben dem Cover werden der aktuelle Dateiname und ein Status angezeigt.

Der Status kann folgende Meldungen enthalten:

- **„Bereit zum Starten“**
- **„… Lyrics-Datei(en) geladen“**
- **„Keine Lyrics geladen“**
- **„Visualizer läuft“**
- **„Visualizer pausiert“**
- **„Video konnte nicht automatisch starten.“**
- **„Vollbild nicht verfügbar – bitte über das Browsermenü aktivieren.“**

Bei einer Warteschlange zeigt die Track-Anzeige den Namen der aktuell ausgewählten Lyrics-Datei.

### 3.4 Kreis beziehungsweise Orb

Oben rechts befindet sich ein leuchtender grüner Kreis. Dieser dient als visueller Taktindikator.

Der Kreis pulsiert:

- einmal unmittelbar nach dem Start,
- anschließend in einem festen Rhythmus von ungefähr 1,35 Sekunden.

> **Bestätigt:** Die Pulsanimation ist zeitgesteuert und basiert nicht auf einer echten Audioanalyse. Sie reagiert daher nicht auf Rhythmus oder Lautstärke der Musik.

### 3.5 Lyrics

In der Bildschirmmitte wird der aktuelle Liedtext groß angezeigt. Die Farbe ist standardmäßig grün und entspricht der eingestellten Animationsfarbe.

Der Text wird anhand eines internen Timers zeilenweise aktualisiert. Der Timer startet, wenn der Visualizer gestartet wird, und wird bei Pause angehalten.

### 3.6 Einstellungsbereich

Beim ersten Aufruf ist ein zentrales, halbtransparentes Einstellungsfenster mit der Überschrift **„🎵 Music Visualizer“** sichtbar.

Darunter befinden sich:

1. das Eingabefeld **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“**,
2. die Auswahl **„Hintergrundvideo auswählen“**,
3. die Auswahl **„Einzelne Lyrics-Datei (.lrc oder .lcr)“**,
4. die Auswahl **„Lyrics-Ordner mit Unterordnern auswählen“**,
5. die Auswahl **„Coverbild (optional)“**,
6. die Farbauswahl **„Feste Animationsfarbe“**,
7. die Schaltflächen **„▶ Alles starten“** und **„⛶ Vollbild“**.

Zusätzlich wird erläutert, dass der Start den macOS-Kurzbefehl **„Start“** öffnet und Video, Lyrics sowie Animation startet.

### 3.7 Untere Werkzeugleiste

Nach dem Start wird am unteren Bildschirmrand eine Werkzeugleiste eingeblendet. Sie enthält:

- **„▶ Start“**
- **„Ⅱ Pause“**
- **„⏮ Lyrics zurück“**
- **„Lyrics weiter ⏭“**
- **„⚙“**
- **„⛶ Vollbild“**

Die Leiste kann durch mehrfach geklickte oder schmale Bildschirme mehrere Zeilen beanspruchen.

### 3.8 Warteschlangeninformation

Über der Werkzeugleiste wird eine kurze Information angezeigt:

```text
Lyrics 1 / 3 · 1/song.lrc
```

Sie zeigt die Position in der Lyrics-Warteschlange sowie den relativen Dateinamen.

### 3.9 Fortschrittsanzeige

Am unteren Bildschirmrand befindet sich eine sehr schmale grüne Linie. Sie zeigt den Fortschritt des Hintergrundvideos an.

Die Anzeige beruht auf der Laufzeit des Videos. Ohne Hintergrundvideo bleibt sie bei null Prozent.

---

## 4. Vorbereitung

### 4.1 Lyrics-Dateien bereitstellen

1. Stellen Sie eine `.lrc`- oder `.lcr`-Datei mit zeitgestempelten Zeilen bereit.
2. Alternativ erstellen Sie einen Ordner, in dem die gewünschten Lyrics-Dateien liegen.
3. Ordnen Sie die Dateien beispielsweise so:

   ```text
   Lyrics/
   ├── 1/
   │   └── song.lrc
   ├── 2/
   │   └── song.lrc
   └── 10/
       └── song.lrc
   ```

4. Öffnen Sie `coolvisualize/index.html` in einem aktuellen Browser.

> Eine Datei mit der Endung `.lcr` wird zwar geladen und angezeigt, sie ist im Beispiel jedoch nicht ausdrücklich als Standard-LRC-Datei dokumentiert. Das konkrete interne Format ähnlicher `.lcr`-Dateien ist im Quellcode nicht eindeutig erkennbar.

### 4.2 Optionalen Playlist-Link vorbereiten

Kopieren Sie den Link zu einer Apple-Music-Playlist. Akzeptiert werden Links, deren Hostname exakt einer der folgenden Werte ist:

- `music.apple.com`
- `itunes.apple.com`

Andere Domains werden abgelehnt.

### 4.3 Optionale Dateien auswählen

1. Wählen Sie bei **„Hintergrundvideo auswählen“** eine lokale Videodatei aus.
2. Wählen Sie bei **„Coverbild (optional)“** ein lokales Bild aus.
3. Wählen Sie entweder:
   - eine einzelne Lyrics-Datei oder
   - einen vollständigen Ordner bei **„Lyrics-Ordner mit Unterordnern auswählen“**.

Sobald eine Lyrics-Datei oder ein Ordner ausgewählt wurde, erscheint die Anzahl der geladenen Dateien in der Statusanzeige.

---

## 5. Bedienung Schritt für Schritt

## 5.1 Visualizer starten

1. Wählen Sie bei Bedarf ein Hintergrundvideo aus.
2. Wählen Sie eine einzelne Lyrics-Datei oder einen Lyrics-Ordner aus.
3. Wählen Sie optional ein Coverbild aus.
4. Wählen Sie optional die gewünschte feste Animationsfarbe.
5. Geben Sie optional einen gültigen Apple-Music-Playlist-Link ein.
6. Klicken Sie auf **„▶ Alles starten“**.

Beim Start versucht die Website:

1. den macOS-Kurzbefehl **„Start“** aufzurufen,
2. einen angegebenen Apple-Music-Link in einem neuen Tab zu öffnen,
3. in den Vollbildmodus zu wechseln,
4. das Hintergrundvideo von vorn abzuspielen,
5. die Lyrics-Zeitanzeige zu starten,
6. die Pulsanimation zu starten,
7. das Einstellungsfenster auszublenden,
8. die untere Werkzeugleiste einzublenden.

Die Statusanzeige wechselt anschließend zu **„Visualizer läuft“**.

> **Wichtig:** Die Reihenfolge der sichtbaren Reaktionen kann je nach Browser und macOS unterschiedlich ausfallen. Insbesondere kann macOS beim ersten Aufruf des Kurzbefehls nach einer Bestätigung fragen.

### 5.2 Apple-Music-Playlist öffnen

1. Geben Sie einen vollständigen Apple-Music-Link in das Feld **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“** ein.
2. Klicken Sie auf **„▶ Alles starten“**.

Der Link wird zusätzlich in einem neuen Browser-Tab geöffnet. Die Playlist wird nicht in die Visualizer-Oberfläche eingebettet.

Bei einem ungültigen Link erscheint die Meldung:

```text
Bitte einen gültigen Apple-Music-Link eingeben.
```

### 5.3 Vollbild aktivieren

Die Vollbildfunktion kann auf zwei Arten verwendet werden:

- vor dem Start über **„⛶ Vollbild“** im Einstellungsfenster,
- während der Wiedergabe über **„⛶ Vollbild“** in der unteren Werkzeugleiste.

Bei aktivem Vollbild wechselt die Beschriftung der Werkzeugleiste zu:

```text
⛶ Vollbild aktiv
```

Beim Verlassen des Vollbildmodus wird sie wieder zu **„⛶ Vollbild“** zurückgesetzt.

### 5.4 Wiedergabe pausieren und fortsetzen

1. Klicken Sie in der Werkzeugleiste auf **„Ⅱ Pause“**.
   - Das Video pausiert.
   - Die Lyrics-Zeitanzeige pausiert.
   - Die Pulsanimation stoppt.
   - Der Status lautet **„Visualizer pausiert“**.

2. Klicken Sie auf **„▶ Start“**, um fortzusetzen.
   - Das Video wird erneut gestartet beziehungsweise fortgesetzt.
   - Der Lyrics-Timer läuft weiter.
   - Die Pulsanimation beginnt erneut.
   - Der Status lautet **„Visualizer läuft“**.

### 5.5 Nächste Lyrics-Datei auswählen

1. Klicken Sie auf **„Lyrics weiter ⏭“**.
2. Die nächste Datei in
