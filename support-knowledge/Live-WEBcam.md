<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-WEBcam -->
<!-- source-files: ["Live-WEBcam/index.html"] -->

# Live-WEBcam — Support-Dokumentation

**Website:** Live-WEBcam (Seitentitel im Browser: „lamacOs — Live Kamera")
**Vermuteter Zweck:** Eine browserbasierte Seite, über die eine Live-Kamera (Webcam) betrachtet und über einen Zugangscode (Kamera-/Raumcode) verbunden werden kann. Zusätzlich ist ein KI-gestützter Kundensupport-Chat integriert.
**Quellcode-Pfad:** `Live-WEBcam` (Datei: `Live-WEBcam/index.html`)
**Datum der Erstellung:** 29.01.2025
**Dokumentationsstand:** auf Basis des bereitgestellten (gekürzten) Quellcode-Auszugs. Angaben, die im Auszug nicht belegbar sind, sind ausdrücklich als „Im Quellcode nicht eindeutig erkennbar" markiert.

---

## 1. Was auf der Seite zu sehen ist

### 1.1 Kopf- und Navigbereich (Navbar)

Am oberen Seitenrand befindet sich eine fixierte (sticky) Navigationsleiste mit:

- einem **Logo** (abgerundetes Quadrat, links),
- einem **Seitentitel** (fett, links neben dem Logo),
- einer **Umschalt-Schaltfläche für Hell-/Dunkelmodus** (rechts, Symbol/Text-Schaltfläche mit Rahmen).

Die Leiste bleibt beim Scrollen sichtbar und nutzt eine milchige, unscharfe Hintergrundfläche („Blur"). Die Farben wechseln zwischen hellem und dunklem Design, inklusive Wechsel von Hintergrund-, Text-, Rahmen- und Kartenfarben. Der Dunkelmodus wird über das Attribut `data-theme="dark"` gesteuert; wie die Einstellung gespeichert wird (z. B. `localStorage`), ist **im Quellcode nicht eindeutig erkennbar**.

### 1.2 Hauptbereich

Der Inhalt liegt in einem zentrierten Container mit max. 1200 px Breite. Es gibt mehrere sogenannte **Abschnitte („Sections")**, von denen jeweils nur einer gleichzeitig sichtbar ist (Klasse `active`); alle anderen sind ausgeblendet. Beim Wechsel wird ein kurzer Einblend-Effekt (Fade-In) ausgeführt.

Aus dem Styling sind folgende Bausteine erkennbar:

| Baustein | Beschreibung |
| --- | --- |
| **Überschrift / „Code"-Anzeige** | Große, orange umrandete Box mit orangefarbenem Verlauf; enthält einen Hinweistext und eine große, in Monospace gesetzte Zeichenkette (Buchstabenabstand 3 px). Dient sehr wahrscheinlich zur Anzeige eines Kamera-/Zugangscodes. |
| **Eingabefeld** | Vollbreites Textfeld, zentrierter Text, Großbuchstaben-Erzeugung (`text-transform: uppercase`), Buchstabenabstand 2 px. Beim Fokussieren wird der Rahmen orange. |
| **Kartenbereich Video** | Karte mit Rahmen und Schatten, darin ein `<video>`-Element (Volllänge, schwarzer Hintergrund, mindestens 200 px Höhe). |
| **Statusanzeige** | Textzeile mit farbigem linken Rand: grau (Standard), orange (`connecting`), grün (`connected`), rot (`error`). Der linke Rand ist im Fehlerfall rot. |
| **Schaltflächen** | Orangefarbene Hauptbuttons (`.btn`) sowie eine Variante mit transparentem Hintergrund und Rahmen (`.btn-secondary`). Es gibt eine vertikale Button-Gruppe und eine separate Spalte „control-buttons" unterhalb des Videos. |
| **Fußbereich** | Zentrierter, grauer Text auf Karten-Hintergrund, mit Trennlinie oben. |

> **Hinweis:** Der eigentliche HTML-Aufbau des Hauptbereichs (exakte Beschriftungen der Buttons, Reihenfolge der Sections, Überschriften, Inhalte der Statusanzeige) ist im bereitgestellten Auszug **nicht eindeutig erkennbar**, da der Body-Abschnitt nur als fehlerhafter RTF-Text vorliegt. Die folgende Bedienung beschreibt daher die Struktur, die sich aus CSS-Klassen, IDs und dem JavaScript ableiten lässt.

### 1.3 Kundensupport-Chat („lamacHub Kundenservice")

Unten rechts ist ein schwebender, runder grüner Button platziert, über den ein Chatfenster geöffnet wird:

- **Kopfzeile:** „lamacHub Kundenservice", darunter „KI-gestützter Support".
- **Nachrichtenbereich:** begrenzte Anzahl an Nachrichten, scrollbar; Bot-Nachrichten weiß, eigene Nachrichten grün.
- **Eingabezeile:** Textfeld mit Platzhalter „Nachricht schreiben" (max. 1800 Zeichen, Pflichtfeld) und rundem Senden-Knopf.
- **Besonderheiten:** Tipp-Animation (drei pulsierende Punkte) während der Antwort, Markdown-Formatierung in Bot-Antworten (Überschriften, Listen, Tabellen, Codeblöcke, Links), Löschen/Öffnen per `×` bzw. Knopf, reduzierte Animation bei Systemeinstellung „Bewegung reduzieren".

Der Chat sendet Anfragen an einen externen KI-Dienst (Cloudflare-Worker-Endpunkt). **Im Quellcode nicht eindeutig erkennbar** sind Speicherung von Gesprächsverläufen, Einbindung von Website-Inhalten oder Garantien zur Datenverarbeitung.

---

## 2. Voraussetzungen

1. Ein moderner Browser (Chrome, Edge, Firefox, Safari) mit aktiviertem JavaScript.
2. Eine Internetverbindung (Video-Stream, Schriftart „Inter" von Google Fonts und der KI-Chat werden nachgeladen).
3. Für die Kameravorschau: Browser-Erlaubnis für Kamera/Mikrofon, **sofern die Seite eine lokale Kamera nutzt**. Ob die Seite die lokale Webcam, einen RTMP-/WebRTC-Stream eines anderen Geräts oder eine externe Quelle anzeigt, ist **im Quellcode nicht eindeutig erkennbar** — das Videoelement wird per Quellcode nicht gesetzt (im Auszug fehlt die entsprechende JavaScript-Zeile).
4. Für den Support-Chat: ausgehende HTTPS-Verbindung zum eingebundenen KI-Endpunkt.

---

## 3. Bedienung Schritt für Schritt

### 3.1 Seite öffnen und Modus wählen

1. Seite im Browser öffnen.
2. Oben rechts über die Schaltfläche (Rahmen, Symbol) zwischen **hellem und dunklem Erscheinungsbild** wechseln. Die Auswahl wirkt sofort auf Navigation, Karten, Statuszeile und Eingabefeld.

### 3.2 Verbindung zu einer Kamera herstellen

1. Im Hauptbereich die erste Ansicht (Startansicht) nutzen. Sie enthält laut CSS eine **vertikale Gruppe von Schaltflächen** (`.button-group`), die u. a. einen Hauptbutton (orange) und einen zweiten Button mittransparentem Hintergrund enthält.
2. In der Folgeansicht ist die **Code-Anzeige** zu sehen: In großer Monospace-Schrift wird der benötigte Code dargestellt, darüber ein kurzer erklärender Text.
3. Den angezeigten Code in das **Eingabefeld** übertragen. Das Feld wandelt Eingaben automatisch in Großbuchstaben um und zeigt sie zentriert mit Buchstabenabstand.
4. Die Schaltfläche zum Bestätigen/Erstellen der Verbindung anklicken.
5. Die **Statuszeile** aktualisiert sich dabei:
   - orange = Verbindungsaufbau läuft (`connecting`),
   - grün = Verbindung steht (`connected`),
   - rot = Fehler (`error`).
6. Im Erfolgsfall erscheint die **Videokarte** mit dem Live-Bild und darunter die Steuerungs-Schaltflächen (`.control-buttons`).

### 3.3 Livebild nutzen

1. Das Video startet und läuft im Browser (die sichtbaren Steuerungselemente sind im Auszug nicht mit Beschriftungen hinterlegt; im Quellcode nicht eindeutig erkennbar, ob es sich z. B. um Aufnahme, Vollbild oder Mikrofon-Ein/Aus handelt).
2. Die Statuszeile unter bzw. über dem Video zeigt den Verbindungszustand an und ist während der gesamten Sitzung sichtbar.
3. Beenden: Eine sichtbare „Trennen"/„Beenden"-Beschriftung ist im Auszug **nicht eindeutig erkennbar**; in der Regel genügt es, die Seite neu zu laden oder den Tab zu schließen.

### 3.4 Support-Chat verwenden

1. Unten rechts auf den grünen runden Button klicken → das Chatfenster öffnet sich.
2. Frage in das Eingabefeld schreiben (max. 1800 Zeichen; `autocomplete="off"`, Pflichtfeld) und über den runden Senden-Knopf absenden.
3. Während der Verarbeitung erscheint die Tipp-Anzeige; anschließend scrollt das Fenster automatisch nach unten.
4. Antworten werden formatiert dargestellt (Überschriften, Listen, Code, Tabellen).
5. Fenster über das `×` oben rechts schließen.

---

## 4. Eingaben und Ausgaben

| Element | Eingabe | Ausgabe / Wirkung |
| --- | --- | --- |
| Ein-/Aus-Schalter (Header) | Mausklick | Wechsel zwischen hellem und dunklem Farbschema |
| Code-Eingabefeld | Zugangscode (Großbuchstaben) | Wert wird an die Verbindungslogik übergeben; Formatierung in Großbuchstaben, zentriert |
| Verbindungs-Schaltfläche | Mausklick | Statuswechsel `connecting` → `connected` oder `error` |
| Videokarte | Wiedergabe | Livebild im `<video>`-Element, schwarzer Hintergrund, mindestens 200 px Höhe |
| Steuerungs-Schaltflächen | Mausklick | Wirkung im Auszug **nicht eindeutig erkennbar** |
| Chat-Eingabefeld | Text (max. 1800 Zeichen) | Nachricht erscheint als Nutzerblase; Weiterleitung an externen KI-Dienst |
| Chat-Senden-Knopf | Mausklick / Enter (Formular) | Anfrage wird gesendet, Tipp-Anzeige, Antwort erscheint als Bot-Blase |

**Ausgaben im Detail:**
- **Statusfarben:** grau = Standard/Leerlauf, orange = Verbindung wird aufgebaut, grün = verbunden, rot = Fehler (mit rotem linken Rand).
- **Code-Anzeige:** großer Monospace-Text mit Sperrung, orange gerahmt.

---

## 5. Typische Probleme und Fehlerbehebung

### 5.1 Das Video bleibt schwarz oder die Statuszeile bleibt rot

- **Mögliche Ursache (bestätigt durch Code):** fehlende oder blockierte Stream-Verbindung.
- **Vorgehen:**
  1. Prüfen, ob die **Statuszeile** die Meldung anzeigt (Farbe verrät den Zustand).
  2. Prüfen, ob der eingegebene **Code** vollständig und ohne Zusatzzeichen ist — das Feld verwandelt alles in Großbuchstaben.
  3. Seite neu laden und den Code erneut eingeben.
  4. Andere Seite prüfen: Wird der Stream von einem externen Gerät geliefert, muss dieses aktiv und erreichbar sein. Welche Quelle genau verwendet wird, ist **im Quellcode nicht eindeutig erkennbar**.

### 5.2 „Verbindung" hängt dauerhaft im Zustand `connecting`

1. Internetverbindung prüfen (Seite selbst lädt Schriftarten und Chat-Endpunkt extern).
2. Bei lokalem Kamerazugriff: Browser-Berechtigungen für Kamera/Mikrofon im Browser-Adressfeld (Berechtigungs-Symbol) prüfen und ggf. auf „Zulassen" setzen.
3. Andere Browser oder privates Fenster testen — Add-ons (Blocker, Werbeblocker) können Medien-Quellen einschränken.

### 5.3 Der Code wird nicht angenommen

- Das Eingabefeld verwandelt Zeichen in Großbuchstaben und zentriert sie; Ziffern und Sonderzeichen bleiben erhalten.
- Prüfen, ob der Code aus der **Code-Anzeige** kopiert wurde (Sonderzeichen wie Bindestrich möglich).
- Bei laufender Verbindung ggf. erst die bestehende Verbindung trennen — die entsprechende Beschriftung ist im Auszug nicht eindeutig erkennbar; alternativ Seite neu laden.

### 5.4 Der Chat öffnet sich nicht

1. Prüfen, ob JavaScript aktiviert ist.
2. Prüfen, ob der Browser eine Skript-Erweiterung (Ad-Blocker, Tracking-Schutz) für diese Seite blockiert.
3. Konsole des Browsers öffnen (Entwicklerwerkzeuge) — Meldungen zu Netzwerkfehlern zeigen, ob der externe KI-Endpunkt erreichbar ist.

### 5.5 Der Chat antwortet nicht / Tipp-Anzeige bleibt stehen

- Der Dienst liegt extern; bei Netzwerkproblemen, Firewall-Regeln oder Ausfall des Dienstes bleibt die Tipp-Anzeige stehen. Die Seite bietet im Auszug **keine sichtbare Abbruch- oder Wiederholen-Schaltfläche** für eine hängende Anfrage.
- Abhilfe: Fenster schließen (`×`) und erneut öffnen, Seite neu laden.

### 5.6 Darstellung wirkt gebrochen (Schriftart fehlt, Farben falsch)

- Die verwendete Schrift „Inter" wird von Google Fonts nachgeladen. Ohne Internetverbindung erscheint eine Ersatzschrift — die Seite bleibt funktionsfähig.
- Farbschema-Schalter testen; er wird über `data-theme` gesteuert und sollte einen sofortigen Wechsel bewirken.

---

## 6. Datenschutz- und Berechtigungshinweise

- **Keine Anmeldung:** Im Quellcode ist kein Anmelde-, Registrierungs- oder Bezahlbereich erkennbar. Die Seite ist ohne Konto nutzbar.
- **Automatisch gespeicherte Daten:** Ob Theme-Auswahl, Code oder Chatverlauf lokal ges
