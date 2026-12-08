<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# coolvisualize – Support-Dokumentation

**Website:** coolvisualize  
**Vermuteter Zweck:** Browserbasierte Music-Visualizer-Ansicht für Videos, zeitgestempelte Lyrics, ein optionales Coverbild und einen farbigen Kreis mit simulierten Pulsanimationen.  
**Quellcode-Pfad:** `coolvisualize`  
**Datum der Erstellung:** 14.02.2025

> **Hinweis zu den Quellcode-Auszügen:** Die Angaben basieren auf den bereitgestellten Dateien `coolvisualize/index.html` und `coolvisualize/shortcut.txt`. Weitere Dateien oder Serverkomponenten sind im Quellcode nicht eindeutig erkennbar.

---

## 1. Überblick

Bei **coolvisualize** handelt es sich um eine einzelne, in HTML, CSS und JavaScript umgesetzte Website. Im Mittelpunkt steht eine Vollbildansicht mit:

- einem lokal ausgewählten Hintergrundvideo,
- zeitgestempelten Lyrics aus `.lrc`- oder `.lcr`-Dateien,
- einem optionalen Coverbild,
- einer frei wählbaren, festen Animationsfarbe,
- einer simuliert pulsierenden Kreisanimation,
- einer optionalen Playlist-Verknüpfung zu Apple Music,
- sowie einer macOS-Kurzbefehl-Integration.

Die Website ist primär für **macOS** vorgesehen, weil sie beim Start den macOS-Kurzbefehl **„Start“** aufruft.

### Bestätigter Zweck

Die bestätigte Hauptaufgabe besteht darin, ein Hintergrundvideo, passende Lyrics und grafische Effekte in einer bildschirmfüllenden Ansicht zu kombinieren.

### Im Quellcode nicht eindeutig erkennbar

- Ob ein eigener Webserver, ein Hostingdienst oder zusätzliche Backend-Funktionen vorhanden sind.
- Welche genaue Funktion der externe macOS-Kurzbefehl **„Start“** ausführt.
- Ob das Hintergrundvideo automatisch in der Apple-Music-Wiedergabe synchronisiert wird.
- Ob das Video einen Ton enthält oder ausschließlich als Hintergrund dient.
- Ob Lyrics automatisch aus Apple Music geladen werden können.
- Ob es eine Speicherung von Einstellungen, Favoriten oder zuletzt verwendeten Dateien gibt.
- Ob das Coverbild automatisch aus dem Track bezogen wird. Es muss laut Quellcode manuell ausgewählt werden.

---

## 2. Voraussetzungen

### Für die grundlegende Browsernutzung

Für die Nutzung der Website werden ein moderner Browser, JavaScript-Unterstützung und mindestens ein Browser mit Unterstützung für die Fullscreen-API benötigt.

Die Quellcode-Auszüge enthalten keine vollständige Browserkompatibilitätsliste.

### Für den Start über den macOS-Kurzbefehl

Für den vollständigen Startablauf wird zusätzlich ein Betriebssystem mit Unterstützung für die im Quellcode verwendete `shortcuts://`-URL beziehungsweise die Apple-Kurzbefehle-App benötigt. Zudem muss der im Quellcode referenzierte Kurzbefehl **„Start“** im System vorhanden und ausführbar sein.

Die Datei `coolvisualize/shortcut.txt` enthält einen Verweis auf einen iCloud-Kurzbefehl. Der genaue Inhalt und die genaue Funktionsweise des Kurzbefehls sind im bereitgestellten Quellcode nicht eindeutig erkennbar.

macOS kann beim ersten Öffnen eines Kurzbefehls eine Sicherheitsbestätigung anzeigen.

### Für die vollständige Wiedergabe

Die vollständige Wiedergabe setzt außerdem ein vom Browser unterstütztes Videoformat sowie ein lokales Hintergrundvideo und mindestens eine lokale `.lrc`- oder `.lcr`-Datei voraus. Für eine sichtbare Coverdarstellung wird zusätzlich ein lokales Coverbild benötigt, während für die Playlist-Integration ein gültiger Link zu `music.apple.com` oder `itunes.apple.com` erforderlich ist.

Die Dateiauswahl erfolgt über den Browser. Das Betriebssystem kann deshalb Zugriffs- oder Bestätigungsdialoge anzeigen.

---

## 3. Sichtbare Bereiche der Website

## 3.1 Hintergrund

Die Website verwendet einen dunklen Seitenhintergrund. Nach dem Auswählen eines Hintergrundvideos wird das Video als bildschirmfüllender Hintergrund verwendet.

Das Video läuft in einer Schleife und wird ausschließlich lokal aus dem Browser geladen.

Eine dunkle, halbtransparente Schicht liegt über dem Hintergrund, damit Lyrics und Bedienelemente lesbar bleiben.

---

## 3.2 Coverbild oben links

Oben links befindet sich ein quadratisches Coverbild mit abgerundeten Ecken.

Das Coverbild ist optional und kann über die entsprechende Auswahl im Einstellungsbereich geladen werden. Es wird aus dem Browser lokal erzeugt und nicht im Quellcode an einen Server übertragen.

Ohne ausgewähltes Coverbild bleibt der vorgesehene Platz im dunklen Hintergrund sichtbar.

---

## 3.3 Track-Anzeige

Neben dem Coverbild zeigt die Website den aktuell ausgewählten Dateinamen und eine Statuszeile an.

Die Statuszeile wechselt je nach Vorgang unter anderem zwischen den Zuständen **„Bereit zum Starten“**, **„Visualizer läuft“** und **„Visualizer pausiert“**. Weitere Anzeigen umfassen **„N Lyrics-Datei(en) geladen“**, **„Keine Lyrics geladen“** sowie **„Video konnte nicht automatisch starten.“** und **„Vollbild nicht verfügbar – bitte über das Browsermenü aktivieren.“**

---

## 3.4 Animationskreis oben rechts

Oben rechts ist ein leuchtender Kreis sichtbar.

Der Kreis besitzt eine feste, über das Farbfeld auswählbare Farbe und pulsiert während der laufenden Visualisierung. Die Pulsanimation ist ausdrücklich **simuliert** und basiert laut Quellcode nicht auf einer echten Audioanalyse. Die Animation läuft ungefähr alle 1,35 Sekunden.

Beim Wechsel der Farbe ändert sich die Darstellung sofort.

---

## 3.5 Lyrics in der Bildschirmmitte

In der Mitte der Seite werden die aktuell zeitlich passenden Lyrics groß angezeigt.

Vor dem ersten Zeitstempel bleibt der Textbereich leer. Nach Ablauf einer Playlistdatei wird der nächste Text angezeigt, und bei einer Datei ohne erkennbare zeitgestempelte Zeilen erscheint **„Keine zeitgestempelten Lyrics gefunden.“**

Mehrere zeitgestempelte Zeilen in derselben `.lrc`-Datei werden unterstützt.

---

## 3.6 Einstellungsbereich

Beim ersten Aufruf ist ein zentrales Einstellungsfenster mit der Überschrift **„🎵 Music Visualizer“** und dem Untertitel **„Deine Musik. Dein Video. Dein Style.“** sichtbar.

Es enthält folgende Bedienelemente:

1. **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“**
2. Dateiauswahl **„Hintergrundvideo auswählen“**
3. Dateiauswahl **„Einzelne Lyrics-Datei (.lrc oder .lcr)“**
4. Dateiauswahl **„Lyrics-Ordner mit Unterordnern auswählen“**
5. Dateiauswahl **„Coverbild (optional)“**
6. Farbfeld **„Feste Animationsfarbe“**
7. Schaltfläche **„▶ Alles starten“**
8. Schaltfläche **„⛶ Vollbild“**

Der Einstellungsbereich kann während der Wiedergabe über die Schaltfläche **„⚙“** in der unteren Werkzeugleiste wieder geöffnet werden.

---

## 3.7 Untere Werkzeugleiste

Nach dem Start wird am unteren Bildschirmrand eine Werkzeugleiste eingeblendet.

Sie enthält die Schaltflächen **„▶ Start“** zur Fortsetzung einer pausierten Wiedergabe sowie **„Ⅱ Pause“** zum Pausieren. Zusätzlich existieren die Optionen **„⏮ Lyrics zurück“** und **„Lyrics weiter ⏭“** für die Navigation zwischen Lyrics-Dateien, die Einstellungsschaltfläche **„⚙“** sowie **„⛶ Vollbild“**.

Sobald der Vollbildmodus aktiv ist, ändert sich die Beschriftung der entsprechenden Schaltfläche zu **„⛶ Vollbild aktiv“**.

---

## 3.8 Wiedergabefortschritt

Am untersten Bildschirmrand befindet sich eine dünne grüne Fortschrittslinie.

Sie entspricht der Abspielposition des Hintergrundvideos im Verhältnis zur Videolänge. Wenn keine Videodauer ermittelt werden kann, bleibt die Linie ohne sichtbare Bewegung.

---

## 3.9 Queue-Anzeige

Oberhalb der Werkzeugleiste wird die Reihenfolge der geladenen Lyrics-Dateien angezeigt.

Ein Beispiel für die Anzeige ist **„Lyrics 2 / 5 · 2/song.lrc“**.

Die Anzeige erscheint nur, wenn mindestens eine Lyrics-Datei geladen wurde.

---

# 4. Bedienung Schritt für Schritt

## 4.1 Vorbereitung

Bereiten Sie vor dem Start ein lokales Hintergrundvideo sowie optional ein lokales Coverbild und eine oder mehrere `.lrc`- oder `.lcr`-Lyrics-Dateien bereit.

Ein Apple-Music-Link ist optional.

---

## 4.2 Lyrics auswählen

### Option A: Einzelne Lyrics-Datei

Im Einstellungsbereich wählen Sie das Feld **„Einzelne Lyrics-Datei (.lrc oder .lcr)“** aus und wählen Sie eine Datei vom Gerät.

Die Datei wird lokal gelesen und in eine Warteschlange aufgenommen. Die Statusanzeige meldet anschließend die Anzahl der geladenen Lyrics-Dateien.

### Option B: Ordner auswählen

Wählen Sie stattdessen das Feld **„Lyrics-Ordner mit Unterordnern auswählen“** aus.

Der Browser öffnet eine Ordnerauswahl. Die Website übernimmt daraus alle Dateien, deren Name mit `.lrc` oder `.lcr` endet.

Die im Quellcode angegebene Ordnerstruktur lautet:

```text
1/song.lrc
2/song.lrc
10/song.lrc
```

Die Dateien werden natürlich numerisch sortiert. Dadurch erscheint beispielsweise `2` vor `10`.

### Sortierung und Duplikate

Die Sortierung erfolgt auf Basis des relativen Pfads. Groß- und Kleinschreibung werden beim Vergleich nicht unterschieden. Zudem werden doppelte relative Pfade nur einmal übernommen und die Verzeichnisnamen werden bei der Reihenfolge mitberücksichtigt.

Das im Quellcode angegebene Beispiel **„1/song.lrc, 2/song.lrc, 10/song.lrc“** zeigt, dass bei gleichen Dateinamen in unterschiedlichen Ordnern die Ordner für die Reihenfolge relevant sind.

### Hinweis zum Ersetzen der Warteschlange

Die Website besitzt nur eine aktive Lyrics-Warteschlange. Wird danach eine andere Einzeldatei oder ein anderer Ordner ausgewählt, wird die zuvor geladene Liste durch die neue Auswahl ersetzt.

Dies ist im Quellcode so umgesetzt. Eine gleichzeitige Combining-Funktion von Einzeldatei und Ordner ist nicht erkennbar.

---

## 4.3 Hintergrundvideo auswählen

Wählen Sie im Einstellungsbereich das Feld **„Hintergrundvideo auswählen“** aus und wählen Sie eine Videodatei vom Gerät.

Das Video wird lokal in das Browser-Element geladen und steht ab dem Start als Hintergrund zur Verfügung.

Wenn mehrere Male ein anderes Video ausgewählt wird, ersetzt das neue Video das bisherige.

---

## 4.4 Coverbild auswählen

Wählen Sie optional das Feld **„Coverbild (optional)“** aus und wählen Sie ein Bild vom Gerät.

Das Bild ersetzt anschließend die Anzeige oben links.

Der Quellcode enthält keine automatische Bilderkennung, Thumbnail-Erzeugung oder Zuordnung zwischen Coverbild und Lyrics-Datei.

---

## 4.5 Apple-Music-Playlist-Link eingeben

Optional kann ein Link in das Feld **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“** eingetragen werden.

Zulässig sind Links mit einem Hostnamen von `music.apple.com` oder `itunes.apple.com`. Links anderer Domains werden abgelehnt.

Beim Start öffnet die Website den Link in einem neuen Browser-Tab beziehungsweise Fenster.

Der Quellcode unterscheidet dabei nicht zwischen Album-, Playlist- oder Song-Links. Ob alle Apple-Music-Seiten technisch sinnvoll geöffnet werden, hängt von der jeweiligen Seite und den Browserberechtigungen ab.

---

## 4.6 Animationsfarbe auswählen

Das Farbfeld **„Feste Animationsfarbe“** verändert die Farbe des Kreises, des Leuchtens und der Fortschrittslinie.

Die Farbe wird nicht automatisch im Takt der Musik gewechselt. Sie bleibt so lange eingestellt, bis sie manuell geändert wird.

---

## 4.7 Visualizer starten

Klicken Sie auf **„▶ Alles starten“**.

Beim Start passiert Folgendes:

1. Der macOS-Kurzbefehl **„Start“** wird aufgerufen.
2. Ein optional eingegebener Apple-Music-Link wird in einem neuen Tab geöffnet.
3. Der Vollbildmodus wird angefordert.
4. Das Hintergrundvideo wird, falls vorhanden, von Beginn an abgespielt.
5. Das Ein
