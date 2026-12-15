<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# coolvisualize – Support-Dokumentation

**Website:** coolvisualize  
**Vermuteter Zweck:** lokaler Musik-Visualizer für Lyrics, Hintergrundvideo, Coverbild und eine simulierte pulsierende Kreis-Animation. Optional kann eine Apple-Music-Playlist geöffnet werden.  
**Quellcode-Pfad:** `coolvisualize`  
**Datum der Erstellung:** 18.02.2025  

> **Bestätigungsstand:** Die folgenden Funktionen wurden direkt aus dem Quellcode in `coolvisualize/index.html` abgeleitet. Details über die Inhalte des macOS-Kurzbefehls „Start“ sind im Quellcode nicht eindeutig erkennbar.

---

## 1. Überblick

Bei **coolvisualize** handelt es sich um eine einzelne, clientseitig ausgeführte Weboberfläche. Sie dient dazu, Musik mit folgenden Elementen darzustellen:

- zeitlich synchronisierten Lyrics,
- einem lokal ausgewählten Hintergrundvideo,
- einem optionalen Coverbild,
- einer fest wählbaren Animationsfarbe,
- einer pulsierenden Kreis-Animation,
- einer optional in Apple Music geöffneten Playlist.

Die Seite arbeitet überwiegend lokal im Browser. Für Video, Cover und Lyrics werden Dateien vom Gerät des Besuchers verwendet.

**Im Quellcode nicht eindeutig erkennbar:**

- ob und in welchem Umfang Daten an einen Server übertragen werden,
- welche genaue Funktion der eingebundene macOS-Kurzbefehl „Start“ ausführt,
- ob der Kurzbefehl das Audio selbst startet, die Playlist steuert oder lediglich Apple Music öffnet,
- ob eine Apple-Music-Wiedergabe automatisch mit den Lyrics synchronisiert wird.

Der Quellcode enthält keine erkennbare Implementierung, die laufende Apple-Music-Wiedergabe automatisch mit den lokalen Lyrics zu synchronisieren. Die Lyrics werden anhand der lokalen Laufzeit beziehungsweise der Videolaufzeit gesteuert.

---

## 2. Voraussetzungen

### Für die grundlegende Nutzung

- Ein aktueller Browser mit Unterstützung für:
  - lokale Dateiauswahl,
  - HTML5-Video,
  - JavaScript,
  - optional Fullscreen.
- Eine lokale Videodatei für die sichtbare Animation.
- Eine oder mehrere lokale Lyrics-Dateien im Format `.lrc` oder `.lcr`.

### Für den macOS-Kurzbefehl

- Ein Apple-Betriebssystem mit Unterstützung für die im Quellcode verwendete `shortcuts://`-Verknüpfung.
- Ein in den Apple-Kurzbefehlen eingerichteter und verfügbarer Kurzbefehl mit der Bezeichnung **„Start“**.
- Der Kurzbefehl muss auf diesem Gerät beziehungsweise in der Apple-Shortcuts-App freigegeben sein.

**Im Quellcode nicht eindeutig erkennbar:** Die vollständige Konfiguration des Kurzbefehls „Start“. Im Repository ist lediglich ein Verweis auf eine externe Shortcut-Ressource vorhanden. Deren Inhalt und mögliche Berechtigungen können aus dem gezeigten Quellcode nicht nachvollzogen werden.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Hintergrund

Die Website verwendet einen dunklen Seitenhintergrund. Oberhalb des Hintergrunds liegt eine leichte dunkle Schattierung, damit Texte und Bedienelemente besser lesbar bleiben.

### 3.2 Coverbild oben links

Oben links befindet sich ein quadratisches Coverbild.

- Es ist zunächst ohne sichtbares Bild.
- Nach Auswahl eines Coverbilds wird das gewählte Bild dort angezeigt.
- Das Bild ist abgerundet und erhält einen Schatten.

### 3.3 Track-Anzeige

Neben dem Coverbild steht zunächst:

**lamacOs Visualizer**

Darunter befindet sich eine Statusanzeige. Mögliche sichtbare Zustände sind unter anderem:

- „Bereit zum Starten“
- „Lyrics-Datei(en) geladen“
- „Keine Lyrics geladen“
- „Visualizer läuft“
- „Visualizer pausiert“
- „Video konnte nicht automatisch starten.“
- „Vollbild nicht verfügbar – bitte über das Browsermenü aktivieren.“

Sobald eine Lyrics-Datei ausgewählt wurde, wird hier der Dateiname der aktuell ausgewählten Lyrics-Datei angezeigt.

### 3.4 Kreis-Animation oben rechts

Oben rechts befindet sich ein leuchtender Kreis.

- Die Farbe entspricht der im Einstellungsbereich gewählten Animationsfarbe.
- Während der Visualizer läuft, wird der Kreis regelmäßig vergrößert und wieder verkleinert.
- Die Pulsbewegung ist zeitgesteuert und simuliert.
- Sie analysiert im Quellcode nicht automatisch die tatsächliche Musik.

**Bestätigt:** Die Pulsanimation ist simuliert und nicht an eine echte Audioanalyse gekoppelt.

### 3.5 Lyrics-Anzeige

In der Mitte der Seite wird der aktuelle Liedtext groß angezeigt.

Vor dem Start steht dort:

> Wähle deine Lyrics aus

Bei einer laufenden Anzeige erscheinen dort die synchronisierten Textzeilen.

### 3.6 Einstellungsbereich

Beim ersten Aufruf ist ein mittig positioniertes Panel mit der Überschrift **„🎵 Music Visualizer“** sichtbar. Darunter befindet sich der Untertitel:

> Deine Musik. Dein Video. Dein Style.

Das Panel enthält:

- das Eingabefeld **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“**,
- die Dateiauswahl **„Hintergrundvideo auswählen“**,
- die Dateiauswahl **„Einzelne Lyrics-Datei (.lrc oder .lcr)“**,
- die Ordnerauswahl **„Lyrics-Ordner mit Unterordnern auswählen“**,
- die Dateiauswahl **„Coverbild (optional)“**,
- die Farbauswahl **„Feste Animationsfarbe“**,
- die Schaltflächen **„▶ Alles starten“** und **„⛶ Vollbild“**.

### 3.7 Untere Werkzeugleiste

Nach dem Start wird das Einstellungsfenster ausgeblendet. Stattdessen erscheint am unteren Bildschirmrand eine Werkzeugleiste mit:

- **„▶ Start“**
- **„Ⅱ Pause“**
- **„⏮ Lyrics zurück“**
- **„Lyrics weiter ⏭“**
- **„⚙“**
- **„⛶ Vollbild“**

Die Schaltfläche **„⚙“** öffnet das Einstellungsfenster erneut.

### 3.8 Queue-Anzeige

Über der Werkzeugleiste wird der aktuelle Stand der Lyrics-Liste angezeigt, beispielsweise:

> Lyrics 1 / 3 · 1/song.lrc

Diese Information erscheint nur, wenn mindestens eine Lyrics-Datei geladen wurde.

### 3.9 Fortschrittsanzeige

Am unteren Seitenrand befindet sich eine dünne grüne Linie. Sie zeigt den Fortschritt des ausgewählten Videos an, sofern das Video eine gültige Dauer besitzt.

---

## 4. Unterstützte Dateiformate

### 4.1 Lyrics

Bestätigt unterstützt werden:

- `.lrc`
- `.lcr`

Die Endung wird unabhängig von Groß- und Kleinschreibung erkannt. Unerwartete Leerzeichen am Ende des Dateinamens werden beim Prüfen toleriert.

Andere Dateitypen werden in der Lyrics-Auswahl ignoriert.

### 4.2 LRC-Zeitstempel

Der Parser erkennt Zeitstempel im Format:

```text
[mm:ss]
[mm:ss.x]
[mm:ss.xxx]
```

Der Doppelpunkt und ein optionaler Bruchteil können alternativ auch als Punkt verwendet werden. Beispiel:

```text
[00:12.50]Beispieltext
```

Mehrere Zeitstempel in derselben Zeile werden unterstützt. Der Text wird für jeden gefundenen Zeitstempel als eigener Eintrag in die Anzeige aufgenommen.

Zeilen ohne Zeitstempel und ohne verwertbaren Text werden nicht angezeigt. Dateien ohne zeitgestempelte Lyrics gelten als geladen, zeigen jedoch:

> Keine zeitgestempelten Lyrics gefunden.

### 4.3 Video

Das Video wird über die übliche Browser-Dateiauswahl geladen. Die konkreten unterstützten Container- und Codec-Formate sind im Quellcode nicht ausdrücklich eingeschränkt. Sie hängen daher von der Unterstützung des verwendeten Browsers ab.

### 4.4 Coverbild

Für das Coverbild wird ebenfalls eine lokale Datei verwendet. Das Quellcode-Limit für Bildgrößen und Bildformate ist nicht ausdrücklich festgelegt; dieDarstellung hängt von der Browserunterstützung ab.

---

## 5. Bedienung Schritt für Schritt

### Schritt 1: Hintergrundvideo auswählen

1. Öffnen Sie das mittig angezeigte Panel **„🎵 Music Visualizer“**.
2. Wählen Sie unter **„Hintergrundvideo auswählen“** eine lokale Videodatei aus.

Die Datei wird für die Vorschau beziehungsweise Wiedergabe geladen. Im Quellcode ist kein Upload-Vorgang erkennbar.

### Schritt 2: Coverbild auswählen

1. Wählen Sie unter **„Coverbild (optional)“** ein lokales Bild aus.
2. Das Bild erscheint sofort oben links.

Der Schritt ist optional. Das Coverbild wird unabhängig vom Startvorgang angezeigt.

### Schritt 3: Lyrics auswählen

Es stehen zwei Möglichkeiten zur Verfügung.

#### Einzelne Datei

1. Wählen Sie unter **„Einzelne Lyrics-Datei (.lrc oder .lcr)“** eine Datei aus.
2. Die Datei wird geladen und als einzelner Eintrag in die Lyrics-Liste aufgenommen.

#### Ordner mit Unterordnern

1. Wählen Sie unter **„Lyrics-Ordner mit Unterordnern auswählen“** einen Ordner aus.
2. Alle enthaltenen `.lrc`- und `.lcr`-Dateien werden übernommen.
3. Die Dateien werden anhand ihres relativen Pfades natürlich sortiert.

Die Sortierung versteht numerische Bestandteile. Dadurch wird beispielsweise folgende Reihenfolge erzeugt:

```text
1/song.lrc
2/song.lrc
10/song.lrc
```

und nicht:

```text
1/song.lrc
10/song.lrc
2/song.lrc
```

Beim Einlesen der Dateien wird ein fehlerhafter Einzelfall nicht automatisch beendet. Eine nicht lesbare Datei wird übersprungen; die übrigen Dateien können weiterhin geladen werden.

### Schritt 4: Animationsfarbe festlegen

1. Öffnen Sie das Feld **„Feste Animationsfarbe“**.
2. Wählen Sie eine Farbe.

Die ausgewählte Farbe wird für:

- die Kreis-Animation,
- die Fortschrittsanzeige,
- die Farbe der Schaltfläche **„▶ Alles starten“**

verwendet.

Die Farbe wechselt nicht automatisch. Die angezeigte Pulsbewegung bleibt ebenfalls fest in der gewählten Farbe.

### Schritt 5: Optionalen Apple-Music-Link eingeben

1. Geben Sie unter **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“** einen Apple-Music-Link ein.
2. Das Feld akzeptiert URLs mit den Hostnamen:
   - `music.apple.com`
   - `itunes.apple.com`

Das Eingabefeld steuert nicht die lokale Lyrics-Zeitsteuerung. Es dient ausschließlich dazu, beim Start zusätzlich die Playlist in einem neuen Browser-Tab zu öffnen.

### Schritt 6: Alles starten

1. Klicken Sie auf **„▶ Alles starten“**.
2. Die Website versucht, den macOS-Kurzbefehl **„Start“** aufzurufen.
3. Falls ein Playlist-Link eingetragen wurde, wird die Apple-Music-Seite zusätzlich in einem neuen Tab geöffnet.
4. Der Browser versucht, in den Vollbildmodus zu wechseln.
5. Das Video wird ab dem Beginn gestartet.
6. Das Einstellungsfenster wird ausgeblendet und die Werkzeugleiste erscheint.

macOS kann beim ersten Aufruf des Kurzbefehls eine Bestätigung anzeigen. Diese Bestätigung muss auf dem Apple-Gerät erteilt werden.

---

## 6. Bedienung während der laufenden Anzeige

### 6.1 Start und Pause

- **„▶ Start“** setzt eine pausierte Anzeige fort.
- **„Ⅱ Pause“** hält Video, Lyrics-Zeitberechnung und Kreis-Animation an.

Beim Pausieren wird die bereits verstrichene Zeit gespeichert. Beim Fortsetzen läuft die Lyrics-Anzeige ab dem gespeicherten Zeitpunkt weiter.

### 6.2 Lyrics weiterschalten

**„Lyrics weiter ⏭“** wechselt zur nächsten geladenen Lyrics-Datei.

- Der Zeitpunkt der Lyrics-Anzeige wird auf null zurückgesetzt.
- Der nächste Eintrag wird in der Queue-Anzeige und oben als aktueller Dateiname angezeigt.
- Wenn bereits die letzte Datei aktiv ist, passiert nichts.

### 6.3 Lyrics zurück

**„⏮ Lyrics zurück“** wechselt zur vorherigen geladenen Lyrics-Datei.

- Der Zeitpunkt der Lyrics-Anzeige wird auf null zurückgesetzt.
- Wenn bereits die erste Datei aktiv ist, passiert nichts.

### 6.4 Einstellungen öffnen

Klicken Sie auf **„⚙“**, um das Einstellungsfenster erneut anzuzeigen.

Die laufende Anzeige wird dabei nicht ausdrücklich pausiert.

### 6.5 Vollbild

Sie können den Vollbildmodus auf zwei Arten aktivieren:

- über **„⛶ Vollbild“** im Einstellungsfenster,
- über **„⛶ Vollbild“** in der unteren Werkzeugleiste.

Nach erfolgreichem Wechsel lautet die
