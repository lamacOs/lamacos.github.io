<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# coolvisualize

**Vermuteter Zweck:**  
coolvisualize ist ein browserbasierter Musik-Visualizer für macOS. Die Website zeigt ein Hintergrundvideo, ein optional ausgewähltes Coverbild, zeitgestempelte Lyrics und pulsierende Farbanimationen in einer Vollbildansicht. Zusätzlich kann eine Apple-Music-Playlist geöffnet und ein macOS-Kurzbefehl namens **„Start“** aufgerufen werden.

**Quellcode-Pfad:** `coolvisualize`  
**Quellcode-Dateien:** `coolvisualize/index.html`, `coolvisualize/shortcut.txt`  
**Datum der Erstellung:** 15.03.2026

> Die Angaben basieren ausschließlich auf den bereitgestellten Quellcode-Auszügen. Ein vollständiger Server, eine Installation oder zusätzliche Konfiguration sind im Quellcode nicht erkennbar.

---

## 1. Überblick und Voraussetzungen

### Bestätigte Funktionen

coolvisualize kann:

- ein lokales Hintergrundvideo anzeigen;
- ein lokales Coverbild anzeigen;
- einzelne LRC- oder LCR-Lyrics-Dateien laden;
- einen ganzen Ordner mit Lyrics-Dateien auswählen;
- Lyrics-Dateien numerisch sortieren;
- die Lyrics zeitgesteuert anzeigen;
- zwischen mehreren Lyrics-Dateien vorwärts und zurück wechseln;
- die Visualisierung starten, pausieren und fortsetzen;
- einen optionalen Apple-Music-Playlist-Link öffnen;
- die Website in den Vollbildmodus versetzen;
- die Animationsfarbe frei wählen;
- den macOS-Kurzbefehl **„Start“** über die macOS-Shortcuts-App aufrufen.

### Voraussetzungen

Für die vollständige Nutzung sind folgende Voraussetzungen erforderlich beziehungsweise im Quellcode erkennbar:

1. Ein moderner Browser mit Unterstützung für:
   - HTML5-Video;
   - JavaScript;
   - Datei-Uploads;
   - gegebenenfalls das Browservollbild.
2. Für das Starten des Kurzbefehls:
   - macOS;
   - die Apple-Shortcuts-App;
   - ein installierter beziehungsweise in der Shortcuts-App verfügbarer Kurzbefehl mit der Bezeichnung **„Start“**.
3. Lokale Dateien:
   - ein Hintergrundvideo;
   - eine oder mehrere `.lrc`- oder `.lcr`-Dateien;
   - optional ein Coverbild.

Der Quellcode enthält einen Verweis auf einen iCloud-Kurzbefehl. Der konkrete Link wird hier aus Sicherheitsgründen nicht wiedergegeben. Ob der Kurzbefehl auf einem anderen Gerät verfügbar ist, muss vom Besucher selbst sichergestellt werden.

> **Hinweis:** Im Quellcode ist nicht eindeutig erkennbar, welche konkreten Aktionen der macOS-Kurzbefehl „Start“ intern ausführt. Die Website ruft ihn lediglich über die macOS-URL-Schemainteraktion `shortcuts://run-shortcut` auf.

---

## 2. Sichtbare Bereiche der Website

### 2.1 Hauptdarstellungsbereich

Im Hintergrund wird standardmäßig ein dunkler Farbverlauf angezeigt.

Nach Auswahl eines Videos und einem Start wird das Video in diesem Bereich sichtbar. Es läuft in Schleife und wird auf die verfügbare Bildschirmfläche skaliert.

Ein leichter dunkler Schleier liegt über dem Hintergrund. Er verbessert die Lesbarkeit der Lyrics und der Bedienelemente.

### 2.2 Coverbild

Oben links befindet sich ein quadratisches Coverbild.

- Ohne Coverauswahl bleibt der Bildbereich leer beziehungsweise dunkel.
- Nach Auswahl eines Coverbilds wird die Datei als Bildschirmcover verwendet.
- Es wird ein rechteckiges Format beschnitten, damit das Cover die vorgesehene quadratische Fläche ausfüllt.

### 2.3 Track-Anzeige und Status

Neben dem Coverbild werden angezeigt:

- der Name der aktuell ausgewählten Lyrics-Datei;
- darunter der aktuelle Status.

Mögliche Statusmeldungen im Quellcode sind:

- **„Bereit zum Starten“**
- **„X Lyrics-Datei(en) geladen“**
- **„Keine Lyrics geladen“**
- **„Visualizer läuft“**
- **„Visualizer pausiert“**
- **„Video konnte nicht automatisch starten.“**
- **„Vollbild nicht verfügbar – bitte über das Browsermenü aktivieren.“**

### 2.4 Animationskreis

Oben rechts befindet sich ein leuchtender Kreis in der aktuell gewählten Animationsfarbe.

Der Kreis pulsiert in einem festen Intervall. Die Pulsierung ist im Quellcode ausdrücklich **simuliert** und nicht an tatsächlich erkannte Beats der Musik gekoppelt.

Die Farbe bleibt während der laufenden Visualisierung unverändert. Es findet keine automatische Farbrotation statt.

### 2.5 Lyrics-Anzeige

In der Bildschirmmitte wird jeweils die aktuelle Textzeile groß angezeigt.

Vor dem ersten Zeitstempel bleibt der Bereich leer. Wenn eine Datei geladen wurde, aber keine gültigen Zeitstempel enthält, erscheint:

**„Keine zeitgestempelten Lyrics gefunden.“**

Die Anzeige kann mehrere Zeilen enthalten. Mehrere LRC-Zeitstempel für dieselbe Textzeile werden unterstützt.

### 2.6 Einstellungsbereich

Beim ersten Aufruf ist ein mittig platziertes Panel mit dem Titel **„🎵 Music Visualizer“** sichtbar.

Es enthält:

- das Apple-Music-Eingabefeld;
- die Dateiauswahl für das Hintergrundvideo;
- die Dateiauswahl für eine einzelne Lyrics-Datei;
- die Ordnerauswahl für Lyrics-Dateien;
- die Dateiauswahl für ein Coverbild;
- die Auswahl der Animationsfarbe;
- die Schaltflächen **„▶ Alles starten“** und **„⛶ Vollbild“**;
- einen erklärenden Hinweistext.

Nach dem Start wird dieses Panel ausgeblendet. Über die Schaltfläche **„⚙“** kann es wieder geöffnet werden.

### 2.7 Untere Bedienleiste

Nach dem Start erscheint am unteren Bildschirmrand eine Bedienleiste mit:

- **„▶ Start“**
- **„Ⅱ Pause“**
- **„⏮ Lyrics zurück“**
- **„Lyrics weiter ⏭“**
- **„⚙“**
- **„⛶ Vollbild“**

Über der Bedienleiste wird bei mehreren geladenen Lyrics-Dateien eine_QUEUE-Anzeige_ eingeblendet, zum Beispiel:

**„Lyrics 2 / 5 · 2/song.lrc“**

### 2.8 Fortschrittsanzeige

Am untersten Bildschirmrand befindet sich eine dünne grüne Linie. Sie zeigt den Fortschritt des Hintergrundvideos an.

Die Anzeige wird nur gefüllt, wenn die Videolänge technisch ermittelt werden kann.

---

## 3. Vorbereitung und Dateien

### 3.1 Hintergrundvideo auswählen

1. Öffnen Sie die Website in einem Browser.
2. Klicken Sie im Einstellungsbereich auf **„Hintergrundvideo auswählen“**.
3. Wählen Sie eine lokale Videodatei aus.
4. Das Video wird für die spätere Wiedergabe vorgemerkt.

Die Datei wird lokal über eine temporäre Browser-Objekt-URL eingebunden. Im Quellcode ist kein Upload auf einen Server erkennbar.

**Bestätigte Einschränkung:** Eine Liste der unterstützten Videoformate ist im Quellcode nicht angegeben. Ob eine konkrete Datei abgespielt werden kann, hängt daher von den vom Browser unterstützten Videoformaten und Codecs ab.

### 3.2 Einzelne Lyrics-Datei auswählen

1. Klicken Sie auf **„Einzelne Lyrics-Datei (.lrc oder .lcr)“**.
2. Wählen Sie eine `.lrc`- oder `.lcr`-Datei aus.
3. Die Datei wird geladen und als einzelner Eintrag in die Lyrics-Reihenfolge aufgenommen.
4. Der Status zeigt die Anzahl der geladenen Lyrics-Dateien.
5. Der Name der Datei erscheint neben dem Cover sowie in der Queue-Anzeige.

Bei der Auswahl einer neuen einzelnen Datei ersetzt diese die zuvor geladene Warteschlange.

### 3.3 Lyrics-Ordner auswählen

1. Klicken Sie auf **„Lyrics-Ordner mit Unterordnern auswählen“**.
2. Wählen Sie einen Ordner aus.
3. Die Website übernimmt daraus die unterstützten Lyrics-Dateien.

Die Ordnerauswahl erfasst auch Unterordner. Die relativen Pfade werden für die Sortierung und Anzeige verwendet.

### 3.4 Unterstützte Lyrics-Formate

Bestätigt unterstützt werden:

- `.lrc`
- `.lcr`

Die Endung wird ohne Rücksicht auf Groß- oder Kleinschreibung erkannt. Unerwartete Leerzeichen am Ende des Dateinamens werden bei der Prüfung berücksichtigt.

Andere Dateitypen werden aus der Auswahl verworfen.

### 3.5 Sortierung der Lyrics-Dateien

Die Dateien werden numerisch sortiert. Dadurch ergibt sich beispielsweise folgende Reihenfolge:

1. `1/song.lrc`
2. `2/song.lrc`
3. `10/song.lrc`

Die Sortierung berücksichtigt den relativen Pfad innerhalb des ausgewählten Ordners.

Doppelte relative Pfade werden nur einmal übernommen. Die Prüfung erfolgt unabhängig von der Groß- und Kleinschreibung.

### 3.6 Coverbild auswählen

1. Klicken Sie auf **„Coverbild (optional)“**.
2. Wählen Sie ein lokales Bild aus.
3. Das Bild erscheint oben links auf der Website.

Das Coverbild ist optional. Die Visualisierung kann auch ohne Coverbild gestartet werden.

---

## 4. Bedienung Schritt für Schritt

## 4.1 Animationsfarbe auswählen

1. Klicken Sie im Einstellungsbereich auf das Farbfeld neben **„Feste Animationsfarbe“**.
2. Wählen Sie im Browser-Farbwähler eine Farbe aus.
3. Der Kreis oben rechts verwendet sofort die ausgewählte Farbe.

Die Farbe wird auch für die Fortschrittslinie verwendet.

Die Farbänderung ist jederzeit möglich. Der Quellcode enthält keine automatische Farbwechsel- oder Farbzyklusfunktion.

## 4.2 Optionalen Apple-Music-Playlist-Link eingeben

1. Öffnen Sie das Feld **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“**.
2. Fügen Sie einen vollständigen Apple-Music-Link ein, beispielsweise einen Link, der mit `https://music.apple.com/` beginnt.
3. Lassen Sie das Feld leer, wenn keine Playlist geöffnet werden soll.

Beim Start versucht die Website, den Link in einem neuen Browser-Tab zu öffnen.

### Unterstützte Link-Hosts

Der Code akzeptiert nur Links mit genau einem dieser Hostnamen:

- `music.apple.com`
- `itunes.apple.com`

Andere Domains werden abgelehnt. Auch ein formal ungültiger Link führt zu einer Fehlermeldung.

---

## 4.3 Visualizer starten

1. Wählen Sie bei Bedarf ein Hintergrundvideo aus.
2. Laden Sie eine einzelne Lyrics-Datei oder einen Lyrics-Ordner.
3. Wählen Sie optional ein Coverbild aus.
4. Wählen Sie optional die Animationsfarbe.
5. Geben Sie optional einen Apple-Music-Playlist-Link ein.
6. Klicken Sie auf **„▶ Alles starten“**.

Beim Start passiert Folgendes:

1. Der macOS-Kurzbefehl **„Start“** wird aufgerufen.
2. Ein vorhandener Apple-Music-Link wird zusätzlich in einem neuen Tab geöffnet.
3. Die Website versucht, in den Vollbildmodus zu wechseln.
4. Das Hintergrundvideo wird ab Position null gestartet.
5. Das Einstellungsfenster wird ausgeblendet.
6. Die untere Bedienleiste wird eingeblendet.
7. Der Status wechselt zu **„Visualizer läuft“**.
8. Die Lyrics werden anhand der Zeitstempel eingeblendet.
9. Der Kreis beginnt zu pulsieren.
10. Die Fortschrittslinie des Videos füllt sich.

### Start ohne Lyrics

Der Start ist auch ohne Lyrics-Datei möglich. In diesem Fall bleibt der zentrale Lyrics-Bereich ohne Songtext. Das Video, der Kreis und die Bedienleiste werden trotzdem gestartet.

### Start ohne Video

Auch ohne Hintergrundvideo kann die Visualisierung gestartet werden. Der zentrale Hintergrund bleibt dann der eingebaute dunkle Verlauf.

---

## 4.4 Video und Lyrics pausieren

Klicken Sie in der unteren Bedienleiste auf **„Ⅱ Pause“**.

Danach:

- das Video pausiert;
- die Lyrics-Zeitmessung wird angehalten;
- die pulsierende Animation wird beendet;
- der Status lautet **„Visualizer pausiert“**.

Mit **„▶ Start“** wird die Visualisierung fortgesetzt. Das Video setzt seine Wiedergabe an der bisherigen Stelle fort, und die Lyrics-Timeline wird ebenfalls anhand der bis zum Pausieren verstrichenen Zeit fortgeführt.

---

## 4.5 Zwischen Lyrics-Dateien wechseln

### Zur nächsten Datei

Klicken Sie auf **„Lyrics weiter ⏭“**.

- Wenn eine weitere Lyrics-Datei vorhanden ist, wird sie geladen.
- Name und Queue-Anzeige werden aktualisiert.
- Die Zeitmessung beginnt für diese Datei wieder bei null.
- Der zentrale Text bleibt bis zum ersten Zeitstempel leer.

Bei der letzten Datei bleibt die aktuelle Datei unverändert.

### Zur vorherigen Datei

Klicken Sie auf **„⏮ Lyrics zurück“**.

- Wenn eine vorherige Lyrics-Datei vorhanden ist, wird sie geladen.
- Name und Queue-Anzeige werden aktualisiert.
- Die Zeitmessung beginnt für diese Datei wieder bei null.

Bei der ersten Datei bleibt die aktuelle Datei unverändert.

> Der Qu
