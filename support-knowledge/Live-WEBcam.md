<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-WEBcam -->
<!-- source-files: ["Live-WEBcam/index.html"] -->

# Live-WEBcam — Support-Dokumentation

**Website:** Live-WEBcam (Seitentitel im Code: „lamacOs — Live Kamera")
**Vermuteter Zweck:** Single-Page-Weboberfläche, über die eine Live-Webcam bzw. ein Kamera-Stream angezeigt und die zugehörige Einrichtungs- bzw. Verbindungsinformation (z. B. ein Zugangs- bzw. Stream-Code) eingegeben werden kann.
**Quellcode-Pfad:** `Live-WEBcam` (Datei: `Live-WEBcam/index.html`)
**Dokumentationsdatum:** 21.06.2025
**Grundlage:** Auszug aus `index.html` (HTML/CSS/JavaScript). Der Quellcode ist laut Hinweis unvollständig; alle nicht direkt belegbaren Angaben sind entsprechend gekennzeichnet.

---

## 1. Überblick

Die Seite besteht aus einer einzigen HTML-Datei mit eingebettetem CSS und JavaScript. Sie verwendet das Designsystem „lamacHub“ (Schriftart *Inter*, Akzentfarbe Orange `#ff7a00`) und liegt in einem Repository-Namen `Live-WEBcam`.

Bestätigte Bestandteile:

- Sticky-Navigationsleiste mit Logo-Bild, Titelzeile und einem **Theme-Umschalter** (Button oben rechts).
- Ein zentraler Inhaltsbereich mit mehreren wechselnden Abschnitten („Sektionen“), von denen immer nur einer sichtbar ist.
- Ein Videobereich mit eingebettetem `<video>`-Element in einer Karte.
- Ein hervorgehobener Kasten zur Anzeige eines Codes (`.code-display`, monospace, mit orangefarbenem Rahmen) mit einer Überschriftebene sowie einem erklärenden Text darüber.
- Ein Eingabefeld (zentriert, Großbuchstaben, Freizeichen) zur Eingabe eines Codes.
- Statusanzeige (`.status`) mit drei Zuständen: `connecting`, `connected`, `error`.
- Schaltflächen (`.btn` orange, `.btn-secondary` transparent) sowie einen `.control-buttons`-Bereich.
- Footer mit zentriertem Text.
- Ein fest positioniertes Chat-Widget „**lamacHub Kundenservice** – KI-gestützter Support“ unten rechts, mit Senden-Schaltfläche und Markdown-Darstellung.

**Im Quellcode nicht eindeutig erkennbar:** die konkreten Beschriftungen der Schaltflächen, der sichtbare Text der Code-Anzeige, die Logik hinter den Sektionenwechseln sowie die vollständige Fehlerbehebung. Der Quellcode wurde mitten im JavaScript gekürzt.

---

## 2. Voraussetzungen

- Moderner Browser mit JavaScript-Aktivierung.
- Eine Webcam bzw. ein bereitgestellter Kamera-Stream (die Quelle des Video-Streams ist im Ausschnitt **nicht eindeutig erkennbar**).
- Für den Support-Chat: Internetverbindung, da das Widget einen externen Dienst kontaktiert.
- Keine Anmeldung, kein Benutzerkonto im sichtbaren Bereich der Seite vorhanden.

---

## 3. Bedienung Schritt für Schritt

### 3.1 Seite öffnen und Grundlayout

1. `Live-WEBcam/index.html` im Browser öffnen.
2. Oben erscheint die Navigationsleiste mit Logo links, dem Produktnamen und rechts dem Theme-Umschalter.
3. Der zentrale Inhaltsbereich zeigt die jeweils aktive Sektion; alle anderen Sektionen sind ausgeblendet.

### 3.2 Theme hell/dunkel umschalten

1. Den runden Button oben rechts in der Navigationsleiste anklicken.
2. Hintergrund, Text- und Kartenfarben wechseln zwischen hell und dunkel; die Auswahl bleibt für die laufende Sitzung erhalten (Speicherung im Browser ist im Ausschnitt **nicht eindeutig erkennbar**).

### 3.3 Verbindung herstellen (Schrittfolge im Code belegt)

1. Den sichtbaren Code aus dem Kasten `.code-display` ablesen — er wird groß und in Monospace angezeigt.
2. Den Code in das Eingabefeld übernehmen (das Feld wandelt Eingaben automatisch in Großbuchstaben um).
3. Den Sendeknopf der Sektion (`.btn`) anklicken.
4. Die Statusanzeige wechselt optisch: `connecting` (bernsteinfarben), bei Erfolg `connected` (grün), bei Fehler `error` (rot, mit rotem linken Rand).
5. Im Videobereich wird das Livebild angezeigt.

> Die konkreten Beschriftungen der Schaltflächen sind im Ausschnitt nicht enthalten; bitte die auf der Seite sichtbaren Bezeichnungen verwenden.

### 3.4 Video- und Steuerbereich

- Die Videokarte zeigt das `<video>`-Element; es ist mindestens 200 px hoch und füllt die Kartenhöhe.
- Im Bereich `.control-buttons` liegen vertikal angeordnete Schaltflächen (unter anderem `.btn` und `.btn-secondary`). Welche Aktionen (z. B. Aufnahme, Screenshot, Verbindung trennen) dahinterliegen, ist im Ausschnitt **nicht eindeutig erkennbar**.

### 3.5 Support-Chat „lamacHub Kundenservice“

1. Unten rechts den grünen runden Button (mit Chat-Symbol) anklicken — er öffnet das Chat-Fenster („lamacHub Kundenservice“, Untertitel „KI-gestützter Support“).
2. Nachricht in das Feld „Nachricht schreiben“ eingeben (max. 1800 Zeichen, Pflichtfeld) und über den Pfeil-Knopf senden.
3. Die eigene Nachricht erscheint rechts in grüner Sprechblase; Antworten links in weißer Sprechblase, inkl. Markdown-Formatierung (Überschriften, Listen, Tabellen, Codeblöcke, Links).
4. Während der Antwort erscheint eine animierte „Tippen“-Anzeige.
5. Das Fenster über das „×“ oben rechts schließen.

---

## 4. Sichtbare Bereiche im Detail

| Bereich | Beschreibung | Verhalten |
|---|---|---|
| Navigationsleiste | Logo (Bild), Titeltext, Theme-Button | fixiert beim Scrollen; Glas-Effekt |
| Code-Anzeige | orangefarbener Rahmen, Monospace-Überschrift, erklärender Text | statisch |
| Eingabefeld | zentriert, uppercase, `letter-spacing`, Fokusrahmen orange | Pflicht für Code-Eingabe |
| Status | Textfeld mit orangefarbener linker Linie | `connecting` / `connected` / `error` |
| Videokarte | eingebettetes Video, schwarzer Hintergrund | zeigt Livebild |
| Steuer-Buttons | vertikale Button-Gruppe | Aktionen im Ausschnitt nicht benannt |
| Footer | zentrierter Text | statisch |
| Chat-Widget | fixiert unten rechts, separates Fenster | KI-gestützter Support |

**Responsive Verhalten (bestätigt):** Unter 768 px wird das Padding reduziert, die Button-Gruppe nimmt die volle Breite ein, die Code-Anzeige wird kleiner. Unter 480 px wird das Chat-Fenster fast bildschirmfüllend dargestellt.

**Barrierefreiheit (bestätigt):** ARIA-Labels für Chat-Button, Schließen-Button, Eingabefeld und Senden-Knopf; `aria-live="polite"` für den Nachrichtenbereich; `prefers-reduced-motion` wird respektiert (Animationen entfallen).

---

## 5. Typische Probleme und Fehlerbehebung

| Beobachtung | Mögliche Ursache (begründet) | Abhilfe |
|---|---|---|
| Code wird nicht angenommen | Das Feld verwandelt Eingaben in Großbuchstaben; Code darf Ziffern/Buchstaben enthalten | Code exakt übernehmen, ggf. Leerzeichen entfernen |
| Status bleibt auf „connecting“ | Verbindung zum Stream kommt nicht zustande | Seite neu laden, Code erneut eingeben, Browser neu starten |
| Status zeigt „error“ (roter Rand) | Verbindung fehlgeschlagen | Code prüfen, Kamera freigeben (Browser-Berechtigung), Streaming-Quelle prüfen |
| Videobild schwarz | Kein Stream-Datenfluss oder Kamera nicht freigegeben | Kamerazugriff im Browser erlauben, andere Anwendung auf der Kamera schließen |
| Chat antwortet nicht | Externer Dienst nicht erreichbar oder Netzwerk blockiert | Internetverbindung prüfen, Seite neu laden,Firewall-Regeln prüfen |
| Seite erscheint halb leer | Abschnitte wechseln per JavaScript; JavaScript blockiert | JavaScript-Einstellungen des Browsers prüfen |

---

## 6. Datenschutz- und Berechtigungshinweise

- Für die Kamera-Anzeige ist eine Browser-Berechtigung (Kamera/Mikrofon je nach Implementierung) erforderlich; dies wird im Browser abgefragt. Details der abgerufenen Streams sind im Ausschnitt **nicht eindeutig erkennbar**.
- Der Support-Chat überträgt eingegebene Nachrichten an einen externen, in der Konfiguration hinterlegten Dienst (Cloud-Worker-Endpunkt). Es wird **kein** API-Schlüssel im Klartext wiedergegeben; ein möglicher Geheimniswert im Quellcode wurde aus Sicherheitsgründen ausgelassen.
- Der Chat-Verlauf wird im Speicher der Seite geführt. Ob und wie lange Daten serverseitig gespeichert werden, ist **im Quellcode nicht eindeutig erkennbar**.
- Es werden keine personenbezogenen Daten, Passwörter oder Tokens in dieser Dokumentation wiedergegeben.
- Empfehlung: keine sensiblen Inhalte in den Support-Chat eingeben, da die Übermittlung an einen externen Dienst erfolgt.

---

## 7. FAQ

**1. Wofür dient der Code im orangefarbenen Kasten?**
Er wird vermutlich als Zugangs-, Sitzungs- oder Stream-Identifikator benötigt und in das Eingabefeld übernommen. Die genaue fachliche Bedeutung ist **im Quellcode nicht eindeutig erkennbar**.

**2. Kann ich die Kamera auch ohne Code nutzen?**
Nein. Der Ablauf zeigt, dass vor der Verbindung ein Code eingegeben wird; die Sektionen wechseln je nach Status.

**3. Wie schalte ich das dunkle Design um?**
Über den runden Button oben rechts in der Navigationsleiste.

**4. Warum kann ich das Chat-Fenster nicht schließen?**
Das Schließen erfolgt über das „×“ in der Kopfzeile des Fensters („Chat schließen“).

**5. Wie lang darf eine Chat-Nachricht sein?**
Maximal 1800 Zeichen; das Feld ist ein Pflichtfeld, die Eingabe wird nicht automatisch gesendet (Enter-Sendung ist im Ausschnitt **nicht eindeutig erkennbar**).

**6. Werden meine Daten an Dritte weitergegeben?**
Der Chat-Dialog wird an einen externen Dienst übergeben. Für die Kamera- bzw. Videodaten ist im Ausschnitt keine Weitergabe dokumentiert.

**7. Kann ich die Webcam-Auflösung ändern?**
Im Ausschnitt sind keine entsprechenden Einstellungen erkennbar.

**8. Wo finde ich den Quellcode?**
Im Repository-Pfad `Live-WEBcam`, zentral in `index.html` (HTML, CSS und JavaScript sind dort eingebettet).

---

## 8. Offene Punkte für die Redaktion

- Genaue Beschriftungen der Schaltflächen und der Code-Anzeige (im Ausschnitt nicht enthalten).
- Verhalten bei Abbruch/Trennen der Verbindung.
- Ob und wo der Theme-Zustand gespeichert wird.
- Textinhalt von Statusmeldungen und Footer.
- Lokalisierung: Die Seite ist auf `lang="de"` gesetzt, die Chat-Antworten werden jedoch serverseitig erzeugt (Sprache **nicht eindeutig erkennbar**).

---

*Hinweis: Der Quellcode enthält eine eingebettete Textdatei im RTF-Format, die beim Öffnen der Datei als Textblock erscheinen kann. Bei der Weiterarbeit sollte diese Datei aus dem HTML entfernt werden, damit die Seite fehlerfrei lädt.*
