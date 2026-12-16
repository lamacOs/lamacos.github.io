<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-WEBcam -->
<!-- source-files: ["Live-WEBcam/index.html"] -->

# Live-WEBcam — Support-Dokumentation

**Website:** Live-WEBcam (Seitentitel laut Quellcode: „lamacOs — Live Kamera")
**Vermuteter Zweck:** Eine browserbasierte Live-Kamera-Seite, über die eine (mobil-) Kamera als Webcam-Stream auf einem anderen Gerät angezeigt wird. Die Seite stellt dafür eine Eingabe für einen Verbindungs-/Kopplungscode bereit und zeigt Statusmeldungen zum Verbindungsaufbau. Zusätzlich ist ein KI-gestützter Kundensupport-Chat integriert.
**Repository-Pfad:** `Live-WEBcam`
**Erstellt am:** 2026-06-11 (Ableitung aus dem bereitgestellten Quellcode-Auszug)

> **Wichtiger Hinweis zur Quellcode-Lage:** Der Quellcode-Auszug ist ausdrücklich als unvollständig gekennzeichnet und enthält zudem einen eingebetteten RTF-Block, der den HTML-Teil der Seite (Body, Skripte der Kamerasteuerung) enthält. Nicht alle im Code erkennbaren Elemente sind im Ausszug vollständig lesbar. Aussagen, die über die bestätigten Elemente hinausgehen, sind entsprechend gekennzeichnet.

---

## 1. Überblick

Die Seite besteht aus mehreren sichtbaren Bereichen:

| Bereich | Zweck | Im Quellcode bestätigt |
|---|---|---|
| Navigationsleiste (oben, fixiert) | Logo, Seitentitel, Umschalter für helle/dunkle Darstellung | Ja |
| Start-/Auswahlbereich | Überschrift und Schaltflächen-Gruppe zur Auswahl einer Aktion | Ja (Struktur bestätigt, Beschriftungen nicht im Ausszug) |
| Verbindungs-/Code-Bereich | Anzeige eines Codes in großer Schreibschrift, Eingabefeld für einen Code, Statusanzeige | Ja |
| Videobereich | Videokarte mit eingebettetem `<video>`-Element (Vorschau/Stream) | Ja |
| Steuerungs-Schaltflächen | Gruppe von Schaltflächen unterhalb des Videos | Ja (Beschriftungen nicht im Ausszug) |
| Footer | Zentrierter Hinweistext am Seitenende | Ja (Text nicht im Ausszug) |
| KI-Support-Chat | Schwebender Button unten rechts, Chatfenster mit Verlauf und Eingabefeld | Ja |
| Lamac-Logo-Bild (`navbar-logo`) | Bildelement 36×36 px | Ja (Bildquelle nicht im Ausszug) |

---

## 2. Voraussetzungen

Bestätigt aus dem Quellcode:

- Ein moderner Browser mit Unterstützung für CSS Custom Properties, Flexbox und `dvh`-Einheiten (Chrome/Edge/Safari/Firefox aktuelle Generation).
- JavaScript muss aktiviert sein, sonst bleibt die Seite in der Startansicht ohne Funktion.
- Für den Live-Stream wird ein `<video>`-Element verwendet. Ob und wie eine Kamera per WebRTC (`getUserMedia`), WebSocket oder sonstigem Verfahren angebunden wird, ist **im Quellcode-Auszug nicht eindeutig erkennbar**, da das zugehörige Skript nicht vollständig vorliegt.
- Der Support-Chat benötigt eine Internetverbindung, da er Anfragen an einen externen Dienst sendet.
- Die Schriftart „Inter“ wird von Google Fonts geladen; ohne Internetverbindung fällt die Seite auf eine generische Sans-Serif-Schrift zurück. Das ändert die Funktion nicht.

---

## 3. Bedienung Schritt für Schritt

### 3.1 Navigation und Darstellung

1. Öffnen Sie die Seite im Browser.
2. Oben befindet sich eine sticky Navigationsleiste: links ein Logo und der Titel, rechts die Schaltfläche zum Umschalten der Darstellung.
3. Klicken Sie auf die Schaltfläche in der Navigationsleiste, um zwischen heller und dunkler Darstellung zu wechseln. Der Zustand wird über das Attribut `data-theme` am Wurzelelement gesteuert und wirkt auf Hintergrund, Text, Karten und Rahmen.

> **Vermutung:** Ob die gewählte Darstellung dauerhaft gespeichert wird (z. B. im `localStorage`), ist im Ausszug **nicht eindeutig erkennbar**.

### 3.2 Verbindungscode eingeben

1. Im Verbindungsbereich wird ein großer Code angezeigt (monospace, Großbuchstaben, in orangefarbenem Rahmen). Er dient vermutlich als Kopplungscode für ein externes Gerät oder einen zweiten Browser.
2. Tippen Sie den erhaltenen Code in das Eingabefeld. Das Feld:
   - wandelt Eingaben automatisch in Großbuchstaben um (`text-transform: uppercase`),
   - erlaubt maximal 180 Zeichen? *(Nein — das Chat-Eingabefeld hat `maxlength="1800"`; für das Code-Eingabefeld ist im Ausszug kein `maxlength` ersichtlich, das ist **nicht eindeutig erkennbar**),*
   - zeigt beim Fokussieren einen orangefarbenen Rand.
3. Bestätigen Sie die Eingabe (Formular oder Schaltfläche). Der genaue Auslöser ist **im Ausszug nicht eindeutig erkennbar**.

### 3.3 Statusanzeige beobachten

Unterhalb des Eingabefelds befindet sich ein Statusbereich. Abhängig vom Verbindungszustand wechselt er seine Farbe:

| Statusklasse | Farbe | Bedeutung (abgeleitet aus CSS) |
|---|---|---|
| `.status` (Standard) | gedämpftes Grau | neutraler Hinweis |
| `.status.connecting` | Bernstein/Gelb | Verbindung wird hergestellt |
| `.status.connected` | Grün | Verbindung erfolgreich |
| `.status.error` | Rot | Fehlerfall |

Der konkrete Statustext ist im Ausszug nicht enthalten.

### 3.4 Video ansehen

1. Nach erfolgreicher Verbindung wird im Videobereich das Bild in einer Karte mit schwarzem Hintergrund angezeigt.
2. Das `<video>`-Element füllt die Breite der Karte und besitzt eine Mindesthöhe von 200 px, sodass der Bereich auch ohne laufenden Stream als schwarze Fläche sichtbar bleibt.

### 3.5 Steuerung nutzen

Unterhalb des Videos liegt eine senkrecht angeordnete Gruppe von Schaltflächen (`.control-buttons`). Die Beschriftungen und Funktionen sind **im Quellcode-Auszug nicht eindeutig erkennbar**.

### 3.6 KI-Support-Chat nutzen

1. Unten rechts befindet sich ein runder grüner Button („💬 2"). Ein roter Zähler mit der Zahl **2** ist sichtbar — er deutet auf zwei ungelesene oder offene Hinweise hin; die genaue Semantik ist **nicht eindeutig erkennbar**.
2. Klicken Sie auf den Button, um das Chatfenster „lamacHub Kundenservice“ zu öffnen. Das Fenster erscheint rechts unten, ca. 390 px breit.
3. Im Fenster finden Sie:
   - eine Kopfzeile „lamacHub Kundenservice / KI-gestützter Support“ und ein Schließen-Symbol „✕“,
   - den Nachrichtenverlauf mit der Begrüßung „Hallo! Wie kann ich dir weiterhelfen?“,
   - ein Eingabefeld „Nachricht schreiben …“ mit Senden-Schaltfläche „➤“.
4. Schreiben Sie Ihre Frage in das Eingabefeld (maximal 1800 Zeichen) und senden Sie sie ab. Ihre Nachricht erscheint rechts in grüner Sprechblase.
5. Während die Antwort erzeugt wird, zeigt eine animierte Tipp-Anzeige (drei punkte) den Status an.
6. Antworten werden als Markdown formatiert dargestellt (Überschriften, Listen, Tabellen, Codeblöcke, Zitate, Links). Der Linktext wird in HTML umgewandelt; die Quelle vermerkt, dass HTML zuvor escaped wird.
7. Zum Schließen klicken Sie auf „✕“ oben rechts im Chatfenster.

> **Datenschutzhinweis:** Der Chat sendet Ihre eingegebenen Nachrichten an einen externen, auf einer Cloud-Worker-Domain gehosteten Dienst. Eine konkrete Serveradresse wird hier bewusst nicht wiedergegeben. Ob und wie die Gesprächsdaten gespeichert werden, ist **im Quellcode nicht eindeutig erkennbar**. Geben Sie daher keine Passwörter, Schlüssel oder personenbezogenen Daten in den Chat ein.

---

## 4. Eingaben und Ausgaben

### 4.1 Eingabefelder

| Feld | Typ | Sichtbare Beschriftung | Bestätigte Eigenschaften |
|---|---|---|---|
| Code-Eingabe | Textfeld | keine im Ausszug | zentriert, Großbuchstaben, Buchstabenabstand, fokussierbar mit orangefarbener Umrandung |
| Chat-Eingabe | Textfeld | „Nachricht schreiben …“ | `maxlength="1800"`, Pflichtfeld, Autocomplete aus, aria-Beschriftung „Deine Nachricht“ |

### 4.2 Ausgaben

- **Videobild** im Videobereich.
- **Statuszeile** mit Zustandsfarbe.
- **Angezeigter Kopplungscode** in großer Schreibschrift.
- **Chatantworten** mit Markdown-Formatierung und laufender Tipp-Anzeige.

### 4.3 Verhalten der Schaltflächen

- Hauptaktionen (`.btn`) sind orange, weiß beschriftet, mit Schatteneffekt beim Überfahren.
- Sekundäraktionen (`.btn-secondary`) sind transparent mit Rahmen.
- Deaktivierte Schaltflächen (`:disabled`) werden transparenter dargestellt und der Cursor wechselt auf „nicht erlaubt“.

---

## 5. Gestaltung und Anpassung

Die Seite verwendet CSS-Variablen für die Farbgestaltung. Zentraler Akzent ist Orange (`--accent`); helle und dunkle Variante definieren je eigene Werte für Hintergrund, Text, Karten und Rahmen.

Anpassbare Punkte (ohne Quellcode-Änderung, z. B. über den Browser-Inspektor):

| Variable | Wirkung |
|---|---|
| `--accent` | Akzentfarbe für Überschriften, Fokusrahmen, Code-Rahmen, Statusbalken |
| `--bg`, `--text`, `--muted` | Grundfarben der Seite |
| `--card-bg`, `--border` | Hintergrund und Rahmen von Karten, Eingabefeldern, Footer |

---

## 6. Typische Probleme und Fehlerbehebung

| Symptom | Mögliche Ursache | Abhilfe |
|---|---|---|
| Seite lädt, aber die Kamera zeigt nur ein schwarzes Feld | Kein Stream verbunden oder Browser blockiert den Kamerazugriff | Prüfen, ob der Status „verbunden“ anzeigt; im Browser die Kameraberechtigung erlauben; Seite neu laden |
| Der Verbindungscode wird nicht angenommen | Falscher oder zu alter Code | Code erneut vom Gegensteck erzeugen lassen und exakt eingeben; Tippfehler bei „0/O“ und „1/I“ beachten (Eingabe wird automatisch großgeschrieben) |
| Status bleibt dauerhaft gelb (Verbindung wird hergestellt) | Verbindung kommt nicht zustande | Netzwerkverbindung prüfen, Browser neu starten, andere Kameraauswahl prüfen |
| Status wird rot | Verbindung fehlgeschlagen | Erneut verbinden; anderes Gerät/Netzwerk testen; Hinweis: genaue Fehlerursache **im Quellcode nicht eindeutig erkennbar** |
| Chat antwortet nicht | Worker-Dienst nicht erreichbar oder Nachricht länger als zulässig | Internetverbindung prüfen, Fenster schließen und erneut öffnen, Text kürzen |
| Chatfenster verdeckt Inhalte | Fenster ist fixiert positioniert | Fenster schließen; auf sehr kleinen Bildschirmen ragt es fast über die ganze Höhe |
| Keine Umschaltung hell/dunkel | Lokale Einstellung blockiert | Andere Darstellungen über „Einstellungen → Darstellung“ wählen |
| Seite sieht ohne „Inter“-Schrift aus | Google Fonts nicht erreichbar | Funktionell unproblematisch; nur Schriftbild weicht ab |

---

## 7. Datenschutz, Berechtigungen und Sicherheit

- **Kameraberechtigung:** Die Live-Funktion setzt einen Zugriff auf die Kamera des Geräts voraus. Die entsprechende Browsermeldung ist zu bestätigen. Ohne Zustimmung bleiben Live-Funktion und Status nutzlos.
- **Support-Chat:** Nachrichten verlassen das Gerät und werden an einen externen KI-Dienst übertragen. Es wird keine Anmeldung, kein Konto und keine Speicherung im Browser ersetzt (keine Anmelde-/Registrierungslogik im Quellcode erkennbar).
- **Lokale Speicherung:** Ob Theme-Einstellung oder Code lokal gespeichert werden, ist **nicht eindeutig erkennbar**.
- **Hinweis:** Im eingebetteten Chat-Code ist eine externe Worker-Endpunktadresse hinterlegt. Sie wird hier aus Sicherheitsgründen nicht wiedergegeben. Es wurden keine API-Schlüssel, Tokens oder Passwörter im sichtbaren Material gefunden.
- **Barrierefreiheit:** Der Chat nutzt `aria-live`, `aria-hidden`, `aria-label` sowie reduzierte Bewegung (`prefers-reduced-motion`). Der Video- und Statusbereich verfügt über keine im Ausszug erkennbare ausführliche ARIA-Beschreibung.

---

## 8. FAQ

**F: Wofür genau dient der angezeigte Code?**
A: Er wird vermutlich als Kopplungscode zwischen Kamera-Gerät und anzeigendem Client verwendet. Das genaue Protokoll ist **im Quellcode-Auszug nicht eindeutig erkennbar**.

**F: Muss ich die Kamera über einen Link oder Code mit einem zweiten Gerät verbinden?**
A: Der Eingabebereich legt nahe, dass ein Code eingegeben wird. Ein vollständiger Ablauf über mehrere Geräte ist im Ausszug nicht lesbar.

**F: Kann ich den Chat auch nutzen, wenn keine Kamera verbunden ist?**
A: Ja. Der Chat ist ein davon unabhängiges, fest positioniertes Element und steht auf allen Ansichten zur Verfügung.

**F: Wird meine Konversation gespeichert?**
A: Der Code führt eine Chat-Historie im Speicher des Browser-Tabs (begrenzt auf die laufende Sitzung). Eine dauerhafte Speicherung ist **nicht eindeutig erkennbar**.

**F: Gibt es Benutzerkonten oder Anmeldung?**
A: Im Quellcode sind keine Anmelde-, Registrierungs- oder Nutzerverwaltungsfunktionen erkennbar.

**F: Funktioniert die Seite auf dem Handy?**
A: Es gibt eine eigene Layoutregel für Bildschirme bis 768 px
