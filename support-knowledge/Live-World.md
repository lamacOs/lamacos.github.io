<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-World -->
<!-- source-files: ["Live-World/index.html"] -->

# Support-Dokumentation: „Live-World“

**Website:** Live-World (Seitentitel laut Quellcode: „Live Welt“)
**Vermuteter Zweck:** Eine einfache, statische Dashboard-Seite, die Kennzahlen in Form von Karten darstellt und einen KI-gestützten Kundenservice-Chat (lamacHub) anbietet.
**Quellcode-Pfad:** `Live-World/index.html`
**Erstellt am:** 2025-01-01 *(Datum bitte auf den tatsächlichen Erstellungszeitpunkt anpassen)*

> **Wichtiger Hinweis vorab:** Der Quellcode wurde nur als **Auszug** bereitgestellt (die Datei ist gekürzt). Alle Angaben zu nicht vollständig sichtbaren Bereichen sind unten ausdrücklich als *„Im Quellcode nicht eindeutig erkennbar"* gekennzeichnet.

---

## 1. Auf einen Blick

| Aspekt | Befund |
|---|---|
| Seitenname | „Live Welt“ (Browser-Tab), Repository-/Projektname „Live-World“ |
| Technik | Eine einzelne HTML-Datei mit eingebettetem CSS und eingebettetem JavaScript |
| Navigation | Fixierte Kopfzeile mit Logo (Bild + Text) und einem Umschalt-Button |
| Hauptbereich | Responsive Kachel-Raster (`.dashboard`) mit Kennzahlen-Karten (`.card`) |
| Chat | „lamacHub Kundenservice“ als schwebendes Chat-Fenster unten rechts |
| Datenquelle | Ausgabe eines externen KI-Dienstes (Worker-Endpunkt im Skript hinterlegt) |
| Anmeldung/Berechtigungen | **Im Quellcode nicht eindeutig erkennbar** – es ist keine Anmelde- oder Rollenlogik sichtbar |
| Backend/Server | **Im Quellcode nicht eindeutig erkennbar** – keine eigene Serverlogik in der Datei |

---

## 2. Voraussetzungen

* Ein aktueller Browser (Chrome, Edge, Firefox, Safari) mit JavaScript aktiviert.
* Für die Darstellung der Schriftart „Inter“ wird eine Internetverbindung benötigt, da die Schrift über Google Fonts geladen wird. Fehlt die Verbindung, wird ersatzweise die Standardschrift des Browsers verwendet – die Seite bleibt funktionsfähig.
* Für den Chat-Dienst wird eine Internetverbindung zum externen KI-Endpunkt benötigt.
* Keine Installation, keine Anmeldung und keine Konfigurationsdatei sind im Auszug erkennbar.

---

## 3. Sichtbare Bereiche der Seite

### 3.1 Kopfzeile (Navigation)

Die Leiste liegt am oberen Seitenrand und bleibt beim Scrollen sichtbar (`position: sticky`).

Bestandteile:

1. **Logo-Bereich** – links. Er besteht aus einem Bild (ca. 32 × 32 px) und einem Textspan. Der Text ist fett gesetzt; laut Quellcode ist er bewusst schwarz eingefärbt.
2. **Umschalt-Button** – rechts. Er besitzt einen sichtbaren Rahmen und einen runden Rahmenradius (12 px). Die Beschriftung bzw. das Symbol ist im Auszug **nicht eindeutig erkennbar**, weil der zugehörige HTML-Teil abgeschnitten wurde.

**Vermutung (bestätigt durch CSS, nicht durch den HTML-Teil):** Der Button schaltet das in CSS definierte Theme `.dark` um, da die CSS-Variablen für hell (`--bg: #f5f6f8`) und dunkel (`--bg: #0b0f17`) hinterlegt sind. Die JavaScript-Logik dafür ist im Auszug nicht sichtbar.

### 3.2 Dashboard-Raster

* Ein zentrierter Bereich mit maximaler Breite von 1100 px und 30 px Innenabstand.
* Die Karten werden automatisch angeordnet: `repeat(auto-fit, minmax(220px, 1fr))` – je nach Fensterbreite passt eine oder mehrere Karten nebeneinander.
* Zwischen den Karten liegt ein Abstand von 22 px.
* **Inhalt der Karten:** Im Auszug sind nur die CSS-Klassen definiert:
  * `.card` – weiße (bzw. im dunklen Theme dunkelgraue) Fläche, 18 px Radius, 1 px Rahmen, zentrierter Text, leichte Anhebung beim Überfahren mit der Maus.
  * `.label` – kleine, graue Beschriftung (14 px).
  * `.number` – großer, oranger Zahlenwert (1,6 rem, fett).
* Die **konkreten Kennzahlen, ihre Werte und ihre Herkunft** sind im Quellcode-Auszug **nicht eindeutig erkennbar**.

### 3.3 lamacHub-Kundenservice-Chat

* **Öffnen:** runder grüner Button (60 × 60 px) mit dem Zeichen „💬“ festpositioniert rechts unten.
* **Fenster:** erscheint über der Seite (ca. 390 px breit, max. 570 px hoch), mit dunkelgrüner Kopfzeile.
* **Kopfzeile:** Titel „lamacHub Kundenservice“, Untertitel „KI-gestützter Support“, rechts ein Schließen-Button („×“).
* **Verlauf:** begrenzter, scrollbarer Bereich mit abwechselnden Sprechblasen (Bot: weiß; Nutzer: hellgrün).
* **Eingabe:** Feld mit dem Platzhalter „Nachricht schreiben …“, max. 1800 Zeichen, Pflichtfeld, kein Autoverlauf.
* **Senden:** runder grüner Button mit „➤“.
* **Startnachricht:** „Hallo! Wie kann ich dir weiterhelfen?“

---

## 4. Bedienung Schritt für Schritt

### 4.1 Dashboard ansehen

1. Website im Browser öffnen.
2. Die Kopfzeile bleibt beim Scrollen oben stehen.
3. Im Hauptbereich erscheinen die Kennzahlen-Karten; auf schmalen Bildschirmen stapeln sie sich untereinander.
4. Beim Überfahren mit der Maus hebt sich eine Karte um 3 px an.

### 4.2 Chat öffnen und eine Frage stellen

1. Unten rechts auf den grünen Button mit „💬“ klicken.
2. Das Fenster „lamacHub Kundenservice“ öffnet sich über dem Seiteninhalt.
3. Text in das Feld „Nachricht schreiben …“ eingeben (maximal 1800 Zeichen).
4. Senden über den Button „➤“ oder über die Eingabetaste im Textfeld.
5. Die eigene Nachricht erscheint rechtsbündig in hellgrüner Sprechblase.
6. Während die Antwort geladen wird, zeigt eine Statusanzeige mit drei Punkten „Kundenservice antwortet“.
7. Die Antwort erscheint linksbündig in weißer Sprechblase; der Verlauf scrollt automatisch ans Ende.
8. Um den Chat zu schließen, oben rechts im Fenster auf „×“ klicken. Der Verlauf bleibt beim erneuten Öffnen erhalten (die Variable `history` wird im Fenster beibehalten) – **sofern nicht an anderer Stelle zurückgesetzt**.
9. Nach dem Schließen öffnet der „💬“-Button das Fenster erneut.

### 4.3 Darstellung der Antworten

Der Chat rendert die Antworten als Markdown. Bestätigt unterstützt sind:

* Überschriften der Ebenen 1–4
* Fett, kursiv, Fett-Kursiv, durchgestrichen
* Aufzählungen und Nummerierungen
* Codeblöcke (``` … ```) und Inline-Code
* Tabellen (mit Kopf- und Trennzeile)
* Zitate, horizontale Linien, Absätze mit Zeilenumbrüchen
* Links: sowohl `[Text](URL)` als auch rein erkannte `http://`-/`https://`-Adressen; sie öffnen in einem neuen Tab

### 4.4 Light-/Dark-Design

* Im CSS sind zwei Farbschemata hinterlegt: ein helles Standardthema und ein dunkles Thema über die Klasse `.dark`.
* Wie der Umschalt-Button genau bedient wird, ist **im Quellcode nicht eindeutig erkennbar** (der zugehörige Script-Teil ist nicht im Auszug enthalten).

---

## 5. Eingaben und Ausgaben

**Eingaben**

* Freitext im Chat-Eingabefeld (max. 1800 Zeichen, kein Autoverlauf).
* Optional: Klick auf den Theme-Umschalter in der Kopfzeile (Funktion nicht eindeutig belegt).

**Ausgaben**

* Kennzahlenkarten mit Beschriftung (`.label`) und Zahl (`.number`) – Inhalt und Quelle der Werte nicht erkennbar.
* Chat-Antworten des KI-Dienstes im Markdown-Format.
* Typing-Status während der Wartezeit.

**Hinweis:** Das Eingabefeld speichert keine Vorschläge und sendet keine Vorschauen. Ob Texte lokal zwischengespeichert werden, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 6. Typische Probleme und Fehlerbehebung

| Beobachtung | Mögliche Ursache | Abhilfe |
|---|---|---|
| Chat-Fenster öffnet sich nicht | JavaScript blockiert oder Skript nicht geladen | Seite neu laden; Prüfen, ob JavaScript im Browser aktiviert ist; Werbung-/Tracking-Blocker für die Seite testweise deaktivieren |
| Keine Antwort auf eine Frage | Verbindung zum externen KI-Endpunkt gestört oder Endpunkt nicht erreichbar | Internetverbindung prüfen, Seite neu laden, erneut fragen |
| Senden-Button reagiert nicht | Eingabefeld leer (Pflichtfeld) | Text eingeben und erneut senden |
| Nachricht wird nicht gesendet | Zeichenobergrenze erreicht | Nachricht kürzen (max. 1800 Zeichen) |
| Seite wirkt „kaputt“ oder unlesbar | Layout-Teil im Auszug unvollständig | Seite neu laden; falls weiterhin fehlerhaft, Betreiber kontaktieren |
| Schriftart „Inter“ wird nicht verwendet | Google Fonts nicht erreichbar | Kein Fehler – die Seite nutzt automatisch eine Ersatzschrift |
| Dunkles Design aktiv, obwohl hell gewünscht | Zustand ggf. lokal gespeichert | Umschalt-Button betätigen; falls nicht vorhanden, Browserdaten für die Seite löschen und neu laden |

---

## 7. Datenschutz- und Berechtigungshinweise

* **Keine Anmeldung, keine Benutzerkonten, keine Rollenrechte:** Im Auszug ist keinerlei Authentifizierungs- oder Berechtigungslogik erkennbar. Die Seite wirkt für jeden Besucher identisch.
* **Datenübermittlung:** Der Chat sendet eingegebene Texte an einen externen KI-Dienst (Worker-Endpunkt). Der genaue Anbieter, dessen Auftragsverarbeitung und Speicherdauer sind **im Quellcode nicht eindeutig erkennbar**. Es wird daher empfohlen, **keine personenbezogenen Daten, Geheimnisse, Zugangsdaten oder vertraulichen Informationen** in den Chat zu schreiben.
* **Transparenz:** Im Chat-Verlauf wird der Kontext der Unterhaltung für Folgeantworten verwendet; der Umfang dieser Übermittlung ist im Auszug nicht vollständig dokumentiert.
* **Externe Ressourcen:** Es werden Google Fonts und der KI-Endpunkt von externen Servern geladen. Es findet sich im Auszug kein Hinweis auf Cookies, Tracking, Analytics oder Datenschutzerklärung.
* **Sicherheit der Darstellung:** Antworten werden HTML-escaped verarbeitet; Links werden nur für `http`/`https` zugelassen und öffnen mit `rel="noopener noreferrer"` in einem neuen Tab. Das reduziert das Risiko, dass eine KI-Antwort Skripte oder unerwünschte Schemata einschleust.
* **Im Quellcode wurde ein möglicher Konfigurations-/Geheimniswert erkannt**; dieser wird aus Sicherheitsgründen hier nicht wiedergegeben.
* Eine Datenschutzerklärung, Impressum oder Cookie-Banner sind **im Auszug nicht vorhanden**.

---

## 8. FAQ

**Was zeigt die Seite?**
Ein Kennzahlen-Dashboard mit mehreren Karten. Welche Kennzahlen und Werte tatsächlich angezeigt werden, ist aus dem gekürzten Quellcode nicht ersichtlich.

**Wofür steht „Live-World“?**
Der Name deutet auf ein Echtzeit-/Live-Überwachungs-Dashboard hin. Ein Live-Ticker, eine automatische Aktualisierung oder eine Datenanbindung sind im Auszug **nicht eindeutig erkennbar**.

**Kann ich die Werte aktualisieren?**
Eine Aktualisierungsfunktion (Button, Auto-Reload, WebSocket) ist im Auszug nicht erkennbar.

**Was ist der Unterschied zwischen Bot- und Nutzerblase?**
Die Nutzerblase (hellgrün, rechts) zeigt Ihre Eingabe. Die Bot-Blase (weiß, links) zeigt die Antwort des KI-Supports.

**Wie werden Links in Antworten behandelt?**
Nur `http`- und `https`-Adressen werden verlinkt; sie öffnen in einem neuen Tab. Andere Schemata werden nicht erzeugt.

**Bleibt mein Chat-Verlauf erhalten?**
Solange die Seite nicht neu geladen wird, ja. Nach einem Neuladen startet der Chat mit der Begrüßung „Hallo! Wie kann ich dir weiterhelfen?“.

**Gibt es eine mobile Ansicht?**
Ja. Unter 480 px Breite wird das Chat-Fenster auf fast die volle Bildschirmbreite vergrößert und der Chat-Button näher an den unteren Rand gesetzt. Das Dashboard-Raster stapelt die Karten automatisch.

**Kann ich das Theme wechseln?**
Im CSS existiert ein dunkles Farbschema (Klasse `.dark`). Wie es aktiviert wird, ist im Auszug nicht erkennbar – der sichtbare Umschalt-Button in der Kopfzeile ist die naheliegende Stelle.

**Was passiert bei sehr langen Nachrichten?**
Der Verlauf ist scrollbar und scrollt nach jeder Nachricht automatisch nach unten; Codeblöcke und Tabellen können horizontal gescrollt werden.

---

## 9. Offene Punkte für den Betreiber (nicht aus dem Auszug klärbar)

1. Inhalt und Aktualisierung der Kennzahlen-Karten.
2. Funktion und Beschriftung des Buttons in der Kopfzeile sowie die Implementierung des Dark Themes.
3. Vollständiger Ablauf des Chat-Versands (Anfrageformat, Fehlerbehandlung, Timeouts) – der JavaScript-Teil ist abgeschnitten.
4. Betreiber, Zweck und Datenschutzbedingungen
