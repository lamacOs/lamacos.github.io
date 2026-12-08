<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-WEBcam -->
<!-- source-files: ["Live-WEBcam/index.html"] -->

# Live-WEBcam — Support-Dokumentation

**Website:** Live-WEBcam (Seitentitel laut Quellcode: „lamacOs — Live Kamera")
**Vermuteter Zweck:** Single-Page-Weboberfläche zur Anzeige eines Live-Kamera-Bildsignals (z. B. Überwachungskamera/Webcam) inklusive Verbindungscode-Eingabe, Statusanzeige und integriertem KI-Kundensupport-Chat.
**Quellcode-Pfad:** `Live-WEBcam` (Hauptdatei: `Live-WEBcam/index.html`)
**Erstellt am:** [Erstellungsdatum – bitte beim Veröffentlichen setzen]
**Quellcode-Stand:** Der bereitgestellte Auszug ist gekürzt; die JavaScript-Logik der Hauptseite wurde nicht vollständig analysiert. Aussagen sind daher entsprechend gekennzeichnet.

---

## 1. Überblick

Die Seite besteht aus drei technisch getrennten Bestandteilen:

| Bereich | Zweck | Status im Quellcode |
|---|---|---|
| Navigationsleiste | Logo, Seitentitel, Umschalter Hell/Dunkel | Bestätigt (Markup + CSS) |
| Hauptbereich | Abschnitte (Start, Live-Bild, Code-Eingabe) | Struktur bestätigt, Ablauf **nicht eindeutig erkennbar** |
| lamacHub-Kundensupport | KI-Chat-Fenster als feste Schaltfläche unten rechts | Bestätigt (Markup, CSS, JS) |
| Fußbereich | Textzeile am Seitenende | Vorhanden, Inhalt im Auszug nicht sichtbar |

---

## 2. Voraussetzungen

- Ein aktueller Browser mit JavaScript-Aktivierung (für Chat und Seitenlogik).
- Für das Live-Bild: Zugriff auf eine Kamera-/Streamquelle. **Im Quellcode nicht eindeutig erkennbar**, ob dies per WebRTC, MJPEG, HLS oder einem serverseitigen Relais erfolgt.
- Für den Support-Chat: Internetverbindung zu einem externen KI-Endpunkt. Die Adresse ist im Quellcode hinterlegt; sie wird hier aus Sicherheits- und Konfigurationsgründen nicht wiedergegeben.
- Die Schriftart „Inter“ wird von Google Fonts geladen; ohne Internet fällt die Seite auf eine Standardschrift zurück (Layout bleibt erhalten).

---

## 3. Sichtbare Bereiche im Detail

### 3.1 Navigationsleiste (oben, sticky)

- **Logo**: quadratisches Bild mit abgerundeten Ecken (36 × 36 px). Die Bildquelle ist im Auszug nicht sichtbar.
- **Seitentitel**: fett gesetzter Text neben dem Logo (im dunklen Modus weiß, sonst schwarz).
- **Theme-Umschalter**: Schaltfläche rechts in der Leiste mit einem Symbol-Button. Sie wechselt zwischen hellem und dunklem Farbschema (`data-theme="dark"`). Ob die Wahl dauerhaft gespeichert wird (z. B. LocalStorage), ist **im Quellcode nicht eindeutig erkennbar**.

### 3.2 Hauptbereich

Der Inhalt ist in abschnittsweise (`<section>`) gegliedert, von denen jeweils nur eines zur Zeit sichtbar ist (Klasse `active`); alle übrigen sind ausgeblendet. Beim Wechseln wird eine kurze Einblende-Animation abgespielt.

Bestätigte Bausteine:

1. **Schaltflächenbereich** (`.button-group`)
   - Ein orangefarbener Haupt-Button (`.btn`) mit Hover-Effekt und deaktiviertem Zustand (`.btn:disabled`, halbtransparent, kein Hover-Effekt).
   - Ein sekundärer Button (`.btn-secondary`) mit transparentem Hintergrund und Rahmen.
   - Die konkreten **Beschriftungen** der Buttons sind im gekürzten Auszug **nicht sichtbar** und daher hier nicht wiedergegeben.
2. **Videobereich** (`.video-section`)
   - Karte mit `<video>`-Element, schwarzem Hintergrund, mindestens 200 px Höhe, skaliert auf die volle Kartenbreite (max. 800 px).
   - Welche Quelle (`src`, Stream-URL, Poster) gesetzt wird, ist im Auszug **nicht erkennbar**.
3. **Code-Anzeige** (`.code-display`)
   - Orange umrandetes Feld mit Verlaufshintergrund, zentriertem Text, großer monospace-Überschrift und Buchstabenabstand (Verbindungscode/Stream-Kennung).
4. **Eingabefeld** (`input`)
   - Vollbreites Feld, zentrierter Text, Großbuchstaben-Transformation, erhöhter Zeichenzwischenraum, orangefarbener Fokusrahmen.
   - Es dient sehr wahrscheinlich der Eingabe eines Verbindungs-/Zugangscodes. **Bestätigt** ist die Eingabe-Formatierung; die **Zuordnung** zum Code-Feld ist eine begründete Vermutung.
5. **Statusanzeige** (`.status`)
   - Kasten mit farbigem linken Rand und drei erkennbaren Zuständen:
     - `connecting` – orange
     - `connected` – grün
     - `error` – rot
   - Der genaue Textinhalt der Meldungen ist im Auszug nicht sichtbar.
6. **Steuerungstasten** (`.control-buttons`) – vertikal angeordnete Schaltflächen unterhalb des Videobereichs; konkrete Funktionen/Beschriftungen im Auszug **nicht erkennbar**.

### 3.3 lamacHub-Kundensupport-Chat

- **Öffnen:** runde, grüne Schaltfläche unten rechts (Symbol 💬) mit der Barrierefreiheits-Beschriftung „Kundensupport öffnen“.
- **Fenster:** max. 390 px breit, max. 570 px hoch, Scrollbereich für Nachrichten.
- **Kopfzeile:** „lamacHub Kundenservice“ / „KI-gestützter Support“, darunter eine Schaltfläche „Chat schließen“ (✕).
- **Verlauf:** Begrüßungsnachricht „Hallo! Wie kann ich dir weiterhelfen?“.
- **Eingabe:** Feld „Nachricht schreiben“ mit maximal 1800 Zeichen, Sendeknopf (➤). Leere Eingaben werden nicht versendet (Pflichtfeld).
- **Darstellung:** eigene Nachrichten rechts (grün), Bot-Antworten links (weiß); Überschriften, Listen, Tabellen, Codeblöcke und Zitate werden formatiert dargestellt. Während der Antwort erscheinen drei animierte Punkte („Tipp“-Anzeige).
- **Verhalten:** Die Antwort wird von einem externen KI-Endpunkt geholt; währenddessen ist der Sendeknopf deaktiviert (doppelte Eingabe wird verhindert). Fehlertexte werden offenbar abgefangen — der genaue Wortlaut ist im gekürzten Skript nicht sichtbar.

### 3.4 Fußbereich

Ein zentrierter, grau hinterlegter Bereich am Seitenende. Der sichtbare Textinhalt ist im Auszug nicht enthalten.

---

## 4. Bedienung Schritt für Schritt

### 4.1 Live-Bild ansehen

1. Seite öffnen; die Navigationsleiste bleibt beim Scrollen oben sichtbar.
2. Im Hauptbereich die gewünschte Ansicht über die sichtbaren Schaltflächen auswählen (Beschriftungen im Quellcode-Auszug nicht lesbar).
3. Prüfen, ob die Statusanzeige grün („connected“) ist – dann wird das Kamerabild im Videokarte angezeigt.
4. Bei orange Anzeige („connecting“) wird die Verbindung aufgebaut; bei roter Anzeige („error“) liegt ein Fehler vor (siehe Abschnitt 7).

### 4.2 Code eingeben

1. Das Eingabefeld anklicken; der Fokusrahmen wird orange.
2. Den Code eingeben. Eingaben werden automatisch in Großbuchstaben dargestellt (rein optisch – die Eingabe wird nur angezeigt, nicht verändert).
3. Absenden: **Im Quellcode-Auszug ist kein zugehöriger Submit-Button und kein Formular-Element sichtbar.** Ob und wie die Eingabe weiterverarbeitet wird, ist **nicht eindeutig erkennbar**. Vermutlich liegt die Bestätigung über die Enter-Taste oder eine Schaltfläche im Steuerungsbereich, was aber nicht bestätigt werden kann.

### 4.3 Support-Chat nutzen

1. Unten rechts auf die grüne Chat-Schaltfläche klicken.
2. Nachricht in das Feld schreiben und über den Pfeilknopf oder mit der Eingabetaste senden.
3. Die Tipp-Anzeige wartet auf die Antwort; danach scrollt das Fenster automatisch ans Ende.

---

## 5. Eingaben und Ausgaben (Übersicht)

| Element | Eingabe | Ausgabe / Reaktion |
|---|---|---|
| Theme-Umschalter | Klick | Farbschema hell ↔ dunkel, sofort sichtbar |
| Textfeld für Code | Freitext (optisch Großbuchstaben) | Annahme im Feld; Weiterverarbeitung nicht erkennbar |
| Statusanzeige | – | Farbcode: orange = Verbindung wird aufgebaut, grün = verbunden, rot = Fehler |
| Chat-Eingabe | max. 1800 Zeichen, Pflicht | Nachricht rechts eingeblendet, KI-Antwort links, Tipp-Punkte während der Wartezeit |
| Videobereich | – | Live-Bild, sofern eine Streamquelle gesetzt ist |

---

## 6. Datenschutz und Berechtigungen

- **Keine Anmeldung:** Im Quellcode ist kein Login-, Passwort- oder Registrierungsbereich erkennbar. Die Seite wirkt frei zugänglich.
- **Kamerazugriff:** Es ist im Auszug **nicht eindeutig erkennbar**, ob die Seite eine Browser-Berechtigung (Mikrofon/Kamera) anfordert. Die Aussicht ist über den sichtbaren Videokarte-Bereich grundsätzlich für alle Besucher erreichbar.
- **Chat-Datenübermittlung:** Nachrichten aus dem Support-Chat werden an einen externen KI-Endpunkt übertragen. Es sollten daher **keine personenbezogenen Daten, Geheimnisse oder Zugangsdaten** in den Chat eingegeben werden.
- **Lokale Speicherung:** Ob Einstellungen (z. B. Theme) im Browser gespeichert werden, ist **nicht eindeutig erkennbar**.
- **Drittanbieter:** Schriftart von Google Fonts; beide können technisch Verbindungsdaten (z. B. IP-Adresse) an Dritte übermitteln.
- **Im Quellcode nicht eindeutig erkennbar:** Server-seitige Protokollierung von Zugriffen, Authentifizierung/Autorisierung für Streams, Sitzungs- oder Cookie-Berechtigungen.

---

## 7. Typische Probleme und Fehlerbehebung

| Beobachtung | Mögliche Ursache | Abhilfe |
|---|---|---|
| Status bleibt orange („connecting“) | Streamquelle nicht erreichbar oder Netzwerk blockiert | Internetverbindung prüfen, Seite neu laden, Kamera/Stream-Verfügbarkeit prüfen |
| Status rot („error“) | Verbindung zur Quelle oder zum Stream-Server fehlgeschlagen | Seite neu laden; bei Fortbestand Betriebsdienst/Netzwerk prüfen. Der genaue Fehlertext ist im Auszug nicht sichtbar |
| Videofläche bleibt schwarz | Kein Stream gesetzt oder Browser blockiert den Player | Browserkonsole (F12) auf Meldungen prüfen, andere Seite testen, Browser-Update |
| Code wird nicht angenommen | Kein sichtbarer Absendemechanismus im Auszug | Enter-Taste versuchen; ansonsten Bedienlogik im Quellcode prüfen (siehe Abschnitt 9) |
| Chat öffnet sich nicht | JavaScript blockiert oder Drittanbieter-Skript blockiert | Skriptblocker für die Seite deaktivieren, Konsole prüfen |
| Chat sendet nicht | Endpunkt nicht erreichbar, Eingabefeld leer | Text eingeben (Pflichtfeld), Internetverbindung prüfen, warten bis die Tipp-Anzeige erscheint |
| Seite bleibt hell trotz Umschalter | Browser/Cache liefert alte Fassung | Seite neu laden (Hard-Reload: Strg+F5), Cache leeren |
| Layout wirkt auf dem Handy komisch | Responsives Layout ab 768 px bzw. 480 px | Gerät drehen oder Browserfenster verbreitern; Video max. 800 px Breite |

---

## 8. FAQ

**Was ist Live-WEBcam?**
Eine Weboberfläche, die ein Live-Kamerabild anzeigt, eine Kennung/Eingabe für den Zugang bereitstellt und einen KI-gestützten Support-Chat integriert.

**Muss ich mich anmelden?**
Nein. Im Quellcode ist kein Anmeldeformular erkennbar.

**Brauche ich eine App?**
Nein, alle erkennbaren Funktionen laufen im Browser.

**Kann ich die Seite im Dunkelmodus nutzen?**
Ja, über die Schaltfläche oben rechts in der Navigationsleiste.

**Wird mein Code gespeichert?**
Ob eine Speicherung (Server oder Browser) erfolgt, ist **im Quellcode nicht eindeutig erkennbar**. Aus Sicherheitsgründen sollten Sie keine Geheimnisse eingeben.

**Wie lange darf eine Chat-Nachricht sein?**
Maximal 1800 Zeichen.

**Was passiert, wenn ich nichts eingebe?**
Das Eingabefeld ist als Pflichtfeld markiert; eine leere Nachricht wird nicht gesendet.

**Werden meine Chat-Nachrichten gespeichert?**
Der Quellcode enthält keine lokale Speicherung der Chat-Inhalte. Ob der externe KI-Dienst Eingaben protokolliert, ist **
