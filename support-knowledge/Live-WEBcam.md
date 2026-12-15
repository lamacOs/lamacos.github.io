<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-WEBcam -->
<!-- source-files: ["Live-WEBcam/index.html"] -->

# Live-WEBcam — Support-Dokumentation

**Website:** Live-WEBcam (Seitentitel im Quellcode: „lamacOs — Live Kamera")
**Vermuteter Zweck:** Eine Single-Page-Webanwendung, über die eine Live-Kamera (Webcam) angezeigt und mit einem von einer Webcam-Quelle vorgegebenen Verbindungscode verbunden wird. Zusätzlich ist ein KI-gestützter Kundenservice-Chat („lamacHub Kundenservice") fest in die Seite integriert.
**Quellcode-Pfad:** `Live-WEBcam/index.html`
**Datum der Erstellung:** [Datum bei Veröffentlichung eintragen — im Auszug nicht hinterlegt]

> **Wichtiger Hinweis zur Quellenlage:** Der Quellcode-Auszug ist unvollständig. Sichtbar sind vollständig der HTML-`<head>`-Bereich (CSS) sowie ein eingebetteter Chat-Widget-Block mit teilweise lesbarem JavaScript. Der eigentliche `<body>`-Inhalt der Seite (Überschriften, Buttons, Formulare) ist im Auszug **nicht enthalten**. Alle Aussagen zu diesen Bereichen sind daher als „begründete Vermutung" gekennzeichnet.

---

## 1. Überblick

Die Seite besteht aus zwei voneinander unabhängigen Teilen:

| Bereich | Status im Quellcode |
|---|---|
| Kamera-Oberfläche (Navigation, Video, Code-Eingabe, Statusanzeige, Steuerbuttons, Footer) | Nur über CSS-Klassen und Titelangaben ableitbar — Markup **nicht** im Auszug sichtbar |
| KI-Kundenservice-Chat (fixiert unten rechts) | Vollständig bestätigt (HTML, CSS, JS) |

### Technische Eckdaten (bestätigt)

- Reines statisches HTML-Dokument mit eingebettetem CSS und eingebettetem JavaScript — kein Build-Schritt, kein Framework erkennbar.
- Sprache des Dokuments: `lang="de"`.
- Responsives Layout mit Breakpoint bei **768 px**; das Chatfenster hat eine eigene Anpassung bei **480 px**.
- Externe Schriftart: **Inter** von Google Fonts (Weights 400–800). Wird die Schrift nicht geladen, greift eine sans-serif-Ersatzschrift.
- Farb-System über CSS-Custom-Properties mit hellem Standard-Design und einem dunklen Design (`[data-theme="dark"]`), umschaltbar über einen Button mit der Beschriftung „🌙".
- Akzentfarbe: Orange (`#ff7a00`).

---

## 2. Voraussetzungen

### Technisch
- Ein aktueller Browser mit Unterstützung für HTML5-Video und WebRTC (Chrome, Edge, Firefox, Safari — Stand: gängige Versionen).
- Für die Kamera-Anbindung wird sehr wahrscheinlich ein Browser-API-Zugriff benötigt (`getUserMedia`, WebRTC oder eine eingebettete WebRTC-Ansicht). **Im Quellcode-Auszug nicht eindeutig erkennbar**, welche Variante umgesetzt ist.
- Eine erreichbare Webcam-Quelle, deren Verbindungs- bzw. Sitzungscode eingegeben werden muss (siehe Abschnitt 4).

### Rechtlich / organisatorisch
- Für die Übertragung eines Live-Bildes ist eine entsprechende Einwilligung der abgebildeten Person erforderlich. Ob die Seite eine solche Einwilligung abfragt, ist **im Quellcode nicht eindeutig erkennbar**.
- Es ist **kein Anmeldebereich, keine Benutzerverwaltung und keine Session-/Berechtigungslogik** im sichtbaren Quellcode vorhanden.

---

## 3. Sichtbare Bereiche der Seite

### 3.1 Navigationsleiste (Kopfzeile) — bestätigt

- Positioniert sich beim Scrollen am oberen Bildschirmrand (`position: sticky`), mit leicht milchigem, halbtransparentem Hintergrund und Weichzeichner-Effekt.
- **Links:** rundes 36 × 36 px großes Logo (Bild) neben dem fett gesetzten Seitentitel in 16 px.
- **Rechts:** die Umschaltfläche **„🌙"** für den Dark Mode.
- Inhaltsbereich auf max. 1200 px begrenzt, Innenabstand 24 px (16 px unter 768 px).

### 3.2 Hauptbereich — begründete Vermutung

Aus dem CSS lässt sich ein zentrierter, einspaltiger Inhaltsbereich ableiten (`max-width: 1200px`, vertikal zentriert, `min-height` = Bildschirmhöhe minus 80 px). Es existiert ein Mechanismus, bei dem mehrere Abschnitte (`section`) existieren, von denen jeweils genau einer über die Klasse `active` sichtbar geschaltet wird; nicht aktive Abschnitte sind per `display: none` ausgeblendet. Beim Wechseln wird eine kurze Einblend-Animation (Fade + 10 px Versatz) ausgeführt.

**Im Quellcode-Auszug nicht erkennbar:** wie viele Abschnitte es gibt, welche Überschriften sie tragen und welcher Abschnitt beim Laden aktiv ist.

### 3.3 Video-Karte — begründete Vermutung

- Ein `<video>`-Element in einer Karte mit weißem bzw. dunkelgrauem Hintergrund, abgerundeten Ecken (16 px) und Schlagschatten; darunter bzw. darüber sind 32 px Abstand zwischen den Elementen.
- Das Video füllt die Breite der Karte, hat eine Mindesthöhe von 200 px und einen schwarzen Hintergrund, solange kein Bild läuft.

### 3.4 Code-Anzeige — begründete Vermutung

- Ein hervorgehobenes Kasten-Element (`.code-display`) mit orangefarbenem Verlaufshintergrund, 2 px orangefarbenem Rahmen und zentriertem Text.
- Darin: eine kleinere graue Zeile (`.code-display p`) und darunter eine große, in Monospace gesetzte Überschrift mit 3 px Sperrung (`.code-display h2`) — das ist die Anzeige des Verbindungs-/Sitzungscodes.

### 3.5 Eingabefeld — begründete Vermutung

- Ein textförmiges Eingabefeld mit 16 px Innenabstand, 12 px Eckenradius, zentriertem Text, Großbuchstaben (`text-transform: uppercase`), 2 px Buchstabenabstand und fettem Zeichensatz.
- Fokuszustand: orangerahmen plus orange-durchscheinender Ring.
- Der Feldtyp ist im Auszug nicht sichtbar (vermutlich `text`).

### 3.6 Statusanzeige — begründete Vermutung

Ein Statusbereich (`.status`) mit grauer Schrift, Innenabstand 12 px, orangefarbenem 3 px linken Rand und linksbündigem Text. Es existieren drei definierte Zustände:

| Klasse | Farbe | Bedeutung (aus dem Code ableitbar) |
|---|---|---|
| `status` (Standard) | grau | neutraler Ausgangszustand |
| `status connecting` | bernstein/orange | Verbindung wird aufgebaut |
| `status connected` | grün | Verbindung erfolgreich |
| `status error` | rot, roter Rand | Fehlerfall |

### 3.7 Steuerbuttons — begründete Vermutung

- `.control-buttons`: vertikal angeordnete Schaltflächen über die volle Breite, 12 px Abstand.
- `.btn`: orange Vollflächenschaltfläche mit weißer Schrift, 16 px × 32 px Innenabstand, 12 px Eckenradius, Schatten beim Überfahren.
- `.btn-secondary`: transparente Variante mit Rahmen in Textfarbe.
- Deaktivierter Zustand (`:disabled`) reduziert die Deckkraft auf 60 % und entfernt Hover-Effekte — d. h. während eines laufenden Vorgangs (z. B. Verbindungsaufbau) werden Buttons gesperrt.

### 3.8 Fußbereich — begründete Vermutung

Ein `footer` mit Karte-Hintergrund, Oberkante als Linie, 24 px Innenabstand, zentriertem Text in 0,85 rem und gedämpfter Schriftfarbe. **Der konkrete Textinhalt ist im Auszug nicht sichtbar.**

### 3.9 KI-Kundenservice-Chat — bestätigt

Fest am rechten unteren Bildschirmrand positioniert, unabhängig vom Seiteninhalt:

- **Öffnen:** runder grüner Button (60 × 60 px) mit einem Icon, `aria-label` „Kundensupport öffnen".
- **Fenster:** max. 390 px breit bzw. `100vw − 32 px`, max. 570 px hoch bzw. `100dvh − 125 px`, Mindesthöhe 300 px; unten rechts, 96 px über dem unteren Rand (Mobil: 8 px / 86 px).
- **Kopfzeile:** grüne Leiste mit „**lamacHub Kundenservice**" und dem Untertitel „KI-gestützter Support"; rechts ein Schließ-Button „✕" (`aria-label` „Chat schließen").
- **Nachrichtenbereich:** scrollbar, mit Begrüßung „Hallo! Wie kann ich dir weiterhelfen?"; Bot-Nachrichten weiß, eigene Nachrichten hellgrün.
- **Eingabezeile:** rundes Eingabefeld mit Platzhalter „Nachricht schreiben …", maximal **1800 Zeichen**; daneben ein runder Senden-Button „➤".

---

## 4. Bedienung — Schritt für Schritt

> Die Schritte 1–5 beruhen auf den im CSS angelegten Bedienelementen. Die **tatsächlichen Beschriftungen** der Schaltflächen sind im Quellcode-Auszug nicht enthalten. Bitte ergänzen Sie sie anhand des vollständigen `<body>`-Markups, bevor Sie diese Anleitung veröffentlichen.

### 4.1 Verbindung zur Live-Kamera herstellen (begründete Vermutung)

1. Seite „Live-WEBcam" im Browser öffnen.
2. Im Startabschnitt den angezeigten **Verbindungscode** ablesen — er steht im orangefarbenen Kasten (`.code-display`) in großer Monospace-Schrift.
3. Den Code in das Eingabefeld unterhalb des Kastens eintragen. Die Anzeige wird automatisch in Großbuchstaben umgewandelt; die Eingabe wird zentriert dargestellt.
4. Die Schaltfläche zum Bestätigen/Verbinden betätigen. Während des Vorgangs ist die Schaltfläche deaktiviert (durchscheinender).
5. Die Statusanzeige beobachten: Sie wechselt von „connecting" (bernstein) über „connected" (grün) oder zeigt bei einem Problem „error" (rot).

### 4.2 Live-Bild steuern (begründete Vermutung)

1. Nach erfolgreicher Verbindung wird im Video-Kartenbereich das Live-Bild angezeigt.
2. Über die Steuerbuttons (unterhalb bzw. neben der Video-Karte) lassen sich vermutlich Funktionen wie Aufnehmen, Screenshot oder Verbindungsabbruch auslösen. **Welche Buttons es genau gibt, ist im Quellcode-Auszug nicht eindeutig erkennbar.**
3. Einstellungen wie Dark Mode werden über die Schaltfläche **„🌙"** in der Navigationsleiste vorgenommen; die Auswahl wird über das `data-theme`-Attribut am Wurzelelement gespeichert.

### 4.3 Kundenservice-Chat nutzen (bestätigt)

1. Klick auf den grünen runden Button unten rechts → das Chatfenster öffnet sich mit einer Einblend-Animation.
2. Nachricht in das Eingabefeld „Nachricht schreiben …" tippen (max. 1800 Zeichen, `autocomplete` ist deaktiviert, das Feld ist Pflichtfeld).
3. Senden über den Button „➤" oder über die Eingabetaste (Absenden erfolgt beim Absenden des Formulars).
4. Während die Antwort erzeugt wird, zeigt der Bot eine animierte Tipp-Anzeige (drei Punkte); der Senden-Button ist in dieser Zeit de
