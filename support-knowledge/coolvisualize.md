<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# coolvisualize – Support-Dokumentation

**Website-Name:** coolvisualize  
**Vermuteter Zweck:** Vollbild-Musikvisualizer für macOS, der ein Hintergrundvideo, zeitgestempelte Lyrics, ein optionales Coverbild, eine Apple-Music-Playlist und pulsierende Farbanimationen kombiniert.  
**Quellcode-Pfad:** `coolvisualize`  
**Datum der Erstellung:** 18. März 2026

> **Hinweis zum Umfang:** Diese Dokumentation basiert auf den bereitgestellten Quellcode-Auszügen. Der Quellcode kann unvollständig sein. Funktionen, die sich daraus nicht eindeutig ergeben, sind entsprechend gekennzeichnet.

---

## 1. Überblick

Bei **coolvisualize** handelt es sich um eine einzelne, browserbasierte Visualizer-Seite. Im Quellcode trägt sie die Seitentitel und Bezeichnungen **„lamacOs Music Visualizer“**, **„lamacOs Visualizer“** und **„🎵 Music Visualizer“**. Der Produktname „coolvisualize“ stammt aus dem angegebenen Repository-Namen.

Die Website kann:

- ein lokal ausgewähltes Hintergrundvideo abspielen,
- einzelne Lyrics-Dateien oder ganze Lyrics-Ordner laden,
- Lyrics aus `.lrc`- und `.lcr`-Dateien zeitgesteuert anzeigen,
- mehrere Lyrics-Dateien als Warteschlange organisieren,
- zwischen den Lyrics-Dateien vor- und zurückspringen,
- ein optionales Coverbild anzeigen,
- eine Apple-Music-Playlist in einem neuen Browser-Tab öffnen,
- eine feste Animationsfarbe auswählen,
- Video, Lyrics und Animation pausieren beziehungsweise fortsetzen,
- in den Vollbildmodus wechseln,
- einen macOS-Kurzbefehl mit dem Namen **„Start“** aufrufen.

---

## 2. Voraussetzungen

### 2.1 Unterstützter Browser

Im Quellcode werden moderne Browser-APIs verwendet, unter anderem:

- Auswahl von Dateien,
- Auswahl ganzer Ordner,
- lokal ausgelesene Dateiinhalte,
- `URL.createObjectURL()`,
- Vollbild,
- `requestAnimationFrame`.

Für die Ordnerauswahl wird das HTML-Attribut `webkitdirectory` verwendet. Die vollständige Unterstützung ist daher **nicht in jedem Browser garantiert**. Besonders Safari auf macOS ist durch die Verbindung zum macOS-Kurzbefehl naheliegend; im Quellcode wird Safari beim ersten Aufruf des Kurzbefehls ausdrücklich mentioned.

**Empfehlung:** Verwenden Sie einen aktuellen Browser auf einem macOS-System und testen Sie bei Bedarf zunächst, ob der Ordner im Auswahldialog angezeigt wird.

### 2.2 macOS-Kurzbefehl „Start“

Beim Klick auf **„▶ Alles starten“** versucht die Website, den macOS-Kurzbefehl **„Start“** aufzurufen. Im Repository ist außerdem eine Verknüpfung zu einem iCloud-Kurzbefehl enthalten.

Voraussetzungen dafür sind:

1. Das Gerät verwendet macOS.
2. Der benötigte macOS-Kurzbefehl ist auf dem Gerät verfügbar.
3. Die Berechtigungen des Kurzbefehls wurden bei Bedarf bestätigt.
4. Der Browser darf den Aufruf des Kurzbefehls nicht blockieren.

**Im Quellcode nicht eindeutig erkennbar:** Welche konkreten Aktionen, Berechtigungen oder Dienste der iCloud-Kurzbefehl intern verwendet. Der eigentliche Inhalt des Kurzbefehls ist im bereitgestellten Quellcode nicht enthalten.

### 2.3 Dateien und Format

Für die Lyrics werden die folgenden Erweiterungen unterstützt:

- `.lrc`
- `.lcr`

Die Groß-/Kleinschreibung wird dabei nicht unterschieden. Dateien mit zusätzlichen Leerzeichen am Namenende werden ebenfalls berücksichtigt.

Für das Hintergrundvideo und das Coverbild ist im Quellcode keine bestimmte Dateiformatbeschränkung angegeben. Die tatsächliche Unterstützung hängt daher vom Browser und vom verwendeten Codec ab.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Hintergrund

Die Website besitzt einen dunklen Seitenhintergrund. Nach Auswahl und Start eines Videos wird dieses als fixierte, bildschirmfüllende Hintergrundfläche angezeigt.

Eine dunkle Overlay-Schicht liegt über dem Video, um die Lesbarkeit der weißen Texte zu verbessern.

### 3.2 Coverbild

Oben links befindet sich ein quadratisches Coverbild mit abgerundeten Ecken.

- Ohne Auswahl bleibt der Coverbereich leer beziehungsweise zeigt den vorgesehenen dunklen Hintergrund.
- Nach Auswahl einer Datei wird das Bild lokal in diesem Bereich angezeigt.
- Beim Auswählen einer neuen Datei wird die vorherige temporäre Bild-URL freigegeben.

### 3.3 Track-Anzeige

Neben dem Coverbild zeigt der Bereich **„lamacOs Visualizer“** den Namen der aktuell ausgewählten Lyrics-Datei.

Darunter befindet sich eine Statusanzeige. Mögliche sichtbare Statusmeldungen sind unter anderem:

- **„Bereit zum Starten“**
- **„… Lyrics-Datei(en) geladen“**
- **„Keine Lyrics geladen“**
- **„Visualizer läuft“**
- **„Visualizer pausiert“**
- **„Video konnte nicht automatisch starten.“**
- **„Vollbild nicht verfügbar – bitte über das Browsermenü aktivieren.“**

### 3.4 Farb-Kreis

Oben rechts befindet sich ein runder, leuchtender Kreis.

Der Kreis erhält:

- die unter **„Feste Animationsfarbe“** gewählte Farbe,
- einen passenden Leuchteffekt,
- während des Betriebs regelmäßige kurze Skalierungs- und Leuchtpulse.

Die Pulse sind **simuliert**. Sie werden in einem festen Intervall aktiviert und nicht aus der tatsächlichen Musikwiedergabe oder einer Audioanalyse abgeleitet. Die Farbe wechselt nicht automatisch.

Auf kleinen Bildschirmen wird der Kreis unterhalb des oberen Bereichs positioniert.

### 3.5 Lyrics-Anzeige

In der Mitte des Bildschirms werden die aktuell zeitgestempelten Lyrics groß angezeigt.

- Die Anzeige ist zentriert.
- Mehrere Textzeilen werden unterstützt.
- Vor dem ersten gültigen Zeitstempel bleibt der Textbereich leer.
- Wenn eine Datei geladen wurde, aber keine gültigen Zeitstempel enthält, erscheint **„Keine zeitgestempelten Lyrics gefunden.“**
- Bei einer leeren Warteschlange erscheint **„Keine .lrc- oder .lcr-Dateien gefunden.“**

### 3.6 Einstellungsbereich

Beim ersten Aufruf ist ein mittig positioniertes, halbtransparentes Bedienfeld mit der Überschrift **„🎵 Music Visualizer“** sichtbar.

Es enthält:

1. das Eingabefeld **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“**,
2. die Dateiauswahl **„Hintergrundvideo auswählen“**,
3. die Dateiauswahl **„Einzelne Lyrics-Datei (.lrc oder .lcr)“**,
4. die Ordnerauswahl **„Lyrics-Ordner mit Unterordnern auswählen“**,
5. die Dateiauswahl **„Coverbild (optional)“**,
6. die Farbauswahl **„Feste Animationsfarbe“**,
7. die Schaltflächen **„▶ Alles starten“** und **„⛶ Vollbild“**.

### 3.7 Untere Werkzeugleiste

Nach dem Start wird das Einstellungsfenster ausgeblendet und eine Werkzeugleiste am unteren Bildschirmrand eingeblendet.

Sie enthält:

- **„▶ Start“**
- **„Ⅱ Pause“**
- **„⏮ Lyrics zurück“**
- **„Lyrics weiter ⏭“**
- **„⚙“**
- **„⛶ Vollbild“**

Die Schaltfläche **„⚙“** öffnet das Einstellungsfenster erneut.

### 3.8 Warteschlangeninformation und Fortschrittsanzeige

Über der Werkzeugleiste wird die aktuelle Lyrics-Datei in der Form **„Lyrics 1 / 3 · Ordnername/datei.lrc“** angezeigt.

Ganz unten befindet sich eine dünne grüne Fortschrittsleiste. Sie zeigt den Fortschritt des Hintergrundvideos an, sofern dessen Dauer bekannt ist.

---

## 4. Bedienung Schritt für Schritt

## 4.1 Vorbereitung

1. Öffnen Sie `coolvisualize/index.html` in einem aktuellen Browser.
2. Stellen Sie sicher, dass auf einem macOS-System der benötigte Kurzbefehl **„Start“** verfügbar ist.
3. Halten Sie以下 Dateien bereit:
   - ein optionales Hintergrundvideo,
   - eine oder mehrere `.lrc`- oder `.lcr`-Lyrics-Dateien,
   - ein optionales Coverbild,
   - optional einen Apple-Music-Playlist-Link.

> **Im Quellcode nicht eindeutig erkennbar:** Ob die Seite über einen Webserver ausgeliefert werden muss. Da alle Dateien lokal verarbeitet werden, ist grundsätzlich auch das direkte Öffnen der HTML-Datei möglich. Die Unterstützung kann jedoch je nach Browser und insbesondere bei der Ordnerauswahl oder dem Kurzbefehl-Aufruf variieren.

## 4.2 Hintergrundvideo auswählen

1. Öffnen Sie das sichtbare Einstellungsfenster.
2. Wählen Sie bei **„Hintergrundvideo auswählen“** eine Videodatei aus.
3. Die Datei wird als lokale temporäre Ressource geladen.
4. Sie wird erst nach einem Start als Hintergrund angezeigt.

Es wird eine neue Auswahl verwendet, wenn Sie die Dateiauswahl erneut durchführen.

## 4.3 Coverbild auswählen

1. Wählen Sie bei **„Coverbild (optional)“** eine Bilddatei aus.
2. Das Bild erscheint sofort in der Coveranzeige oben links.

Das Coverbild ist optional und wird unabhängig vom Hintergrundvideo verwendet.

## 4.4 Animationsfarbe festlegen

1. Öffnen Sie das Feld **„Feste Animationsfarbe“**.
2. Wählen Sie eine Farbe aus.
3. Die ausgewählte Farbe wird sofort auf den Kreis und die zugehörigen Effekte angewendet.

Die Farbe bleibt anschließend fest. Es findet keine automatische Farbrotation statt.

## 4.5 Eine einzelne Lyrics-Datei laden

1. Wählen Sie bei **„Einzelne Lyrics-Datei (.lrc oder .lcr)“** eine Datei aus.
2. Die Datei wird gelesen und verarbeitet.
3. In der Statusanzeige erscheint die Anzahl der geladenen Lyrics-Dateien.
4. In der Warteschlangenanzeige wird **„Lyrics 1 / 1 · …“** angezeigt.

Die Auswahl einer einzelnen Lyrics-Datei ersetzt eine zuvor geladene Warteschlange.

## 4.6 Mehrere Lyrics-Dateien aus einem Ordner laden

1. Wählen Sie bei **„Lyrics-Ordner mit Unterordnern auswählen“** den übergeordneten Ordner aus.
2. Die Website durchsucht die Auswahl nach `.lrc`- und `.lcr`-Dateien.
3. Die gefundenen Dateien werden anhand ihres relativen Pfades natürlich sortiert.

Die Sortierung versucht beispielsweise folgende Reihenfolge:

1. `1/song.lrc`
2. `2/song.lrc`
3. `10/song.lrc`

Damit erscheint `2` vor `10`, statt einer rein alphabetischen Sortierung.

Nicht unterstützte Dateitypen werden ignoriert. Doppelte relative Pfade werden nur einmal übernommen.

Die Auswahl eines Ordners ersetzt ebenfalls eine zuvor geladene Warteschlange.

## 4.7 Apple-Music-Playlist öffnen

1. Geben Sie in das Feld **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“** einen vollständigen Apple-Music-Link ein.
2. Klicken Sie auf **„▶ Alles starten“**.
3. Die Website versucht, die Playlist in einem neuen Browser-Tab zu öffnen.

Akzeptierte Hostnamen sind:

- `music.apple.com`
- `itunes.apple.com`

Bei einem anderen Hostnamen oder einem ungültigen URL erscheint die Meldung:

**„Bitte einen gültigen Apple-Music-Link eingeben.“**

Der Link ist optional. Ohne Link wird keine Playlist geöffnet.

## 4.8 Visualizer starten

1. Wählen Sie gegebenenfalls Video, Cover, Lyrics, Farbe und Playlist-Link aus.
2. Klicken Sie auf **„▶ Alles starten“**.
3. Die Website versucht:
   - den macOS-Kurzbefehl **„Start“** aufzurufen,
