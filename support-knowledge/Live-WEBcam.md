<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-WEBcam -->
<!-- source-files: ["Live-WEBcam/index.html"] -->

# Live-WEBcam — Support-Dokumentation

**Website:** Live-WEBcam (Seitentitel im Browser: „lamacOs — Live Kamera")
**Vermuteter Zweck:** Eine Single-Page-Weboberfläche, über die eine Live-Kamera (Webcam bzw. Stream) angesehen und mit einem Zugangscode bzw. Kennung verbunden wird. Die Seite enthält außerdem einen fest unten rechts verankerten KI-Support-Chat („lamacHub Kundenservice").
**Quellcode-Pfad:** `Live-WEBcam` (Referenz: `Live-WEBcam/index.html`)
**Stand der Dokumentation:** 14.02.2026
**Grundlage:** Ausschließlich der bereitgestellte Quellcode-Auszug. Der Auszug ist gekürzt — nicht alle Dateien bzw. Skriptte wurden vollständig analysiert.

> **Wichtiger Hinweis vorab:** Der bereitgestellte Auszug ist unvollständig. Wo sichtbare Beschriftungen, Texte oder Logik nicht eindeutig vorliegen, ist dies ausdrücklich als **„Im Quellcode nicht eindeutig erkennbar"** gekennzeichnet. Es werden keine Funktionen beschrieben, die nicht belegt sind.

---

## 1. Zielgruppe und Voraussetzungen

### 1.1 Wer diese Seite nutzt
Besucherinnen und Besucher, die eine Live-Kamera erreichen möchten und dafür eine vom Betreiber vergebene Kennung (im Code als Eingabefeld mit `text-transform: uppercase`, also erzwungener Großschreibung) eingeben.

### 1.2 Technische Voraussetzungen

| Voraussetzung | Beleg im Quellcode |
|---|---|
| Moderner Browser mit JavaScript | Chat-Widget und Verbindungslogik sind reines JavaScript; Video nutzt das HTML5-`video`-Element |
| Webcam- oder Stream-Fähigkeit des Browsers | `<video>`-Element vorhanden (`min-height: 200px`, schwarzer Hintergrund) |
| Netzwerkverbindung zum Stream-/Kamerahost | Es existiert eine Statusanzeige mit den Zuständen „connecting", „connected", „error" sowie ein Statusfeld mit farblichem Rand |
| Optional: Internetzugang für Schriftart | Die Seite lädt „Inter" über `fonts.googleapis.com`; die Seite funktioniert aber auch ohne diese Schrift (Fallback: `sans-serif`) |

### 1.3 Nicht erforderlich
Es ist **kein Login, keine Registrierung und keine Kontenverwaltung** im Quellcode erkennbar. Es gibt keine Formulare für Nutzerdaten, keine Cookies und keine Tracking-Elemente.

---

## 2. Aufbau der Seite (sichtbare Bereiche)

Die Seite ist einspaltig aufgebaut (maximale Breite 1200 px, zentriert) und gliedert sich in:

1. **Kopfzeile (Navbar)** — bleibt beim Scrollen oben stehen (`position: sticky`). Enthält links ein Logo-Bild (`.navbar-logo`, 36 × 36 px) und den Seitentitel „lamacOs" bzw. die Titelzeile. Rechts befindet sich die **Theme-Umschaltung** (`.theme-toggle`) mit einem Symbol (Textzeichen, per CSS auf `font-size: 1.1rem` gesetzt).
2. **Hauptbereich (`.container`)** — enthält mehrere wechselnde Abschnitte (`.section`). Genau ein Abschnitt ist über die Klasse `.active` sichtbar; alle anderen sind per `display: none` ausgeblendet und erscheinen mit einer Einblend-Animation.
3. **Videobereich (`.video-section` / `.video-card`)** — eine Karte mit eingebettetem `<video>`-Element, darunter weitere Inhalte.
4. **Code-/Zugangsanzeige (`.code-display`)** — orange umrandetes Feld mit einer Überschrift in Monospace-Schrift (großzügige Buchstabenabstände) und einem erklärenden Text darüber. Der Inhalt dieser Anzeige ist im gekürzten Auszug **nicht eindeutig erkennbar**.
5. **Eingabefeld** — zentriertes Textfeld, gross geschrieben, mit Fokusrahmen in Akzentfarbe.
6. **Statusanzeige (`.status`)** — Textblock mit orangefarbenem Rand und drei erkennbaren Zuständen: `connecting` (gelb/orange), `connected` (grün), `error` (rot, roter Rand).
7. **Steuerungstasten (`.control-buttons`)** — untereinander angeordnete Tasten (`.btn`, optional `.btn-secondary`).
8. **Fußbereich (footer)** — zentrierter Text in gedämpfter Farbe, mit Abschlusszeile der Seite.
9. **KI-Support-Chat** —右下 fest positionierter runder Button („💬") sowie ein aufklappbares Chat-Fenster.

---

## 3. Bedienung Schritt für Schritt

### 3.1 Seite öffnen und Orientierung

1. Öffnen Sie `index.html` im Browser.
2. Die Kopfzeile bleibt sichtbar, wenn Sie scrollen.
3. Im Hauptbereich ist zu Beginn genau **ein** Abschnitt sichtbar; die Inhalte wechseln je nach gewählter Aktion.

### 3.2 Darstellung hell/dunkel

1. Klicken Sie auf die Schaltfläche in der rechten oberen Ecke (Symbol, kein Textlabel im Code hinterlegt).
2. Die Seite wechselt zwischen hellem und dunklem Farbschema (heller Hintergrund / dunkler Hintergrund `#0f1115`).
3. Der Wechsel erfolgt per CSS-Übergang (`.3s ease`).

> **Im Quellcode nicht eindeutig erkennbar:** Ob die gewählte Einstellung gespeichert bleibt (z. B. via `localStorage`) und ob das Symbol den aktuellen Zustand anzeigt. Der zugehörige JavaScript-Handler ist im gekürzten Auszug nicht enthalten.

### 3.3 Verbindung zur Live-Kamera herstellen (Hauptfunktion)

Der Quellcode enthält die Elemente für einen Verbindungsablauf, die Beschriftungen der Tasten sind im Auszug jedoch abgeschnitten. Der erkennbare Ablauf:

1. **Kennung eingeben** — Klicken Sie in das Eingabefeld unterhalb der Code-Anzeige. Die Eingabe wird automatisch in Großbuchstaben umgewandelt (`text-transform: uppercase`), der Text ist zentriert und mit Buchstabenabständen versehen.
2. **Verbindung starten** — Über die Tasten im Bereich `.control-buttons` bzw. `.button-group` starten Sie die Verbindung. Die genaue Beschriftung der Tasten ist **im Quellcode nicht eindeutig erkennbar**.
3. **Status beobachten** — Das Statusfeld wechselt in einen der drei Zustände:
   - *connecting* (Verbindung wird aufgebaut, gelb/orange),
   - *connected* (Verbindung steht, grün),
   - *error* (Fehler, rot).
4. **Bild ansehen** — Bei erfolgreicher Verbindung wird der Stream im `<video>`-Element der Karte `.video-card` dargestellt.

### 3.4 Verbindung trennen / neu starten

Die Klasse `.control-buttons` umfasst mehrere Tasten; mindestens eine Start-/Stopp-Funktion ist naheliegend (Vermutung). Der Quellcode-Auszug enthält die zugehörigen Texte und Handler jedoch nicht vollständig.

> **Bestätigt:** Mehrere Steuertasten sind vorhanden und untereinander angeordnet.
> **Vermutung:** Eine davon trennt bzw. beendet die Verbindung, eine andere startet sie neu.
> **Im Quellcode nicht eindeutig erkennbar:** Tastenbeschriftungen, Reichweite, ob Fehlermeldungen im Detailtext stehen.

### 3.5 KI-Support-Chat verwenden (lamacHub Kundenservice)

Der Support-Chat ist fest unten rechts positioniert und auf allen Ansichten verfügbar.

1. **Chat öffnen** — Klicken Sie auf den runden grünen Button unten rechts („💬"). Das Fenster „lamacHub Kundenservice" mit dem Untertitel „KI-gestützter Support" erscheint.
2. **Nachricht schreiben** — Tippen Sie in das Feld mit dem Platzhalter „Nachricht schreiben ✉". Maximale Länge: **1800 Zeichen** (`maxlength="1800"`). Das Feld ist erforderlich (`required`), das Absenden erfolgt per Enter oder über den Senden-Button (Pfeil „➤").
3. **Antwort abwarten** — Während der Antwort erscheint eine animierte Tipp-Anzeige (drei springende Punkte). Danach wird die Antwort als formatierter Text dargestellt (Überschriften, Listen, Codeblöcke, Tabellen, Zitate, Links werden erkannt).
4. **Chat schließen** — Klicken Sie auf das „×" oben rechts im Chat-Fenster.

**Weitere bestätigte Eigenschaften des Chats:**
- Der Verlauf wird im Browser gespeichert (`let history = []`) und beim Chat mitgesendet (begründete Vermutung auf Basis der Variable).
- Während eine Anfrage läuft, wird eine erneute Eingabe gesperrt (`busy`-Flag, Senden-Button wird deaktiviert).
- Doppelte Initialisierung des Widgets wird verhindert (`data-initialized`).
- Der Chat ist für Tastatur-/Screenreader-Nutzer ausgelegt (`aria-live="polite"`, `aria-label`, `role="status"`).
- Der Dienst wird über einen externen, fest im Code hinterlegten Worker-Endpunkt angesprochen. Die genaue Adresse wird hier aus Sicherheitsgründen nicht wiedergegeben.

---

## 4. Eingaben und Ausgaben

### 4.1 Eingaben

| Eingabe | Ort | Verhalten |
|---|---|---|
| Kamera-Kennung / Code | zentrales Textfeld | maximal(?) begrenzt, wird in Großbuchstaben dargestellt, Fokusrahmen in Akzentfarbe |
| Chat-Nachricht | Chat-Eingabefeld unten rechts | max. 1800 Zeichen, Pflichtfeld |

### 4.2 Ausgaben

| Ausgabe | Ort | Bedeutung |
|---|---|---|
| Livebild | Videokarte | Stream der Kamera, schwarze Fläche bis ein Bild verfügbar ist |
| Statustext | `.status` | Verbindungszustand in drei Farben |
| Code-Anzeige | `.code-display` | groß dargestellte Zeichenfolge (Inhalt im Auszug nicht erkennbar) |
| Chat-Antwort | Chat-Verlauf | KI-generierte Antwort, markdownformatiert |

---

## 5. Typische Probleme und Fehlerbehebung

### 5.1 Video bleibt schwarz
**Mögliche Ursachen:** Verbindung steht noch nicht (`connecting`), die eingegebene Kennung ist falsch, der Stream-Host ist nicht erreichbar, der Browser blockiert den Zugriff auf die Kamera.
**Maßnahmen:**
1. Statusfeld prüfen — steht dort `error`, ist die Verbindung fehlgeschlagen.
2. Kennung im Feld prüfen: Großbuchstaben, keine Leerzeichen am Ende (die Eingabe wird nicht automatisch bereinigt; im Quellcode ist kein Trimmen erkennbar).
3. Verbindung über die Steuertasten neu starten.
4. Seite neu laden und den Ablauf wiederholen.
5. Browser-Datenschutz prüfen: Kamerazugriff muss erlaubt sein; bei blockierter Berechtigung kann eine Browser-Neuanfrage über die Adressleiste erfolgen.

### 5.2 Status bleibt dauerhaft auf „connecting"
Das Video lädt nicht. Prüfen Sie Netzwerkverbindung, Firewall und ob der Stream-Host erreichbar ist. Ein Timeout ist im Quellcode **nicht eindeutig erkennbar** — es gibt keine sichtbare Timeout-Funktion.

### 5.3 Status zeigt „error"
Der Fehlertext wird im Statusfeld angezeigt (`.status.error`). Der genaue Wortlaut ist im Auszug nicht erkennbar. Häufigste Ursachen: falsche Kennung, fehlende Netzwerkverbindung, abgelehnter Kamerazugriff.

### 5.4 Der Chat öffnet sich nicht
- Prüfen Sie, ob JavaScript aktiviert ist.
- Die Seite wird in einem eingebetteten Rahmen (iframe) ohne `allow-scripts` angezeigt — dann kann das Widget nicht laufen.
- Bei strengeren Werbeblockern/Tracking-Schutz kann der externe KI-Endpunkt blockiert werden.

### 5.5 Chat antwortet nicht / hängt
- Während einer laufenden Anfrage ist die Eingabe gesperrt; warten Sie, bis die Tipp-Anzeige verschwindet.
- Der Chat benötigt eine Internetverbindung zum externen Support-Dienst.
- Bei wiederholten Fehlern: Seite neu laden und den Chat erneut öffnen.

### 5.6 Die Seite sieht fehlerhaft aus
Im bereitgestellten Auszug befindet sich direkt nach `</head>` ein **Rohblock im RTF-Format** (erkennbar an Kennzeichen wie `\rtf1\ansi` und Steuerzeichen), gefolgt vom Chat-Markup. Diese Vermischung kann dazu führen, dass der Text mit angezeigt wird oder die Seite fehlerhaft lädt. Empfehlung: Die Datei bereinigen, sodass zwischen `</head>` und `<body>` ausschließlich gültiges HTML steht.

### 5.7 Schriftart „Inter" wird nicht geladen
Die Seite lädt die Schrift extern. Bei blockiertem Zugriff auf `fonts.googleapis.com
