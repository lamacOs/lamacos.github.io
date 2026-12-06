<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# coolvisualize – Support-Dokumentation

- **Website-Name:** coolvisualize
- **Vermuteter Zweck:** Eine browserbasierte Präsentationsfläche für Musikvideos, zeitgestempelte Lyrics und animierte Farbeffekte. Die Seite ist auf macOS und die Integration mit einem macOS-Kurzbefehl namens „Start“ ausgelegt.
- **Quellcode-Pfad:** `coolvisualize`
- **Datum der Erstellung:** 18.02.2026

> Der im Quellcode sichtbare HTML-Titel lautet „lamacOs Music Visualizer“. Ob die Website intern oder bei späteren Versionen vollständig als „coolvisualize“ bezeichnet wird, ist im vorliegenden Quellcode nicht eindeutig erkennbar.

---

## 1. Kurzbeschreibung

coolvisualize zeigt ein Hintergrundvideo, ein optional ausgewähltes Coverbild und zeitgestempelte Lyrics in einer dunklen Vollbilddarstellung. Eine farbige Kreisform pulsieren rhythmisch. Die Darstellung kann über eine untere Bedienleiste gesteuert werden.

Die Website liest die ausgewählten Dateien direkt im Browser. Ein optional eingegebener Apple-Music-Playlist-Link wird in einem separaten Browser-Tab geöffnet. Außerdem wird beim Start versucht, der macOS-Kurzbefehl „Start“ aufzurufen.

### Wichtig zur Einordnung

- Der Quellcode enthält **keinen eingebauten Audio-Player**.
- Der Takt der pulsierenden Kreisform ist **simuliert** und wird nicht aus der Musik analysiert.
- Die Animationsfarbe bleibt auf die gewählte Farbe festgelegt; ein automatischer Farbwechsel ist ausdrücklich nicht vorhanden.
- Die zeitliche Anzeige der Lyrics richtet sich nach der Laufzeit der Visualizer-Anzeige beziehungsweise des Hintergrundvideos, nicht nach einer internen Audioanalyse.

---

## 2. Voraussetzungen

### Für die grundlegende Nutzung

Für die Auswahl und Wiedergabe der Dateien wird ein aktueller Browser mit Unterstützung für以下 Web-Technologien benötigt:

- lokale Dateiauswahl,
- HTML-Video,
- JavaScript,
- CSS-Backdrop-Filter,
- gegebenenfalls Vollbild.

Die Auswahl eines ganzen Ordners mit Unterordnern setzt außerdem einen Browser voraus, der die Verzeichnisauswahl unterstützt. Der Quellcode verwendet dafür das Attribut `webkitdirectory`.

### Für die vollständige Startfunktion

Die Schaltfläche **„▶ Alles starten“** versucht Folgendes:

1. den macOS-Kurzbefehl **„Start“** aufzurufen,
2. optional den Apple-Music-Playlist-Link in einem neuen Tab zu ööffnen,
3. den Browser in den Vollbildmodus zu versetzen,
4. das Hintergrundvideo und die Lyrics-Anzeige zu starten.

Der macOS-Kurzbefehl „Start“ ist im Projekt über eine Kurzbefehl-Datei hinterlegt. Deren vollständige Zieladresse wird aus Sicherheitsgründen hier nicht wiedergegeben.

Ob der Kurzbefehl ohne zusätzliche macOS-Berechtigungen, Bestätigungen oder zusätzliche Apple-Geräte funktioniert, ist **im Quellcode nicht eindeutig erkennbar**. Die Oberfläche weist darauf hin, dass macOS beim ersten Aufruf des Kurzbefehls nachfragen kann.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Hintergrund

Die Website verwendet einen dunklen, fast schwarzen Hintergrund. Sobald ein Hintergrundvideo ausgewählt und der Visualizer gestartet wurde, wird das Video hinter allen Bedienelementen eingeblendet.

Das Video läuft in einer Schleife und nutzt den verfügbaren Platz mit der Einstellung „abdeckend“. Eine zusätzliche dunkle Schattierung sorgt dafür, dass Texte und Bedienelemente lesbar bleiben.

### 3.2 Coverbild

Oben links befindet sich ein quadratisches Coverbild mit abgerundeten Ecken. Ohne Auswahl bleibt dieser Bereich zunächst leer beziehungsweise wird durch einen neutralen Hintergrund dargestellt.

### 3.3 Track-Anzeige

Neben dem Cover zeigt die Website:

- den Namen der aktuell ausgewählten Lyrics-Datei,
- darunter einen Status wie „Bereit zum Starten“.

Bei geladener Warteschlange wird außerdem der Name der ausgewählten Datei beziehungsweise dessen relativer Ordnerpfad angezeigt.

### 3.4 Farbige Kreisform

Oben rechts befindet sich ein leuchtender Kreis. Dieser wird in regelmäßigen Abständen kurz vergrößert und erzeugt einen pulsierenden Lichteffekt.

Der Effekt ist optisch simuliert:

- ungefähr alle 1,35 Sekunden beginnt ein Puls,
- der Puls dauert ungefähr 520 Millisekunden,
- eine Analyse der tatsächlichen Musik ist nicht vorhanden.

Die Farbe des Kreises entspricht der im Einstellungsfenster gewählten Animationsfarbe.

### 3.5 Lyrics-Anzeige

In der Bildschirmmitte steht der aktuell zeitgestempelte Liedtext. Die Anzeige ist groß, fett und mit einem dunklen Umriss sowie Schatten hinterlegt, damit sie über dem Video lesbar bleibt.

Vor dem ersten Zeitstempel bleibt der Textbereich leer. Bei einer Datei ohne gültige Zeitstempel erscheint der Hinweis:

> Keine zeitgestempelten Lyrics gefunden.

### 3.6 Warteschlangeninformation

Unmittelbar über der unteren Bedienleiste wird angezeigt:

- die Position der aktuellen Lyrics-Datei,
- die Gesamtzahl der geladenen Dateien,
- den Namen beziehungsweise Pfad der aktuellen Datei.

Beispiel:

> Lyrics 3 / 12 · 3/song.lrc

### 3.7 Fortschrittsleiste

Am unteren Bildschirmrand befindet sich eine dünne grünfarbene Fortschrittsanzeige. Sie zeigt den Anteil des bereits abgespielten Hintergrundvideos an dessen Gesamtlänge.

Diese Leiste wird nur gefüllt, wenn die Videodauer bekannt und größer als null ist.

### 3.8 Einstellungsbereich

Beim ersten Aufruf ist das mittig angeordnete Einstellungsfenster sichtbar. Es trägt die Überschrift:

> 🎵 Music Visualizer

Darunter steht:

> Deine Musik. Dein Video. Dein Style.

Der Einstellungsbereich kann während der laufenden Darstellung über die Schaltfläche **„⚙“** in der unteren Bedienleiste wieder geöffnet werden.

### 3.9 Untere Bedienleiste

Nach dem Start wird am unteren Bildschirmrand eine Bedienleiste eingeblendet. Sie enthält die Schaltflächen:

- **„▶ Start“**
- **„Ⅱ Pause“**
- **„⏮ Lyrics zurück“**
- **„Lyrics weiter ⏭“**
- **„⚙“**
- **„⛶ Vollbild“**

Die Leiste passt sich auf schmalen Bildschirmen an und kann bei Bedarf umbrechen.

---

## 4. Unterstützte Eingaben

### 4.1 Apple-Music-Playlist-Link

Das Eingabefeld ist mit folgendem Text beschriftet:

> Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)

Erwartet wird eine vollständige URL, beispielsweise eine Adresse mit der Domain `music.apple.com`. Der Link ist optional.

Bei einem gültigen Link wird beim Start eine zusätzliche Apple-Music-Seite in einem neuen Browser-Tab geöffnet.

Zulässig sind laut Quellcode nur die Hostnamen:

- `music.apple.com`
- `itunes.apple.com`

Andere Domains werden abgelehnt.

### 4.2 Hintergrundvideo

Das Eingabefeld trägt die Bezeichnung:

> Hintergrundvideo auswählen

Über die Schaltfläche **„Alles starten“** kann eine lokale Videodatei ausgewählt werden. Der Quellcode legt keine certain Dateiformate oder maximalen Größen fest.

Das Video wird lokal über eine temporäre Objekt-URL eingebunden. Es wird nicht über die Website auf einen Server hochgeladen.

### 4.3 Einzelne Lyrics-Datei

Das Eingabefeld trägt die Bezeichnung:

> Einzelne Lyrics-Datei (.lrc oder .lcr)

Akzeptiert werden Dateien mit den Endungen:

- `.lrc`
- `.lcr`

Die Endung wird ohne Rücksicht auf Groß- und Kleinschreibung geprüft. Unmittelbar an den Dateinamen angehängte Leerzeichen werden beim Erkennen der Dateiendung berücksichtigt.

### 4.4 Lyrics-Ordner

Das Eingabefeld trägt die Bezeichnung:

> Lyrics-Ordner mit Unterordnern auswählen

Damit kann ein Verzeichnis einschließlich seiner Unterordner ausgewählt werden. Die Oberfläche nennt als Beispiel:

> 1/song.lrc, 2/song.lrc, 10/song.lrc.

Aus dem ausgewählten Verzeichnis werden ausschließlich Dateien mit `.lrc`- oder `.lcr`-Endung übernommen.

Die Sortierung erfolgt numerisch. Dadurch wird beispielsweise die folgende Reihenfolge erzeugt:

1. `1/song.lrc`
2. `2/song.lrc`
3. `10/song.lrc`

Andernfalls wäre eine einfache alphabetische Sortierung häufig die unerwartete Reihenfolge `1`, `10`, `2`.

### 4.5 Coverbild

Das Eingabefeld trägt die Bezeichnung:

> Coverbild (optional)

Eine lokale Bilddatei kann ausgewählt werden. Das Bild erscheint anschließend oben links.

Unterstützte Bildformate, maximale Dateigrößen und empfohlene Auflösung sind im Quellcode nicht eindeutig erkennbar.

### 4.6 Animationsfarbe

Das Farbfeld trägt die Bezeichnung:

> Feste Animationsfarbe

Die Farbe wird sofort geändert. Sie steuert mindestens:

- die Farbe der pulsierenden Kreisform,
- die grüne beziehungsweise farblich gewählte Fortschrittsleiste,
- die Hintergrundfarbe der hervorgehobenen Schaltflächen.

Die Oberfläche weist ausdrücklich darauf hin:

> Die Kreis-Pulse sind simuliert; die Farbe bleibt fest.

Es gibt somit keinen automatischen Farbwechsel und keine aus der Musik abgeleitete Farbanalyse.

---

## 5. Bedienung Schritt für Schritt

### Schritt 1: Apple-Music-Playlist-Link optional eingeben

1. Öffnen Sie die Website.
2. Klicken Sie in das Feld **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“**.
3. Fügen Sie einen vollständigen Apple-Music-Link ein.

Der Link ist nur erforderlich, wenn beim Start zusätzlich eine Apple-Music-Seite geöffnet werden soll.

### Schritt 2: Hintergrundvideo auswählen

1. Klicken Sie auf das Feld **„Hintergrundvideo auswählen“**.
2. Wählen Sie im Browser eine lokale Videodatei aus.
3. Prüfen Sie, ob die Datei in der Systemvorschau wiedergegeben werden kann.

Die Website beginnt das Video erst im Zusammenhang mit dem Start beziehungsweise der Wiedergabe.

### Schritt 3: Lyrics auswählen

Für eine einzelne Datei:

1. Klicken Sie auf das Feld **„Einzelne Lyrics-Datei (.lrc oder .lcr)“**.
2. Wählen Sie eine `.lrc`- oder `.lcr`-Datei aus.
3. Prüfen Sie die Statusanzeige. Bei erfolgreichem Laden erscheint ein Hinweis wie „1 Lyrics-Datei(en) geladen“.

Für mehrere Dateien in Ordnern:

1. Klicken Sie auf das Feld **„Lyrics-Ordner mit Unterordnern auswählen“**.
2. Wählen Sie den übergeordneten Ordner aus.
3. Prüfen Sie die Warteschlangenanzeige unterhalb der Lyrics.

Die zuletzt ausgewählte Einzeldatei oder Ordnerwahl ersetzt die zuvor geladene Warteschlange.

### Schritt 4: Coverbild optional auswählen

1. Klicken Sie auf das Feld **„Coverbild (optional)“**.
2. Wählen Sie eine lokale Bilddatei aus.
3. Das Cover wird oben links angezeigt.

### Schritt 5: Animationsfarbe auswählen

1. Klicken Sie auf das Farbfeld **„Feste Animationsfarbe“**.
2. Wählen Sie eine Farbe aus.
3. Die Änderung wird unmittelbar auf die Oberfläche angewendet.

### Schritt 6: Visualizer starten

1. Klicken Sie auf **„▶ Alles starten“**.
2. Auf macOS kann der Browser versuchen, den Kurzbefehl **„Start“** zu öffnen.
3. Falls eine Playlist-URL eingetragen wurde, öffnet sich zusätzlich die Apple-Music-Seite in einem neuen Tab.
4. Die Website versucht, in den Vollbildmodus zu wechseln.
5. Das Hintergrundvideo beginnt, sofern es ausgewählt wurde und die automatische Wiedergabe erlaubt ist.
6. Das Einstellungsfenster wird ausgeblendet und die untere Bedienleiste erscheint.

### Schritt 7: Darstellung steuern

#### Wiedergabe fortsetzen
