<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-WEBcam -->
<!-- source-files: ["Live-WEBcam/index.html"] -->

# Live-WEBcam – Support-Dokumentation

**Website-Name:** Live-WEBcam (Seitentitel laut Quellcode: „lamacOs — Live Kamera")
**Vermuteter Zweck:** Single-Page-Weboberfläche, über die eine Live-Kamera (Webcam) im Browser angezeigt wird. Nutzer verbinden sich mit einem per Eingabecode zugewiesenen Kanal, sehen das Live-Bild und erhalten einen Streaming-/Zugangscode, den sie auf einem anderen Gerät eingeben können.
**Repository-Pfad:** `Live-WEBcam` (zentrale Datei: `Live-WEBcam/index.html`)
**Datum der Erstellung:** 26.11.2025
**Quellcode-Basis:** Auszug aus `index.html` (HTML/CSS vollständig, JavaScript-Auszug gekürzt). Aussagen zu nicht sichtbaren Funktionen sind entsprechend gekennzeichnet.

---

## 1. Überblick

Die Seite besteht aus drei logisch getrennten Bereichen:

| Bereich | Zweck |
|---|---|
| Navigationsleiste (oben, fixiert beim Scrollen) | Logo, Seitentitel, Umschalter für hell/dunkel |
| Hauptbereich (zentriert) | Je nach Zustand: Start-/Auswahlansicht, Eingabeansicht mit Code, Videoansicht mit Live-Bild |
| Fußbereich | Hinweiszeile am Seitenende |
| Kundensupport-Chat (unten rechts, überlagernd) | KI-gestützter Support-Chat der lamacHub |

---

## 2. Voraussetzungen

- Ein aktueller Browser mit Unterstützung für HTML5-Video (`<video>`-Element).
- Für das Live-Bild wird ein Streaming-Protokoll bzw. eine Medienquelle benötigt. **Im Quellcode-Auszug ist nicht eindeutig erkennbar**, welches Protokoll (z. B. WebRTC, HLS oder MJPEG) verwendet wird.
- JavaScript muss aktiviert sein; ohne JavaScript findet keine Verbindungs- und Statuslogik statt.
- Internetzugleich, sofern die Livequelle von einem entfernten Server geliefert wird.
- Für den Chat: Verbindung zum externen Support-Dienst. Die Adresse dieses Dienstes ist im Quellcode hinterlegt; sie wird hier aus Sicherheitsgründen nicht wiedergegeben.

---

## 3. Sichtbare Bereiche im Detail

### 3.1 Navigationsleiste

- Links: ein 36 × 36 Pixel großes Logobild (`navbar-logo`) und der Seitentitel „lamacOs" bzw. der Text neben dem Logo.
- Rechts: eine Schaltfläche mit einem Symbol (Emoji) zum Wechseln zwischen hellem und dunklem Farbschema. Sie toggelt das Attribut `data-theme` am Wurzelelement.
- Die Leiste bleibt beim Scrollen sichtbar (`position: sticky`) und nutzt einen milchigen, leicht unscharfen Hintergrund.

### 3.2 Start-/Auswahlbereich (`.section`)

Der Hauptinhalt ist in mehrere Abschnitte aufgeteilt, von denen jeweils nur einer zurzeit sichtbar ist (`display: none` / `.active`). Sichtbar sind:

- Eine Überschrift (Großschrift, Akzentfarbe Orange `#ff7a00`).
- Eine Schaltflächengruppe (`.button-group`) mit orangefarbenen Hauptbuttons und einer Variante `.btn-secondary` (transparent mit Rahmen), die als Nebenschaltfläche dient.
- Die genaue Beschriftung der Buttons ist im Quellcode-Auszug **nicht enthalten** – im Auszug fehlt der `<body>`-Bereich. Daher werden hier nur die im CSS erkennbaren Eigenschaften beschrieben:
  - Hauptbutton: orange Fläche, weiße Schrift, große Polsterung, r Ecken (12 px), Schatten beim Überfahren, deaktiviert bei `disabled` (halbtransparent, kein Zeiger).
  - Sekundärbutton: transparenter Hintergrund, Rahmen in Textfarbe, hover mit Karten-Hintergrund.

### 3.3 Eingabeansicht mit Code (`.code-display`)

- Ein hervorgehobener Kasten mit orangefarbener Umrandung und leichtem Verlaufshintergrund.
- Darin ein kurzer erläuternder Text (`.code-display p`) und ein großer, gesperrt dargestellter Code (`.code-display h2`, monospace, weite Buchstabenabstände).
- Darunter ein Eingabefeld (`input`): zentriert, uppercase, gesperrte Buchstaben, max. Breite über die Kartenbreite, Akzentfarbe beim Fokussieren.
- Ein Statusbereich (`.status`) mit Text, der je nach Zustand die Klassen `connecting`, `connected` oder `error` trägt und farblich markiert ist (amber/grün/rot).
- Eine Spalte mit Steuerschaltflächen (`.control-buttons`).

**Bedeutung des Codes:** Format und Länge sind aus dem CSS allein nicht ableitbar (der eigentliche `<body>`-Inhalt fehlt im Auszug). Die Gestaltung deutet auf einen numerischen Code (typischerweise 4–8 Zeichen) hin; das ist eine **begründete Vermutung**, keine bestätigte Angabe.

### 3.4 Videoansicht (`.video-section`)

- Eine Videokarte (`.video-card`) mit Rahmen, Eckenradius 16 px und Schatten.
- darin ein `<video>`-Element mit schwarzem Hintergrund und einer Mindesthöhe von 200 px.
- Optional darunter die Code-Anzeige sowie Steuerbuttons.

### 3.5 Fußbereich

- Hintergrund in Kartenfarbe, obere Rahmenlinie, zentrierter grauer Text (`.85` rem). Der konkrete Wortlaut ist im Auszug nicht sichtbar.

### 3.6 lamacHub Kundensupport-Chat

- Runde, grüne Schaltfläche (60 × 60 px) rechts unten mit einem Chat-Symbol und der Beschriftung „Kundensupport öffnen" (ARIA-Beschriftung).
- Beim Öffnen erscheint ein Fenster „lamacHub Kundenservice" mit der Unterzeile „KI-gestützter Support".
- Kopfbereich mit Schließen-Schaltfläche („Chat schließen").
- Nachrichtenbereich mit Begrüßung „Hallo! Wie kann ich dir weiterhelfen?".
- Eingabefeld mit Platzhalter „Nachricht schreiben …", maximal 1800 Zeichen, Pflichtfeld, kein Autoverlauf.
- Senden-Schaltfläche (Pfeil) zum Absenden der Nachricht.
- Antworten werden als Markdown formatiert dargestellt (Überschriften, Listen, Tabellen, Codeblöcke, Zitate, Links).
- Während einer laufenden Antwort erscheint eine Tipp-Anzeige mit drei animierten Punkten.
- Unter 480 px Breite wird das Chatfenster auf fast die volle Bildschirmbreite vergrößert; die Position wird angepasst.

---

## 4. Bedienung Schritt für Schritt

### 4.1 Live-Kamera starten

1. Seite „Live-WEBcam" im Browser öffnen.
2. Im Startbereich die gewünschte Hauptschaltfläche wählen (Beschriftung im Auszug nicht sichtbar).
3. Die Statusanzeige wechselt auf den Zustand „connecting" (amberfarbene Textfarbe), solange die Verbindung aufgebaut wird.
4. Nach erfolgreichem Aufbau erscheint die Videoansicht und die Statusanzeige wechselt auf „connected" (grün).

### 4.2 Über den Code auf einem zweiten Gerät zugreifen

1. Auf dem Gerät, das das Bild liefert, den angezeigten Code ablesen. Er wird groß und gesperrt dargestellt.
2. Auf dem zweiten Gerät die Live-WEBcam-Seite öffnen und die Eingabeansicht aufrufen.
3. Den Code in das Eingabefeld eintippen. Die Eingabe wird automatisch in Großbuchstaben dargestellt.
4. Absenden bestätigen. Die Statusanzeige signalisiert den Verbindungsaufbau (`connecting`).
5. Bei Erfolg wird das Live-Bild im Videofeld angezeigt.

### 4.3 Live-Bild bedienen

1. Das Videofeld ist das zentrale Element der Videoansicht.
2. Steuerfunktionen des Browsers (Abspielen/Pausieren, Ton, Vollbild) stehen im `<video>`-Element grundsätzlich zur Verfügung; **im Auszug ist nicht erkennbar**, ob zusätzliche eigene Steuerbuttons (z. B. „Aufnahme", „Screenshot", „Trennen") eingebunden sind – die Klasse `.control-buttons` existiert, ihre Beschriftungen sind aber nicht enthalten.

### 4.4 Farbschema wechseln

1. Schaltfläche mit dem Symbol oben rechts anklicken.
2. Die Seite wechselt zwischen hellem und dunklem Farbschema; die Einstellung wird nur für die aktuelle Sitzung angewendet (kein dauerhafter Speicher im Code erkennbar).

### 4.5 Support-Chat nutzen

1. Grüne Schaltfläche rechts unten anklicken.
2. Frage in das Eingabefeld „Nachricht schreiben …" eintippen (max. 1800 Zeichen).
3. Senden-Schaltfläche anklicken oder die Eingabetaste verwenden.
4. Die eigene Nachricht erscheint rechts in grüner Sprechblase, die Antwort links in weißer Sprechblase. Während der Antwort ist die Senden-Schaltfläche deaktiviert.

---

## 5. Eingaben und Ausgaben

| Eingabe | Ort | Verhalten |
|---|---|---|
| Kameracode | Eingabefeld in der Code-Ansicht | Textfeld, uppercase, Buchstabenabstand 2 px, zentriert; Pflichtangabe vor dem Verbinden |
| Chatnachricht | Chat-Eingabefeld | max. 1800 Zeichen, Pflichtfeld, kein Autoverlauf |

| Ausgabe | Ort | Verhalten |
|---|---|---|
| Live-Bild | `<video>` in der Videokarte | schwarzer Hintergrund, mind. 200 px Höhe |
| Statustext | `.status` | drei Zustände: `connecting` (amber), `connected` (grün), `error` (rot, rote Randlinie) |
| Code | `.code-display h2` | große, gesperrte Anzeige |
| Chatantwort | Nachrichtenbereich | Markdown-Ausgabe inkl. Tabellen und Codeblöcken |

---

## 6. Typische Probleme und Fehlerbehebung

### 6.1 Das Live-Bild bleibt schwarz
1. Prüfen, ob der Status auf „connected" steht. Steht er auf „connecting", ist die Verbindung nicht zustande gekommen.
2. Steht er auf „error", den Code erneut korrekt eingeben – inklusive Prüfung auf Zahlendreher und vertauschte Zeichen.
3. Seite neu laden und den Verbindungsversuch wiederholen.
4. Andere Browser testen; ältere Browser unterstützen nicht alle benötigten Medienfunktionen.

### 6.2 Die Statusanzeige meldet einen Fehler („error")
1. Code-Feld leeren und den Code erneut aus dem Ursprungsgerät übertragen.
2. Prüfen, ob die Kamera-Quelle noch aktiv ist.
3. Andere Netzwerkverbindung testen (z. B. WLAN statt Mobilfunk).
4. Seite neu laden.

### 6.3 Der Chat antwortet nicht
1. Prüfen, ob das Eingabefeld gefüllt ist – leer darf nicht gesendet werden.
2. Prüfen, ob die Internetverbindung steht (der Chat nutzt einen externen Dienst).
3. Beim Tipp-Symbol bleiben: die Antwort wird gerade erzeugt und dauert momentan.
4. Chatfenster schließen und erneut öffnen, falls die Anzeige hängen bleibt.

### 6.4 Die Seite wirkt unvollständig oder zeigt Quelltext
**Bestätigter Befund:** Im bereitgestellten Auszug folgt auf `</head>` kein `<body>`-Beginn, sondern ein Block im RTF-Format (`{\rtf1\ansi\ansicpg1252…`) mit anschließendem HTML für den Chat. Das deutet darauf hin, dass beim Speichern/Kopieren der Datei ein Rich-Text-Format mit eingebettetem HTML entstanden ist.
**Folge:** Der Browser interpretiert diese Zeichen als Text und zeigt sie im Seiteninhalt an; die eigentliche Seitenstruktur (Navigation, Buttons, Video, Code) kann dann fehlen oder fehlerhaft sein.
**Behebung:** Datei als echtes, reines HTML speichern (nicht als RTF/Word), den RTF-Block entfernen und die Datei mit `<!DOCTYPE html>`, `<html lang="de">`, `<head>…</head>` sowie einem sauberen `<body>` beginnen. Danach in einem Browser neu laden.

### 6.5 Umbrüche und Schrift wirken eigenartig
Einige CSS-Regeln sind im Auszug nicht vollständig (z. B. `.btn` „r Ecken", `.status`-Variante), was auf ein beim Speichern beschädigtes Stylesheet hindeuten kann. In dem Fall die CSS-Blöcke auf Vollständigkeit prüfen (fehlende Klammern, Semikolons und Doppelpunkte) und die Datei erneut speichern.

### 6.6 Keine Reaktion auf den Theme-Schalter
Der Schalter setzt ein `data-theme`-Attribut am Wurzelelement voraus. Falls das Attribut nicht gesetzt wird, muss die zugehörige JavaScript-Logik geprüft werden; sie ist im Auszug **nicht eindeutig erkennbar**.

---

## 7. Datenschutz- und Berechtigungshinweise

- **Kein Login, keine Benutzerkonten:** Im gesamten Quellcode ist keine Anmeldung, kein Passwortfeld und keine Benutzerverwaltung erkennbar. Der Zugang erfolgt ausschließlich über den eingegebenen Code.
- **Berechtigung:** Der eingegebene Code entscheidet, ob ein Live-Bild angezeigt wird. Der Code sollte daher wie ein Zugangsdaten behandelt und nicht weitergegeben werden.
- **Übertragung:** Der Videoinhalt wird im Browser ausgeliefert; **im Quellcode-Auszug ist nicht eindeutig erkennbar**, ob und wie die Übertragung verschlüsselt wird (Hinweis: `getUserMedia`/WebRTC nutzt in der Regel DTLS; die konkrete Implementierung ist hier nicht belegt).
- **Chat-Daten:** Nachrichten werden an einen externen KI-gestützten Support-Dienst übertragen. Der Chat
