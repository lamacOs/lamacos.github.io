<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: FlohmarktScanner -->
<!-- source-files: ["FlohmarktScanner/index.html"] -->

# FlohmarktScanner – Support-Dokumentation

**Website:** FlohmarktScanner
**Vermuteter Zweck:** Der Name „FlohmarktScanner" lässt vermuten, dass die Seite Flohmarktfunde (Angebote, Inserate, Fundorte) sammelt, sortiert oder anzeigt. Der vorliegende Quellcode-Auszug enthält jedoch **nur den eingebetteten KI-Support-Chat** (lamacHub Kundenservice). Der eigentliche Seiteninhalt (Inseratslisten, Suchmasken, Karten o. Ä.) ist im Auszug **nicht eindeutig erkennbar** und wird daher hier nicht beschrieben.

**Quellcode-Pfad:** `FlohmarktScanner/index.html`
**Erstellt:** 26.06.2025

> **Hinweis zur Quelllage:** Die Datei `index.html` enthält eine umfangreiche `<style>`- und `<script>`-Einbettung für einen fest positionierten Support-Chat. Der Dokumentenauszug ist gekürzt; die Aussagen unten beziehen sich ausschließlich auf den sichtbar und im Code belegbaren Chat. Weitere Seitenbereiche sind „im Quellcode nicht eindeutig erkennbar".

---

## 1. Überblick

Die Website enthält einen KI-gestützten Kundenservice-Chat, der als schwebender Button unten rechts auf jeder Seite sichtbar ist. Er öffnet ein Chat-Fenster mit:

- Kopfzeile **„lamacHub Kundenservice"** / Untertitel **„KI-gestützter Support"**
- Verlaufsbereich mit Nachrichten
- Eingabefeld mit Platzhalter **„Nachricht schreiben ✍"**
- Senden-Schaltfläche (Papierflugzeug-Symbol)

Es ist keine Anmeldung, kein Warenkorb, keine Suche und keine Kontaktformular-Funktion im Auszug zu sehen.

---

## 2. Voraussetzungen

- Aktueller Browser mit JavaScript aktiv (das Chat-Skript läuft vollständig im Browser).
- Internetzugang: Die Antworten werden über eine externe Worker-Adresse (`https://carescape-ai.oslamuoslamu.workers.dev/`) angefragt. Ohne Netzverbindung erscheint keine Antwort.
- Der Chat benötigt **kein Konto und keine Anmeldung** (im Code ist keine Login-Logik vorhanden).
- Aus dem Code lässt sich nicht erkennen, ob die Seite selbst ohne JavaScript nutzbar ist – die eigentliche Seitenlogik liegt nicht vor.

---

## 3. Sichtbare Bereiche der Website

| Bereich | Sichtbar Bezeichnung | Funktion |
|---|---|---|
| Support-Button | runder Button unten rechts mit 🤖-Symbol, aria-Beschriftung „Kundensupport öffnen" | Öffnet das Chat-Fenster |
| Chat-Fenster | `lamacHub Kundenservice` | Rahmentitel |
| Kopfzeile | „lamacHub Kundenservice" / „KI-gestützter Support" | Info + Schließen |
| Schließen-Schaltfläche | „✕" (aria: „Chat schließen") | Blendet das Fenster aus |
| Nachrichtenbereich | Startnachricht: „Hallo! Wie kann ich dir weiterhelfen?" | Verlauf, scrollbar |
| Eingabezeile | Platzhalter „Nachricht schreiben ✍" | Text eingeben (max. 1800 Zeichen, Pflichtfeld) |
| Senden-Schaltfläche | Papierflugzeug (aria: „Nachricht senden") | Sendet die Eingabe |

Der Inhaltsbereich der Website selbst (z. B. Flohmarkt- oder Inseratsdarstellung) ist im Quellcode-Auszug **nicht eindeutig erkennbar**.

---

## 4. Bedienung Schritt für Schritt

### 4.1 Chat öffnen
1. Seite öffnen.
2. Unten rechts den runden grünen Button mit dem 🤖-Symbol anklicken.
3. Das Chat-Fenster „lamacHub Kundenservice" öffnet sich mit Einblendanimation.
4. Die Begrüßung „Hallo! Wie kann ich dir weiterhelfen?" erscheint im Verlauf.

### 4.2 Frage stellen
1. Cursor in das Eingabefeld setzen.
2. Frage eintippen (maximal 1800 Zeichen; das Feld ist als Pflichtfeld markiert, ein leeres Absenden ist daher nicht möglich).
3. Entweder die **Senden-Schaltfläche (Papierflugzeug)** anklicken oder die **Eingabetaste** im Feld verwenden – im Code ist ein `submit`-Formular hinterlegt.
4. Die eigene Nachricht erscheint rechtsbündig in grüner Sprechblase.
5. Während der Verarbeitung erscheint eine animierte Tipp-Anzeige (drei Punkte, aria-Label „Kundenservice antwortet").
6. Die Antwort erscheint links in weißer Sprechblase, automatisch nach unten gescrollt.

### 4.3 Chat schließen
1. „✕" oben rechts im Chat-Fenster anklicken.
2. Das Fenster verschwindet; der Support-Button bleibt unten rechts sichtbar und kann den Chat erneut öffnen.

### 4.4 Unterstützte Formatierungen in Antworten
Antworten werden als Markdown interpretiert und dargestellt: Überschriften (`#`–`####`), fett, kursiv, durchgestrichen, Listen, Codeblöcke und -zeilen, Tabellen, Zitate, Links sowie Trennlinien. Nur `http://`- und `https://`-Links werden klickbar gemacht.

---

## 5. Eingaben und Ausgaben

**Eingabe:** Freitext im Feld „Nachricht schreiben ✍". Maximallänge 1800 Zeichen (Attribut `maxlength`). Leereingabe wird vom Browser blockiert.

**Ausgabe:** Textantwort des KI-Services, gerendert als HTML aus Markdown.

**Zustände:**
- `busy` verhindert parallele Anfragen; die Senden-Schaltfläche wird währenddessen deaktiviert (visuell halbtransparent, `cursor: not-allowed`).
- Ein Dialogverlauf (`history`) wird für Folgeanfragen mitgeführt.

**Was nicht erkennbar ist:** Ob und wie lange der Verlauf gespeichert wird, ob es eine Sitzungs- oder Nutzerkennung gibt und ob Antworten protokolliert werden, ist im Auszug **nicht eindeutig erkennbar**.

---

## 6. Typische Probleme und Behebung

| Problem | Mögliche Ursache | Behebung |
|---|---|---|
| Button unten rechts nicht sichtbar | Seite wird in einem eigenen Fenster/Overlay ohne Bottom-Rechte angezeigt | Seite neu laden; Fenster vergrößern |
| Fenster öffnet sich nicht | JavaScript blockiert (Adblocker, Consent-/Tracking-Sperre) | Skripte für die Seite erlauben, Seite neu laden |
| Keine Antwort auf die Frage | Keine Internetverbindung oder Server der KI nicht erreichbar | Netzverbindung prüfen, Chat erneut öffnen, Frage erneut senden |
| Antwort bleibt bei der Tipp-Anzeige stehen | Anfrage dauert zu lange oder bricht ab | Senden-Schaltfläche wird nach Abschluss wieder aktiv; Seite neu laden, falls nichts kommt |
| Nachricht wird nicht gesendet | Eingabefeld leer | Text eintippen; Pflichtfeld verhindert Versand leerer Nachrichten |
| Antwort ist schwer lesbar | Sehr lange Tabelle oder Codeblock | Verlaufsbereich horizontal/vertikal scrollen (Tabellen und Codeblöcke sind scrollbar) |
| Fenster überlappt Inhalte | Feste Positionierung右下 | Fenster schließen; es gibt keinen Vollbildmodus |

*(Hinweis: „右下" ist ein Platzhalter – die Position ist laut CSS „rechts unten, 24 px vom Rand".)*

---

## 7. Datenschutz- und Berechtigungshinweise

- Der Chat sendet den eingegebenen Text an einen externen Dienst (Cloud-Worker einer externen Domain). Es findet **keine Anmeldung** statt, aber auch keine erkennbare Einwilligungsabfrage vor dem ersten Absenden – im Auszug **nicht eindeutig erkennbar**, ob eine Datenschutzhinweis-Seite existiert.
- Es werden im Code **keine personenbezogenen Daten, Tokens oder Geheimschlüssel** verarbeitet. Der Worker-Endpunkt wird aus Sicherheitsgründen hier nur als Hostingort benannt, nicht als Konfigurationswert wiedergegeben.
- Antworten werden HTML-escaped und gerendert; eingebettetes HTML der KI wird nicht ungefiltert übernommen. Links öffnen in einem neuen Tab mit `rel="noopener noreferrer"`.
- Die Website-Suche nach Flohmarkt-Inhalten ist **nicht Gegenstand** dieses Chat-Fensters. Ob der Chat Zugriff auf Seiteninhalte oder Kontodaten hat, ist **nicht eindeutig erkennbar**.

---

## 8. FAQ

**1. Muss ich mich für den Support-Chat anmelden?**
Nein. Im Code ist keine Anmelde- oder Login-Funktion vorhanden.

**2. Wie lang darf meine Nachricht sein?
Maximal 1800 Zeichen. Längere Texte werden abgeschnitten.

**3. Kann ich Enter drücken, um zu senden?
Ja. Das Eingabefeld befindet sich in einem Formular mit Absenden-Schaltfläche; die übliche Browservariante sendet bei Enter ab.

**4. Werden meine Nachrichten gespeichert?
Ein Chatverlauf wird für die laufende Sitzung im Browser gehalten. Eine dauerhafte Speicherung oder ein Server-Log ist **im Quellcode nicht eindeutig erkennbar**.

**5. Kann ich den Chat auf dem Handy nutzen?
Ja. Für Bildschirme bis 480 px Breite existiert eine eigene Layoutvariante: Button 16 px vom Rand, Fenster nimmt fast die volle Breite ein, bis max. 620 px Höhe.

**6. Werden Animationen reduziert?
Ja. Bei der Systemeinstellung „Bewegung reduzieren" werden Einblend- und Punkteanimation deaktiviert.

**7. Kann der Support meine Flohmarkt-Suche bedienen?
Diese Dokumentation belegt keine Anbindung des Chats an Inseratssuche oder Filter. **Im Quellcode nicht eindeutig erkennbar.**

**8. Wie bekomme ich eine Antwort, wenn der Chat leer bleibt?
Klicken Sie auf „✕" und öffnen Sie den Chat über den Button unten rechts erneut. Besteht das Problem, wenden Sie sich an den Betreiber über die auf der Website angebotenen Kontaktwege – **im Auszug nicht eindeutig erkennbar**.

---

*Stand der Dokumentation: 26.06.2025, basierend auf dem Auszug aus `FlohmarktScanner/index.html`. Weitere Seitenbereiche sind nicht dokumentiert, da im Quellcode nicht vorhanden.*
