<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# coolvisualize – Support-Dokumentation

**Website-Name:** coolvisualize  
**Seitentitel im Quellcode:** „lamacOs Music Visualizer“  
**Vermuteter Zweck:** Der Visualizer zeigt ein lokal ausgewähltes Hintergrundvideo, ein optionales Coverbild, zeitgestempelte Lyrics und eine pulsierende Kreis-Animation in einem Vollbild-Display an.  
**Repository-Pfad:** `coolvisualize`  
**Quellcode-Pfad:** `coolvisualize/index.html`  
**Datum der Erstellung:** 14. März 2026

> **Hinweis zur Quellcodegrundlage:** Diese Dokumentation basiert auf den bereitgestellten Auszügen aus `coolvisualize/index.html` und `coolvisualize/shortcut.txt`. Nicht eindeutig erkennbare Funktionen werden ausdrücklich als solche gekennzeichnet.

---

## 1. Überblick

### 1.1 Was die Website leistet

Die Website ist als lokaler Musik-Visualizer für eine Präsentation, Stream oder Aufnahme konzipiert. Sie kann:

- ein Hintergrundvideo vom eigenen Gerät laden,
- ein einzelnes LRC- oder LCR-Lyrics-Dokument verwenden,
- mehrere Lyrics-Dateien aus einem Ordner in eine Reihenfolge bringen,
- den Liedtext zeitbasiert einblenden,
- ein optionales Coverbild anzeigen,
- eine feste Animationsfarbe wählen,
- das Video und die Visualizer-Timeline starten, pausieren und fortsetzen,
- zwischen mehreren Lyrics-Dateien wechseln,
- in den Vollbildmodus wechseln,
- zusätzlich eine Apple-Music-Playlist in einem neuen Browser-Tab öffnen,
- einen macOS-Kurzbefehl mit dem Namen **„Start“** aufrufen.

### 1.2 Technische Voraussetzungen

Für die Kernfunktionen werden ein aktueller Browser und lokale Dateien benötigt.

Bestätigte Anforderungen und Abhängigkeiten:

- Ein Webbrowser mit Unterstützung für:
  - lokale Dateiauswahl,
  - HTML5-Video,
  - JavaScript,
  - Fullscreen API.
- Eine lokale Hintergrundvideodatei für die Videoanzeige.
- Eine `.lrc`- oder `.lcr`-Datei mit zeitgestempelten Lyrics.
- Für die Ordnerauswahl wird das `webkitdirectory`-Attribut verwendet. Eine Unterstützung ist insbesondere in Chromium-basierten Browsern üblich, im Quellcode wird jedoch keine Einschränkung auf einen bestimmten Browser angezeigt.
- Für den tatsächlich vorgesehenen macOS-Workflow wird ein installierter macOS-Kurzbefehl mit dem Namen **„Start“** vorausgesetzt.
- Für das gleichzeitige Öffnen der Apple-Music-Playlist ist eine Internetverbindung erforderlich.
- Das Website-Bildschirmfoto wird nicht durch die Playlist selbst erzeugt; es handelt sich um einen lokalen Visualizer.

Im Quellcode ist **nicht eindeutig erkennbar**, welche Videoformate der verwendete Browser unterstützt. Bewährte Formate wie MP4 oder WebM können in der Praxis üblich sein, ihre Unterstützung hängt jedoch vom Browser und von den enthaltenen Codecs ab.

### 1.3 Unterstützte Lyrics-Formate

Bestätigt unterstützt werden:

- `.lrc`
- `.lcr`

Die Dateiendung wird unabhängig von Groß- und Kleinschreibung erkannt. Leerzeichen am Ende des Dateinamens werden beim Prüfen toleriert.

---

## 2. Sichtbare Bereiche der Website

### 2.1 Einstellungsbereich „🎵 Music Visualizer“

Beim Öffnen der Website ist ein mittig positioniertes Bedienfeld mit der Überschrift **„🎵 Music Visualizer“** und dem Untertitel **„Deine Musik. Dein Video. Dein Style.“** sichtbar.

Der Bereich enthält:

1. das Eingabefeld **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“**,
2. die Dateiauswahl **„Hintergrundvideo auswählen“**,
3. die Dateiauswahl **„Einzelne Lyrics-Datei (.lrc oder .lcr)“**,
4. die Verzeichnisauswahl **„Lyrics-Ordner mit Unterordnern auswählen“**,
5. die Dateiauswahl **„Coverbild (optional)“**,
6. die Farbauswahl **„Feste Animationsfarbe“**,
7. die Schaltfläche **„▶ Alles starten“**,
8. die Schaltfläche **„⛶ Vollbild“**,
9. einen Hinweistext zum macOS-Kurzbefehl und zu den simulierten Kreis-Pulsen.

### 2.2 Kopfbereich

Oben links werden ein quadratisches Coverbild und der aktuell ausgewählte Dateiname angezeigt. Der Titel des Coverbereichs lautet zunächst **„lamacOs Visualizer“**.

Darunter befindet sich der Status. Zu Beginn steht dort:

> **Bereit zum Starten**

Nach dem Laden von Lyrics oder dem Start wechseln die Texte.

### 2.3 Kreis-Animation

Oben rechts befindet sich ein leuchtender Kreis. Dieser wird im Takt eines simulierten Intervalls größer und leuchtet stärker.

Der Effekt ist eine feste, zeitgesteuerte Animation. Eine echte Audioanalyse ist im Quellcode nicht erkennbar.

### 2.4 Lyrics-Anzeige

In der Bildschirmmitte wird der aktuell zeitgestempelte Liedtext angezeigt.

Vor dem ersten gültigen Zeitstempel bleibt der Bereich leer. Falls eine ausgewählte Datei keine auswertbaren zeitgestempelten Zeilen enthält, erscheint:

> **Keine zeitgestempelten Lyrics gefunden.**

### 2.5 Untere Bedienleiste

Nach dem Start wird am unteren Bildschirmrand eine Bedienleiste sichtbar. Sie enthält:

- **„▶ Start“**
- **„Ⅱ Pause“**
- **„⏮ Lyrics zurück“**
- **„Lyrics weiter ⏭“**
- **„⚙“**
- **„⛶ Vollbild“**

Der Vollbild-Button wechselt nach Aktivierung des Vollbildmodus zu **„⛶ Vollbild aktiv“**.

### 2.6 Warteschlangeninformation

Über der Bedienleiste wird die aktive Lyrics-Datei angezeigt:

> **Lyrics 1 / 3 · 1/song.lrc**

Der genaue Pfad hängt von der Ordnerstruktur ab, die bei der Auswahl verwendet wurde.

### 2.7 Fortschrittsanzeige

Am untersten Bildschirmrand befindet sich eine dünne, grünliche Fortschrittsleiste. Sie entspricht der Abspielposition des Hintergrundvideos.

---

## 3. Schritt-für-Schritt-Anleitung

## 3.1 Erste Einrichtung

1. Öffnen Sie die Website in einem aktuellen Browser.
2. Wählen Sie unter **„Hintergrundvideo auswählen“** eine lokale Videodatei aus.
3. Wählen Sie entweder:
   - unter **„Einzelne Lyrics-Datei (.lrc oder .lcr)“** eine einzelne Datei oder
   - unter **„Lyrics-Ordner mit Unterordnern auswählen“** einen Ordner mit mehreren Lyrics-Dateien.
4. Wählen Sie optional unter **„Coverbild (optional)“** ein Bild aus.
5. Wählen Sie optional unter **„Feste Animationsfarbe“** die gewünschte Farbe.
6. Klicken Sie auf **„▶ Alles starten“**.

Die Dateien werden im Browser verarbeitet. Laut Quellcode werden sie nicht an einen eigenen Server der Website hochgeladen.

## 3.2 Lyrics aus einem Ordner laden

1. Klicken Sie auf **„Lyrics-Ordner mit Unterordnern auswählen“**.
2. Wählen Sie den gewünschten Ordner im Dateidialog aus.
3. Die Website übernimmt nur Dateien mit der Endung `.lrc` oder `.lcr`.
4. Dateien mit anderen Endungen werden ignoriert.
5. Die Dateien werden anhand ihres relativen Pfades natürlich sortiert.

Beispiel:

```text
1/song.lrc
2/song.lrc
10/song.lrc
```

Diese Reihenfolge wird als `1`, `2`, `10` dargestellt und nicht als `1`, `10`, `2`.

Bei mehreren Dateien mit identischem relativem Pfad wird nur eine davon übernommen.

### Auswirkung einer neuen Auswahl

Jede Auswahl ersetzt die zuvor geladene Warteschlange:

- Eine einzelne Lyrics-Datei ersetzt die zuvor ausgewählte Datei oder den zuvor gewählten Ordner.
- Ein neu ausgewählter Ordner ersetzt die zuvor geladene Warteschlange.

Es ist keine Funktion zum Anhängen oder Kombinieren mehrerer Ordner erkennbar.

## 3.3 Apple-Music-Playlist hinzufügen

1. Öffnen Sie eine Playlist in Apple Music.
2. Kopieren Sie deren URL.
3. Tragen Sie die URL in das Feld **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“** ein.
4. Starten Sie den Visualizer über **„▶ Alles starten“**.

Die Playlist wird zusätzlich in einem neuen Browser-Tab geöffnet. Sie ist für die lokale Video- und Lyrics-Wiedergabe nicht erforderlich.

### Unterstützte Link-Domains

Der Code akzeptiert nur URLs mit genau diesen Hostnamen:

- `music.apple.com`
- `itunes.apple.com`

Bei einem anderen Hostnamen erscheint die Meldung:

> **Bitte einen gültigen Apple-Music-Link eingeben.**

Nicht unterstützt werden beispielsweise Links zu beliebigen Weiterleitungsdiensten, obwohl diese möglicherweise letztlich zu Apple Music führen. Im Quellcode wird nur der unmittelbar eingegebene Hostname geprüft.

## 3.4 Starten

Klicken Sie auf **„▶ Alles starten“**.

Beim Start versucht die Website:

1. den macOS-Kurzbefehl **„Start“** aufzurufen,
2. einen angegebenen Apple-Music-Link in einem neuen Tab zu öffnen,
3. in den Vollbildmodus zu wechseln,
4. das Hintergrundvideo abzuspielen,
5. das Bedienfeld auszblenden,
6. die untere Bedienleiste einzublenden,
7. die Lyrics-Timeline und die Kreis-Animation zu starten.

Der Status wechselt zu:

> **Visualizer läuft**

### Start während einer bereits laufenden Präsentation

Wenn der Visualizer bereits läuft, startet **„▶ Alles starten“** die Animation nicht neu. Der erneute Klick kann den macOS-Kurzbefehl und die Playlist erneut aufrufen sowie erneut den Vollbildmodus anfordern.

Für einen vollständigen Neustart ist im Quellcode keine eigene Schaltfläche vorhanden. Eine Neuinitialisierung würde das Neuladen der Seite erfordern.

## 3.5 Vollbild

Sie können den Vollbildmodus über eine der beiden Schaltflächen aktivieren:

- **„⛶ Vollbild“** im Einstellungsbereich,
- **„⛶ Vollbild“** in der unteren Bedienleiste.

Der Vollbild bezieht sich auf das gesamte HTML-Dokument und damit auf die Website mit Video, Lyrics, Cover und Bedienelementen.

Beim Verlassen des Vollbildmodus wechselt die Beschriftung wieder zu:

> **⛶ Vollbild**

Wenn der Browser den Vollbildmodus nicht erlaubt, wird im Status angezeigt:

> **Vollbild nicht verfügbar – bitte über das Browsermenü aktivieren.**

## 3.6 Pausieren und fortsetzen

Klicken Sie in der unteren Bedienleiste auf **„Ⅱ Pause“**.

Folgende Vorgänge werden ausgeführt:

- Das Video wird pausiert.
- Die Lyrics-Zeitberechnung wird angehalten.
- Die Kreis-Animation wird gestoppt.
- Der Status wechselt zu **„Visualizer pausiert“**.

Mit **„▶ Start“** wird die Präsentation fortgesetzt:

- das Video wird wieder abgespielt,
- die Lyrics-Zeitberechnung läuft weiter,
- die Kreis-Animation wird fortgesetzt,
- der Status wechselt zurück zu **„Visualizer läuft“**.

Der Name **„▶ Start“** bezeichnet in der unteren Bedienleiste also tatsächlich das Fortsetzen nach einer Pause.

## 3.7 Zwischen Lyrics-Dateien wechseln

### Nächste Lyrics-Datei

Klicken Sie auf **„Lyrics weiter ⏭“**.

- Wenn mindestens eine weitere Datei vorhanden ist, wird die nächste Datei aktiviert.
- Die Lyrics-Zeitberechnung dieser Datei beginnt wieder bei null.
- Der Kopf- und Warteschlangenbereich wird aktualisiert.

Ist die letzte Datei bereits aktiv, passiert beim Klick nichts.

### Vorherige Lyrics-Datei

Klicken Sie auf **„⏮ Lyrics zurück“**.

- Wenn nicht bereits die erste Datei aktiv ist, wird die vorherige Datei aktiviert.
- Die Lyrics-Zeitberechnung beginnt für diese Datei wieder bei null.

Ist die erste Datei bereits aktiv, passiert beim K
