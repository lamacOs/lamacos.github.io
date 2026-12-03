<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# coolvisualize – Support-Dokumentation

- **Website:** coolvisualize
- **Vermuteter Zweck:** Vollbild-Musicvisualizer für Lyrics, Hintergrundvideo, Coverbild und eine farbige, pulsierende Kreisanimation. Optional kann eine Apple-Music-Seite in einem neuen Browser-Tab geöffnet werden.
- **Quellcode-Pfad:** `coolvisualize`
- **Datum der Erstellung:** 14. März 2025

> **Hinweis zur Einordnung:** Die vorliegenden Quellcode-Auszüge bestehen aus `coolvisualize/index.html` und `coolvisualize/shortcut.txt`. Die Aussagen beziehen sich ausschließlich auf diese Dateien. Nicht eindeutig belegte Funktionen sind entsprechend gekennzeichnet.

---

## 1. Überblick

Bei **coolvisualize** handelt es sich um eine einzelne, im Browser ausgeführte Visualizer-Seite. Im Mittelpunkt der Anzeige stehen:

- der aktuell abgespielte Liedtext,
- ein optionaler Hintergrund,
- ein optionales Coverbild,
- eine pulsierende Kreisanimation,
- eine Fortschrittsanzeige für das Video,
- sowie eine untere Steuerleiste mit Wiedergabe-, Lyrics- und Vollbildfunktionen.

Die Seite ist ausdrücklich auf **macOS** ausgelegt: Über die Schaltfläche **„▶ Alles starten“** wird der macOS-Kurzbefehl **„Start“** aufgerufen. In der Quellcode-Datei `shortcut.txt` ist außerdem eine iCloud-Shortcuts-Adresse hinterlegt. Der eigentliche Inhalt dieses macOS-Kurzbefehls ist im bereitgestellten Quellcode jedoch **nicht eindeutig erkennbar**.

### Hauptbereiche der Seite

1. **Hintergrundvideo** – über den gesamten Bildschirm.
2. **Coverbild** – oben links.
3. **Track-Anzeige und Status** – neben dem Coverbild.
4. **Pulsierender Kreis** – oben rechts.
5. **Lyrics-Anzeige** – groß in der Bildschirmmitte.
6. **Einstellungsbereich** – beim ersten Öffnen als zentrale Karte.
7. **Steuerleiste** – während der Wiedergabe am unteren Bildschirmrand.
8. **Queue-Anzeige** – unmittelbar oberhalb der Steuerleiste.
9. **Video-Fortschrittsanzeige** – dünner grüner Balken am unteren Bildschirmrand.

---

## 2. Voraussetzungen

### Für die grundlegende Browserfunktion

Für die Auswahl und lokale Verarbeitung von Dateien benötigt die Seite einen aktuellen Browser mit Unterstützung für:

- HTML5-Video,
- lokale Dateiauswahl,
- das Web-Dateisystem beziehungsweise die Browsereigenschaft `webkitdirectory`,
- JavaScript,
- gegebenenfalls die Fullscreen-API.

Für das Auswählen ganzer Ordner wird in der Oberfläche die Browsereigenschaft `webkitdirectory` verwendet. Diese wird insbesondere von aktuellen Chromium-basierten Browsern unterstützt. Ob alle Browser die Ordnerauswahl gleich gut unterstützen, ist im Quellcode nicht eindeutig erkennbar.

### Für die vollständige Funktion auf macOS

Die vollständige Funktion ist auf macOS mit installiertem macOS-Kurzbefehl **„Start“** ausgelegt. Dafür gilt:

- Der Browser muss das Schema `shortcuts://run-shortcut` unterstützen.
- Auf dem Gerät muss der passende macOS-Kurzbefehl verfügbar sein.
- Beim ersten Aufruf kann macOS eine Sicherheitsbestätigung anzeigen.
- Der genaue Inhalt und die genaue Funktion des Kurzbefehls sind aus den vorliegenden Auszügen nicht eindeutig erkennbar.

### Für Apple Music

Für die optionale Playlist-Funktion wird eine URL zu einer Apple-Music- oder iTunes-Seite benötigt. Zulässig sind:

- `music.apple.com`
- `itunes.apple.com`

---

## 3. Erste Einrichtung

### Schritt 1: Die Seite öffnen

Öffnen Sie `coolvisualize/index.html` in einem aktuellen Browser.

Beim ersten Öffnen erscheint mittig die Karte **„🎵 Music Visualizer“** mit dem Untertitel:

> „Deine Musik. Dein Video. Dein Style.“

### Schritt 2: Apple-Music-Link optional eingeben

Im Feld **„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“** kann eine Apple-Music- oder iTunes-Adresse eingefügt werden.

Beispielstruktur:

```text
https://music.apple.com/...
```

Die Eingabe ist optional. Die eingegebene Adresse wird beim Start in einem neuen Browser-Tab geöffnet. Sie wird nicht zur Synchronisierung der Lyrics oder zur Erkennung des aktuellen Titels verwendet.

### Schritt 3: Hintergrundvideo auswählen

1. Klicken Sie auf die Dateiauswahl unter **„Hintergrundvideo auswählen“**.
2. Wählen Sie eine lokale Videodatei aus.
3. Das Video wird als Hintergrund der Seite vorbereitet.

Das Video startet zusammen mit der Visualizer-Wiedergabe. Es beginnt dabei erneut am Anfang.

> Das im Quellcode verwendete `accept`-Attribut schränkt die Auswahl nicht sichtbar auf bestimmte Videoformate ein. Es liegt daher im Ermessen des Browsers, welche Dateitypen im Auswahldialog angeboten werden.

### Schritt 4: Lyrics auswählen

Es stehen zwei Möglichkeiten zur Verfügung:

#### Einzelne Lyrics-Datei

1. Klicken Sie auf die Dateiauswahl unter **„Einzelne Lyrics-Datei (.lrc oder .lcr)“**.
2. Wählen Sie eine `.lrc`- oder `.lcr`-Datei aus.

Die Groß-/Kleinschreibung der Dateiendung wird nicht unterschieden.

#### Lyrics-Ordner

1. Klicken Sie auf die Dateiauswahl unter **„Lyrics-Ordner mit Unterordnern auswählen“**.
2. Wählen Sie einen Ordner aus.
3. Die Website durchsucht die Auswahl nach `.lrc`- und `.lcr`-Dateien.

Die Anzeige unter dem Eingabefeld nennt beispielsweise folgende Ordnerstruktur:

```text
1/song.lrc
2/song.lrc
10/song.lrc
```

Die Reihenfolge wird numerisch sortiert. Dadurch wird beispielsweise `2` vor `10` angezeigt.

### Schritt 5: Optional ein Coverbild auswählen

1. Klicken Sie auf die Dateiauswahl unter **„Coverbild (optional)“**.
2. Wählen Sie ein lokales Bild aus.

Das Bild erscheint anschließend in der quadratischen Coverfläche oben links.

### Schritt 6: Animationsfarbe auswählen

Das Farbfeld **„Feste Animationsfarbe“** ist standardmäßig auf ein leuchtendes Grün eingestellt.

Während Sie die Farbe ändern, werden以下 Elemente unmittelbar angepasst:

- die pulsierende Kreisanimation,
- der untere Fortschrittsbalken,
- die Hervorhebung der Haupt-Schaltflächen.

Die Farbe bleibt fest. Es gibt keine automatische Farbrotation.

### Schritt 7: Visualizer starten

Klicken Sie auf **„▶ Alles starten“**.

Beim Start versucht die Website:

1. den macOS-Kurzbefehl **„Start“** zu öffnen,
2. einen angegebenen Apple-Music-Link in einem neuen Tab zu öffnen,
3. die Seite in den Vollbildmodus zu versetzen,
4. das Hintergrundvideo von vorn abzuspielen,
5. die Lyrics-Zeitsteuerung zu starten,
6. die pulsierende Kreisanimation zu aktivieren.

Danach wird die Einstellungskarte ausgeblendet und die untere Steuerleiste eingeblendet.

---

## 4. Bedienung während der Wiedergabe

### Untere Steuerleiste

Nach dem Start erscheinen am unteren Bildschirmrand die folgenden Schaltflächen:

| Sichtbare Beschriftung | Funktion |
|---|---|
| **„▶ Start“** | Setzt eine pausierte Wiedergabe fort. |
| **„Ⅱ Pause“** | Pausiert Video, Lyrics-Timer und Kreisanimation. |
| **„⏮ Lyrics zurück“** | Wechselt zur vorherigen Lyrics-Datei in der Queue. |
| **„Lyrics weiter ⏭“** | Wechselt zur nächsten Lyrics-Datei in der Queue. |
| **„⚙“** | Blendet die Einstellungskarte wieder ein. |
| **„⛶ Vollbild“** | Aktiviert den Vollbildmodus. Im aktiven Vollbildmodus steht dort **„⛶ Vollbild aktiv“**. |

### Queue-Anzeige

Oberhalb der Steuerleiste zeigt die Website beispielsweise:

```text
Lyrics 2 / 5 · 2/song.lrc
```

Die Anzeige enthält:

- die aktuelle Position in der Lyrics-Liste,
- die Gesamtzahl der geladenen Lyrics-Dateien,
- den relativen Pfad der aktuellen Datei.

Die Queue wird sichtbar, sobald mindestens eine Lyrics-Datei geladen wurde.

### Wechseln zwischen Lyrics-Dateien

Mit **„Lyrics weiter ⏭“** und **„⏮ Lyrics zurück“** können die Dateien durchlaufen werden.

Beim Wechsel:

- beginnt die Zeitberechnung der neuen Lyrics-Datei wieder bei null,
- wird der Fortschrittsbalken des Hintergrundvideos nicht zurückgesetzt,
- wird das Hintergrundvideo nicht neu gestartet,
- beginnt die angezeigte Lyrics-Datei wieder vor ihrem ersten Zeitstempel.

An der letzten Datei bewirkt **„Lyrics weiter ⏭“** nichts. An der ersten Datei bewirkt **„⏮ Lyrics zurück“** nichts.

### Einstellungen während der Wiedergabe öffnen

Klicken Sie auf **„⚙“** in der unteren Steuerleiste. Die zentrale Einstellungskarte wird daraufhin wieder angezeigt.

Die Einstellungen können weiterhin bearbeitet werden. **„▶ Alles starten“** setzt bei bereits laufender Visualizer-Wiedergabe jedoch keine neue Wiedergabe auf: Video, Lyrics-Timer und Animation bleiben im bereits laufenden Zustand.

---

## 5. Unterstütztes LRC-Format

Die Website interpretiert LRC-Zeitstempel selbst. Unterstützt werden Zeitangaben im Format:

```text
[mm:ss]
[mm:ss.x]
[mm:ss.xxx]
```

Beispiele:

```text
[00:12] Erster Liedtext
[00:15.5] Zweiter Liedtext
[00:18.250] Dritter Liedtext
```

### Regeln

- Die Minutenangabe kann ein- oder zweistellig sein.
- Die Sekundenangabe muss aus zwei Ziffern bestehen.
- Eine Dezimalstelle oder drei Dezimalstellen sind optional.
- Mehrere Zeitstempel in derselben Zeile werden unterstützt.
- Eine Zeile ohne Text wird ignoriert.
- Eine Datei ohne erkennbare zeitgestempelte Zeilen wird geladen, zeigt aber:

> „Keine zeitgestempelten Lyrics gefunden.“

### Beispiel

```lrc
[00:00.00] Erste Zeile
[00:04.50] Zweite Zeile
[00:08.00] Dritte Zeile
```

Die Website liest die Datei lokal ein und stellt den Text ab dem jeweiligen Zeitstempel in der Mitte des Bildschirms dar.

> Der LRC-Parser ist auf die oben genannten Zeitstempelformen beschränkt. Erweiterte LRC-Funktionen wie Mehrfachstimmigkeit, Metadaten-Tags oder zusätzliche Einbettungsformate sind im Quellcode nicht eindeutig erkennbar.

---

## 6. Sichtbare Ausgaben und Anzeigeverhalten

### Lyrics

Die Lyrics erscheinen groß und zentriert. Die Schriftgröße passt sich der Bildschirmbreite an.

- Vor dem ersten Zeitstempel bleibt der Bereich leer.
- Bei jedem neuen Zeitstempel wird der Text ersetzt.
- Es wird jeweils nur eine aktive Textzeile angezeigt.
- Mehrzeiliger Text innerhalb einer LRC-Zeile wird erhalten, weil Zeilenumbrüche in der Anzeige berücksichtigt werden.

### Hintergrundvideo

Das Video wird als bildschirmfüllender Hintergrund dargestellt.

- Es startet in Schleife.
- Es wird auf Mobilgeräten inline und ohne automatische Vollbildwiedergabe eingebettet.
- Beim Start wird es auf `00:00` gesetzt.
- Der untere Fortschrittsbalken entspricht dem Verhältnis aus Videoabspielzeit und Videolänge.

### Coverbild

Das ausgewählte Coverbild wird links oben angezeigt. Ohne Auswahl bleibt die Fläche als dunkler, abgerundeter Platzhalter sichtbar.

### Track- und Statusanzeige

Im Kopfbereich werden angezeigt:

- der
