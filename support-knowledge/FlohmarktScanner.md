<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: FlohmarktScanner -->
<!-- source-files: ["FlohmarktScanner/index.html"] -->

# Support-Dokumentation – FlohmarktScanner

**Website:** FlohmarktScanner
**Vermuteter Zweck:** Eine Website zum Auffinden von Flohmarkt-Stellen bzw. Second-Hand-Angeboten. Der konkrete Funktionsumfang des Angebots ist im vorliegenden Quellcode **nicht eindeutig erkennbar** – der einzige vorliegende Quellcodeausschnitt zeigt ausschließlich die eingebettete Kundensupport-Chat-Komponente.
**Quellcode-Pfad:** `FlohmarktScanner/index.html`
**Datum der Erstellung:** aktueller Dokumentationslauf (genaues Datum nicht Teil des Quellcodes)

> **Wichtiger Hinweis vorab:** Der bereitgestellte Quellcode ist ausdrücklich als „gekürzt“ gekennzeichnet. Die folgenden Beschreibungen stützen sich ausschließlich auf den tatsächlich sichtbaren Code. Alle Aussagen, die über den Chat-Widget hinausgehen, sind als Vermutung gekennzeichnet.

---

## 1. Bestätigte Inhalte vs. Vermutungen

### 1.1 Bestätigt durch den Quellcode

- Eine fest positionierte, runde Schaltfläche mit einem **Chat-Symbol (💬)** unten rechts auf der Seite.
- Ein aufklappbares Chat-Fenster mit der Kopfzeile **„lamacHub Kundenservice“** und dem Untertitel **„KI-gestützter Support“**.
- Ein Chat-Verlauf mit Begrüßungsnachricht: **„Hallo! Wie kann ich dir weiterhelfen?“**
- Ein Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“** (maximal 1800 Zeichen) sowie eine Schaltfläche zum **Absenden** (Papierflügel-Symbol).
- Eine Schaltfläche **„✗“** zum Schließen des Fensters.
- Anbindung an einen externen KI-Dienst über eine hinterlegte Worker-Adresse (die Adresse selbst wird hier aus Sicherheitsgründen nicht wiedergegeben).
- Markdown-Ausgabe der Antworten mit Überschriften, Listen, Tabellen, Codeblöcken, Links, Fett/Kursiv/Durchgestrichen.
- Automatisches Scrollen zum neuesten Eintrag, Tipp-Animation während die Antwort erstellt wird.

### 1.2 Vermutungen (nicht im Quellcode bestätigt)

- dass die Seite selbst eine Flohmarkt-Suche, Filter, Trefferlisten oder Karten darstellt;
- dass eine Anmeldung, ein Benutzerkonto oder ein Bezahlvorgang existiert;
- dass der Chat-Backend-Dienst konkrete Fachinformationen zum Flohmarkt-Scanning bereithält (der Code enthält keine Fachlogik, nur die Weiterleitung an ein KI-Modell).

---

## 2. Aufbau der Seite

### 2.1 Kopf-/Meta-Bereich
Der Quellcode setzt:

- `lang="de"` – die Seite ist als deutschsprachig ausgezeichnet.
- `meta charset="UTF-8"` und `meta name="viewport" content="width=device-width, initial-scale=1.0"` – die Seite ist für mobile Geräte optimiert.
- Ein leerer `<style>`-Block im `<head>`.

### 2.2 Körperinhalt
Im `<body>` folgt unmittelbar der Support-Chat. **Der eigentliche Seiteninhalt der FlohmarktScanner-Seite ist im Ausschnitt nicht enthalten.**

> **Auffälligkeit im Quellcode (technischer Hinweis):** Direkt vor dem `<div id="lamac-ai">` steht ein Block, der wie eingebetteter **RTF-Text** aussieht (u. a. `{\rtf1\ansi\ansicpg1252...}` mit Papierformat-Angaben). Diese Daten sind im Browser kein gültiges HTML. Sie werden vom Browser vermutlich als Text bzw. als nicht ausführlicher Inhalt behandelt und können deshalb sichtbaren Text im Seitenbereich erzeugen. Ob dies beabsichtigt ist oder ein Übertragungsfehler beim Einfügen des Codes, ist im Quellcode nicht eindeutig erkennbar. Empfehlung: diesen Block entfernen bzw. den Inhalt sauber als HTML einfügen.

---

## 3. Der Kundensupport-Chat (Hauptbestandteil)

### 3.1 Position und Verhalten der Chat-Schaltfläche
- Die Schaltfläche ist **fest** am rechten unteren Bildschirmrand positioniert (`position: fixed`), 60 × 60 Pixel, grün (#007e62), rund, mit Schatten.
- Bei Hover wird sie leicht vergrößert (`transform: scale(1.06)`).
- Auf Bildschirmen bis 480 Pixel Breite rückt sie auf 16 Pixel Abstand heran.
- Bei aktivierten Systemeinstellungen „Bewegung reduzieren“ wird die Übergangsanimation abgeschaltet.

### 3.2 Das Chat-Fenster
- Es öffnet sich über der Schaltfläche, mit 96 Pixel Abstand zum unteren Rand (mobil: 86 Pixel).
- Breite: maximal 390 Pixel, bzw. auf Mobilgeräten `100vw - 16px`.
- Höhe: maximal 570 Pixel, bzw. `100dvh - 125px` (mobil bis 620 Pixel), mindestens 300 Pixel.
- Der Hintergrund ist ein helles Beige, der Header ist dunkelgrün.
- Beim Öffnen läuft eine kurze Einblend-Animation (0,22 s).

### 3.3 Bedienung Schritt für Schritt

1. **Chat öffnen:** Klicken Sie auf die grüne, runde Schaltfläche unten rechts (Symbol 💬).
2. **Begrüßung lesen:** Im Verlauf steht „Hallo! Wie kann ich dir weiterhelfen?“.
3. **Frage eingeben:** Tippen Sie in das Feld mit dem Platzhalter „Nachricht schreiben …“. Das Feld akzeptiert maximal **1800 Zeichen**; `autocomplete="off"` verhindert, dass der Browser Ihren Text als Formularwert vorschlägt.
4. **Senden:** Klicken Sie auf die runde grüne Schaltfläche rechts neben dem Eingabefeld (Symbol ➤) oder drücken Sie **Enter**, um das Formular abzusenden. Leere Eingaben werden nicht gesendet (Feld ist als `required` markiert).
5. **Warten:** Während der Bearbeitung erscheint eine Tipp-Anzeige mit drei animierten Punkten und der Status-Beschriftung „Kundenservice antwortet“.
6. **Antwort lesen:** Die Antwort erscheint als formatierter Textblock; der Verlauf scrollt automatisch ans Ende.
7. **Weiterfragen:** Der Verlauf bleibt geöffnet, Sie können weitere Nachrichten senden. Die bisherigen Fragen werden zur Fortsetzung des Gesprächs an den Dienst übermittelt.
8. **Schließen:** Klicken Sie oben rechts auf **„✗“**. Der Verlauf bleibt in der Seite bestehen und ist beim nächsten Öffnen wieder sichtbar.

### 3.4 Sichtbare Bereiche des Chat-Fensters

| Bereich | Sichtbare Beschriftung | Funktion |
|---|---|---|
| Kopfbereich | „lamacHub Kundenservice“, „KI-gestützter Support“ | Information über den Support-Kanal |
| Schließen-Schaltfläche | „✗“ | Blendet das Fenster aus |
| Nachrichtenbereich | „Hallo! Wie kann ich dir weiterhelfen?“ | Chat-Verlauf, automatisch scrollend |
| Eingabebereich | Platzhalter „Nachricht schreiben …“ | Texteingabe, max. 1800 Zeichen |
| Senden-Schaltfläche | „➤“ (Papierflügel) | Nachricht absenden |

---

## 4. Ausgabeformatierung der Antworten

Die Antworten werden als Markdown interpretiert und in kontrollierte HTML-Elemente umgewandelt. Unterstützt werden:

- **Überschriften** `#` bis `####` (Ebenen 1–4)
- **Fett** `**Text**` oder `__Text__`
- **Fett-kursiv** `***Text***` oder `___Text___`
- *Kursiv* `*Text*` oder `_Text_`
- **Durchgestrichen** `~~Text~~`
- **Listen** mit `-` oder `1.`
- **Codeblöcke** ``` ```…``` ``` sowie Inline-Code `` `Code` ``
- **Tabellen** mit Kopfzeile und Trennzeile `|---|`
- **Zitate** `> Text`
- **Trennlinien** `---`
- **Links** `[Text](https://…)` sowie nackte http(s)-URLs
- **Zeilenumbrüche** innerhalb eines Absatzes

Sicherheitsregeln im Code (beleegt):
- Antworttexte werden vor der Interpretation escaped, sodass eingebettetes HTML nicht ausgeführt wird.
- Links werden nur für `http:` und `https:` erzeugt; andere Protokolle (z. B. `javascript:`) werden verworfen.
- Linkziele öffnen in einem neuen Tab mit `rel="noopener noreferrer"`.

---

## 5. Typische Probleme und Fehlerbehebung

### 5.1 Die Chat-Schaltfläche ist nicht sichtbar
**Mögliche Ursache (im Quellcode nicht eindeutig erkennbar):** Der Chat-Block wurde nicht vollständig eingebunden, oder die Seite enthält darüber eine Ebene mit höherem Stapelindex.
**Abhilfe:**
1. Prüfen Sie, ob der Block `<div id="lamac-ai">` mit der Schaltfläche `#lamac-ai-open` im Seitenquelltext vorhanden ist.
2. Scrollen Sie ans Ende der Seite – die Schaltfläche ist fest positioniert und sollte unabhängig davon sichtbar sein.
3. Laden Sie die Seite neu; eine doppelte Initialisierung wird übrigens automatisch verhindert (`data-initialized`), das Skript startet also nicht zweimal.

### 5.2 Der Chat öffnet sich nicht
- Klicken Sie direkt auf die **grüne runde Fläche** (nicht auf den umgebenden Seitenhintergrund).
- Prüfen Sie, ob JavaScript im Browser blockiert wird (z. B. durch Erweiterung oder strenge Datenschutz-Einstellungen). Die gesamte Chat-Logik liegt in einem Inline-Skript.

### 5.3 Es erscheint keine Antwort
- Der Dienst wird über eine externe Adresse angesprochen. Bei fehlender Netzwerkverbindung, blockiertem Drittanbieter-Zugriff oder Serverstörung bleibt die Tipp-Anzeige stehen oder es erscheint gar keine Antwort.
- **Abhilfe:** Internetverbindung prüfen, andere Netzwerke testen, den Dienst-Status des Betreibers erfragen, Browser-Cache leeren. Eine eigene Fehlermeldung mit Fehlertext ist im Quellcode **nicht vorhanden**; technische Details werden dem Besucher nicht angezeigt.

### 5.4 Die Senden-Schaltfläche reagiert nicht
- Prüfen Sie, ob das Eingabefeld leer ist – leere Nachrichten werden blockiert.
- Prüfen Sie, ob die 1800-Zeichen-Grenze überschritten wurde (der Text wird dann abgeschnitten, der Versand ist aber weiterhin möglich).
- Während einer laufenden Antwort ist die Senden-Schaltfläche deaktiviert (dunklere Darstellung, Cursor „nicht erlaubt“). Warten Sie das Ende der Tipp-Anzeige ab.

### 5.5 Die Antwort sieht „verschoben“ aus
- Der Codeblock- und Tabellenbereich kann horizontal scrollen; bei breiten Tabellen ist die Ansicht auf Mobilgeräten eingeschränkt.
- Der Verlaufsbereich scrollt nur bei langen Antworten; kürzere Antworten erscheinen direkt am unteren Rand.

### 5.6 Seiteninhalt wirkt unaufgeräumt
- Siehe Abschnitt 2.2: Der RTF-Block im Seitenkörper sollte entfernt werden.

---

## 6. Datenschutz- und Berechtigungshinweise

- **Keine Anmeldung:** Im Quellcode ist kein Login, keine Registrierung und keine Rechteprüfung vorhanden. Der Chat ist für alle Besucher der Seite erreichbar.
- **Datenabfluss:** Nachrichten werden zur Beantwortung an einen externen KI-Dienst übertragen. Dabei wird der bisherige Gesprächsverlauf mitgeschickt, damit der Kontext erhalten bleibt.
- **Vermeiden Sie sensible Daten:** Geben Sie keine Passwörter, Zahlungsdaten, Ausweisnummern oder personenbezogenen Daten Dritter ein.
- **Drittanbieter-Transfer:** Die Verarbeitung findet außerhalb Ihrer Website statt. Über Aufbewahrungsfristen, Standort der Verarbeitung und eingesetzte Modelle ist im Quellcode **keine Angabe** erkennbar. Fragen Sie diese Angaben beim Betreiber an.
- **Protokollierung:** Ob und wie lange Gespräche serverseitig gespeichert werden, ist im vorliegenden Quellcode **nicht eindeutig erkennbar**.
- **Konfiguration:** Der Dienst wird über eine hinterlegte Endpunkt-Adresse angesprochen. Konfigurationswerte werden in dieser Dokumentation bewusst nicht wiedergegeben.
- **Externe Links:** Antworten können Links zu fremden Seiten enthalten; diese öffnen in einem neuen Tab. Bitte prüfen Sie Inhalt und Absender, bevor Sie Daten an Drittanbieter weitergeben.
- **Bar
