<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: coolvisualize -->
<!-- source-files: ["coolvisualize/index.html", "coolvisualize/shortcut.txt"] -->

# coolvisualize – Support-Dokumentation

- **Website-Name:** coolvisualize
- **Vermuteter Zweck:** Browserbasierter Musik-Visualizer für macOS, der ein Hintergrundvideo, zeitgestempelte Lyrics, ein optionales Coverbild und eine animierte Kreis-Anzeige kombiniert.
- **Quellcode-Pfad:** `coolvisualize`
- **Datum der Erstellung:** 14.03.2025
- **Hauptdatei:** `coolvisualize/index.html`
- **Zusatzdatei:** `coolvisualize/shortcut.txt`

> **Bestätigungsgrundlage:** Diese Dokumentation basiert auf den bereitgestellten Quellcode-Auszügen. Der Quellcode kann unvollständig sein. Funktionen, die sich daraus nicht eindeutig ergeben, sind entsprechend gekennzeichnet.

---

## 1. Überblick

Bei **coolvisualize** handelt es sich um eine einzelne, lokal im Browser laufende Visualizer-Seite. Der Besucher kann:

- ein Hintergrundvideo auswählen,
- eine einzelne Lyrics-Datei laden,
- einen Ordner mit mehreren Lyrics-Dateien auswählen,
- ein optionales Coverbild festlegen,
- die Farbe der Kreis-Animation ändern,
- einen optionalen Apple-Music-Playlist-Link öffnen,
- den Visualizer starten, pausieren und fortsetzen,
- zwischen geladenen Lyrics-Dateien wechseln,
- den Vollbildmodus aktivieren,
- einen macOS-Kurzbefehl mit dem Namen **„Start“** aufrufen.

Die wichtigste Einschränkung: Der Visualizer ist offenbar für **macOS im Browser** konzipiert. Beim Start wird versucht, der macOS-Kurzbefehl **„Start“** über die_scheme `shortcuts://` aufzurufen.

---

## 2. Voraussetzungen

### 2.1 Unterstütztes Betriebssystem

Die Anwendung versucht beim Klick auf **„▶ Alles starten“** einen macOS-Kurzbefehl aufzurufen:

```text
shortcuts://run-shortcut?name=Start
```

Daher ist für den vollständigen vorgesehenen Ablauf ein Mac mit installierter Kurzbefehle-App erforderlich.

**Im Quellcode nicht eindeutig erkennbar:**

- ob die Website unter Windows oder Linux abgesehen vom nicht ausführenden Kurzbefehl verwendet werden kann,
- ob andere Browser den Aufruf zuverlässig an macOS übergeben,
- welche genaue macOS- und Browser-Version benötigt wird.

### 2.2 Apple-Music-Playlist-Link

Der optionale Playlist-Link muss eine URL mit einem der folgenden Hostnamen verwenden:

- `music.apple.com`
- `itunes.apple.com`

Andere Hostnamen werden abgelehnt.

### 2.3 Unterstützte Lyrics-Formate

Als Lyrics-Dateien werden nur Dateien mit folgenden Endungen erkannt:

- `.lrc`
- `.lcr`

Die Endungen dürfen auch in Großschreibung angegeben werden. Die Dateinamen werden vor der Prüfung getrimmt, sodass versehentliche Leerzeichen am Ende toleriert werden.

### 2.4 Unterstützte Video- und Bildformate

Der Quellcode enthält keine technische Einschränkung auf bestimmte Video- oder Bildformate. Es wird lediglich der vom Browser unterstützte Medientyp verwendet.

**Im Quellcode nicht eindeutig erkennbar:**

- welche Videoformate alle Browser unterstützen,
- ob MP4, WebM oder MOV in allen vorgesehenen Browsern gleich zuverlässig funktionieren,
- ob Coverbilder in einem bestimmten Format erwartet werden.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Hauptanzeige

Die Hauptanzeige ist dunkel gehalten und besteht aus mehreren fest positionierten Elementen:

- **Coverbild oben links:**  
  Zeigt das ausgewählte Coverbild. Ohne Auswahl bleibt der vorgesehene leere oder neutrale Bereich sichtbar.

- **Titel und Statusanzeige oben links:**  
  Der zunächst sichtbare Titel lautet **„lamacOs Visualizer“**.  
  Direkt darunter befindet sich die Statusanzeige, die je nach Vorgang verschiedene Meldungen anzeigt, beispielsweise:
  - „Bereit zum Starten“
  - „… Lyrics-Datei(en) geladen“
  - „Visualizer läuft“
  - „Visualizer pausiert“

- **Kreis oben rechts:**  
  Ein farbiger Kreis bildet die visuelle Pulsanimation. Seine Farbe kann über die Einstellung **„Feste Animationsfarbe“** geändert werden.

- **Lyrics in der Bildmitte:**  
  Hier wird der aktuell zeitgestempelte Liedtext angezeigt. Beim Start oder vor dem ersten Zeitstempel bleibt der Bereich leer.

- **Hintergrundvideo:**  
  Das ausgewählte Video wird als Vollbild-Hintergrund verwendet und in einer Schleife wiedergegeben.

- **Fortschrittsanzeige am unteren Rand:**  
  Ein schmaler, farbiger Balken zeigt den Fortschritt des Hintergrundvideos an. Die Anzeige beruht auf der Videolaufzeit, nicht auf der Lyrics-Zeit.

### 3.2 Einstellungsbereich

Das mittig angeordnete Panel trägt die Überschrift:

**„🎵 Music Visualizer“**

Darunter stehen der Untertitel **„Deine Musik. Dein Video. Dein Style.“** sowie die Eingabefelder und Schaltflächen.

### 3.3 Werkzeugleiste

Nach dem Start wird am unteren Bildschirmrand eine Werkzeugleiste mit folgenden sichtbaren Schaltflächen eingeblendet:

- **„▶ Start“**
- **„Ⅱ Pause“**
- **„⏮ Lyrics zurück“**
- **„Lyrics weiter ⏭“**
- **„⚙“**
- **„⛶ Vollbild“**

Die Werkzeugleiste ist zunächst ausgeblendet.

---

## 4. Eingaben und ihre Ausgabe

### 4.1 Apple-Music-Playlist-Link

#### Feld

**„Apple-Music-Playlist-Link (optional, öffnet zusätzlich die Playlist)“**

Dieses Feld ist als URL-Eingabefeld angelegt. Beispielhafte Platzhalterangabe:

```text
https://music.apple.com/...
```

#### Funktion

Beim Start wird der Link zusätzlich in einem neuen Browser-Tab geöffnet. Voraussetzung ist, dass der Hostname exakt `music.apple.com` oder `itunes.apple.com` lautet.

#### Ausgabe

- Bei einem gültigen Link: Öffnen der Apple-Music-Seite in einem neuen Tab.
- Bei einem ungültigen Link: Meldung **„Bitte einen gültigen Apple-Music-Link eingeben.“**

#### Hinweis

Der Playlist-Link steuert im Quellcode nicht die Lyrics-Zeitsteuerung. Die Zeitsteuerung basiert ausschließlich auf den Zeitangaben innerhalb der geladenen LRC-/LCR-Dateien.

---

### 4.2 Hintergrundvideo

#### Feld

**„Hintergrundvideo auswählen“**

#### Bedienung

1. Auf **„Hintergrundvideo auswählen“** klicken.
2. Im Dateidialog ein Video auswählen.
3. Das Video wird als lokale Vorschau geladen.
4. Mit **„▶ Alles starten“** wird die Wiedergabe gestartet.

#### Ausgabe

- Das Video erscheint als Hintergrund.
- Es wird in einer Schleife wiedergegeben.
- Beim Start wird die Videowiedergabe auf den Anfang gesetzt.
- Die Fortschrittsanzeige am unteren Rand wird mit dem Video fortgeschrieben.

#### Fehlermeldung

Wenn die automatische Videowiedergabe nicht startet, erscheint in der Statusanzeige:

**„Video konnte nicht automatisch starten.“**

---

### 4.3 Einzelne Lyrics-Datei

#### Feld

**„Einzelne Lyrics-Datei (.lrc oder .lcr)“**

#### Bedienung

1. Auf **„Einzelne Lyrics-Datei (.lrc oder .lcr)“** klicken.
2. Eine `.lrc`- oder `.lcr`-Datei auswählen.
3. Die Datei wird automatisch geladen.

#### Ausgabe

- Die Statusanzeige meldet die Anzahl der geladenen Lyrics-Dateien.
- Die Infobox am unteren Rand zeigt die aktuelle Datei und ihre Position in der Liste.
- Der Dateiname wird in der Titelanzeige dargestellt.
- Die zeitgestempelten Textzeilen werden beim Start nacheinander angezeigt.

#### Besonderheiten

- Eine einzelne Datei bildet eine Queue mit einem Element.
- Vor dem ersten Zeitstempel bleibt der Lyrics-Bereich leer.
- Enthält die Datei keine gültigen Zeitstempel, erscheint:

**„Keine zeitgestempelten Lyrics gefunden.“**

---

### 4.4 Lyrics-Ordner

#### Feld

**„Lyrics-Ordner mit Unterordnern auswählen“**

Dieses Feld verwendet die browsereigene Ordnerauswahl und kann mehrere Dateien auswählen.

#### Bedienung

1. Auf **„Lyrics-Ordner mit Unterordnern auswählen“** klicken.
2. Einen Ordner auswählen.
3. Die enthaltenen `.lrc`- und `.lcr`-Dateien werden geladen.

#### Sortierung

Die Dateien werden anhand ihres relativen Pfades natürlich numerisch sortiert. Dadurch entsteht beispielsweise folgende Reihenfolge:

```text
1/song.lrc
2/song.lrc
10/song.lrc
```

statt:

```text
1/song.lrc
10/song.lrc
2/song.lrc
```

#### Ausgabe

- Die Statusanzeige meldet die Anzahl der geladenen Lyrics-Dateien.
- Die Infobox zeigt:
  - die aktuelle Position,
  - die Gesamtzahl,
  - den relativen Pfad der aktuellen Datei.

#### Besonderheiten

- Dateien mit anderen Endungen werden ignoriert.
- Doppelte relative Pfade werden nur einmal übernommen.
- Eine einzelne nicht lesbare Datei verhindert im Quellcode nicht das Laden der übrigen Dateien.
- Beim Einlesen werden relative Pfade normalisiert und für die Sortierung numerisch verglichen.

---

### 4.5 Coverbild

#### Feld

**„Coverbild (optional)“**

#### Bedienung

1. Auf **„Coverbild (optional)“** klicken.
2. Ein Bild auswählen.
3. Das Bild erscheint oben links in der Hauptanzeige.

Das Coverbild ist optional. Ohne Auswahl wird kein spezieller Titel oder Interpret aus dem Cover abgeleitet.

---

### 4.6 Feste Animationsfarbe

#### Feld

**„Feste Animationsfarbe“**

Es handelt sich um ein Farbauswahlfeld. Der Standardwert ist:

```text
#55ff9b
```

#### Funktion

Die gewählte Farbe steuert:

- den Kreis oben rechts,
- dessen Leuchteffekt,
- die Fortschrittsanzeige am unteren Rand,
- die Farbe der primären Startschaltfläche.

#### Wichtiger Hinweis

Die Farbe bleibt fest. Es gibt keine automatische, musikalische Farbwechsel- oder Farbzyklusfunktion.

Die im Quellcode enthaltene Beschreibung der Kreis-Pulse als „simuliert“ ist bestätigt: Die Pulsanimation läuft in einem festen Intervall und basiert nicht auf einer echten Audioanalyse.

---

## 5. Bedienung Schritt für Schritt

## 5.1 Vorbereitung

1. Öffnen Sie die Website in einem aktuellen Browser.
2. Wählen Sie bei Bedarf ein Hintergrundvideo aus.
3. Wählen Sie entweder:
   - eine einzelne `.lrc`-/`.lcr`-Datei oder
   - einen Ordner mit einer oder mehreren solchen Dateien.
4. Wählen Sie optional ein Coverbild.
5. Passen Sie bei Bedarf die Animationsfarbe an.
6. Tragen Sie optional einen gültigen Apple-Music-Playlist-Link ein.

## 5.2 Visualizer starten

1. Klicken Sie auf **„▶ Alles starten“**.
2. Die Website versucht, den macOS-Kurzbefehl **„Start“** aufzurufen.
3. Bei einem gültigen Playlist-Link öffnet sich zusätzlich die Apple-Music-Seite in einem neuen Tab.
4. Die Website versucht, den Vollbildmodus zu aktivieren.
5. Falls ein Video ausgewählt wurde, beginnt dessen Wiedergabe.
6. Das Einstellungsfenster wird ausgeblendet.
7. Die Werkzeugleiste erscheint am unteren Rand.
8. Die Statusanzeige meldet **„Visualizer läuft“**.
9. Die zeit
