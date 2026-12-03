<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: FlohmarktScanner -->
<!-- source-files: ["FlohmarktScanner/index.html"] -->

# FlohmarktScanner – Support-Dokumentation

**Website:** FlohmarktScanner
**Vermuteter Zweck:** Der Name „FlohmarktScanner" und der Repository-Pfad lassen vermuten, dass es sich um eine Website handelt, die Angebote aus Online-Flohmärkten (z. B. Kleinanzeigen, eBay, Facebook Marketplace) automatisiert erfasst, filtert und darstellt. **Diese Vermutung konnte im vorliegenden Quellcode-Auszug nicht bestätigt werden** – siehe Hinweis unten.
**Quellcode-Pfad:** `FlohmarktScanner/index.html`
**Datum der Erstellung:** 24.06.2025
**Analyzedatei:** `FlohmarktScanner/index.html` (Auszug, Datei ist laut Hinweis gekürzt)

---

## 1. Wichtiger Hinweis zur Quellcode-Lage

Der bereitgestellte Auszug aus `index.html` besteht **ausschließlich aus dem lamacHub-Kundensupport-Chat**, der über einen eingebetteten HTML-/CSS-/JavaScript-Block in die Seite eingefügt wird. Der eigentliche Seiteninhalt der Website FlohmarktScanner (Navigation, Inhaltsbereiche, Filter, Suchlogik, Login-Bereich, Angebotslisten, Datenhaltung) ist im Auszug **nicht enthalten** und wurde deshalb nicht analysiert.

Diese Dokumentation beschreibt daher:

- **bestätigt** – Funktionen, die im Quellcode nachweislich vorhanden sind (der Support-Chat),
- **nicht eindeutig erkennbar** – alles, was den eigentlichen Flohmarkt-Scanner betrifft.

Es wurden keine Menüs, Schaltflächen, Preise, Konten oder Abläufe erfunden.

---

## 2. Zweck und Voraussetzungen

### 2.1 Bestätigt: Kundensupport-Chat

Die Website enthält einen fest positionierten Support-Chat mit der Bezeichnung **„lamacHub Kundenservice"** und dem Untertitel **„KI-gestützter Support"**. Er dient dazu, Fragen zu beantworten, die über einen externen KI-Dienst verarbeitet werden.

### 2.2 Voraussetzungen (bestätigt)

1. Ein moderner Browser mit JavaScript-Aktivierung.
2. Für die Chat-Antworten: eine erreichbare Netzwerkverbindung, da Anfragen an einen externen Dienst gesendet werden.
3. Für die Chat-Darstellung: die Fähigkeit des Browsers, moderne CSS-Funktionen wie `100dvh` zu unterstützen (ältere Browser können die Fensterhöhe etwas abweichend darstellen).

### 2.3 Nicht eindeutig erkennbar

- Ob FlohmarktScanner eine Anmeldung, ein Benutzerkonto oder eine Speicherung von Suchergebnissen erfordert.
- Welche Flohmärkte bzw. Datenquellen abgefragt werden.
- Ob ein JavaScript-Backend, eine Datenbank oder eine Schnittstelle zum Flohmarkt-Scanner eingesetzt wird.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Support-Chat – Einstiegsschaltfläche

Unten rechts auf der Seite befindet sich ein runder, grüner Knopf mit dem Zeichen **💬** und der Beschriftung „Kundensupport öffnen" (Screenreader-Text). Er ist 60 × 60 Pixel groß und überlagert den Seiteninhalt (sehr hoher Stapelwert). Beim Überfahren mit der Maus wird er leicht vergrößert und dunkler dargestellt.

### 3.2 Chat-Fenster

Beim Öffnen erscheint ein Fenster mit:

- **Kopfzeile (dunkelgrün):** „lamacHub Kundenservice", darunter klein „KI-gestützter Support"; rechts oben ein Schließen-Knopf mit **✕** („Chat schließen").
- **Nachrichtenbereich:** scrollbar, mit der Begrüßung „Hallo! Wie kann ich dir weiterhelfen?".
- **Eingabezeile:** ein rundes Textfeld mit dem Platzhalter „Nachricht schreiben ✍" und einem runden grünen Senden-Knopf mit **➤** („Nachricht senden").

### 3.3 Nicht eindeutig erkennbar

Der übrige sichtbare Bereich der Seite FlohmarktScanner (Kopfzeile, Inhaltsbereich, etwaige Filter- oder Ergebnislisten) ist im Auszug nicht vorhanden und wird hier bewusst nicht beschrieben.

---

## 4. Bedienung Schritt für Schritt

### 4.1 Chat öffnen

1. Die Website in einem Browser öffnen.
2. Unten rechts auf die grüne **💬-Schaltfläche** klicken.
3. Das Chat-Fenster öffnet sich; die Begrüßung „Hallo! Wie kann ich dir weiterhelfen?" erscheint.

### 4.2 Frage stellen

1. Klick in das Eingabefeld „Nachricht schreiben ✍".
2. Frage oder Nachricht eingeben (maximal **1800 Zeichen**).
3. Mit dem Knopf **➤** oder der Taste **Enter** absenden. *Hinweis: Im Auszug ist nur das Absenden über den Knopf eindeutig belegt; das Verhalten der Enter-Taste ist aus dem gekürzten Teil nicht zu ersehen.*
4. Während der Verarbeitung erscheint eine animierte Tipp-Anzeige (drei pulsierende Punkte) mit der Status-Beschriftung „Kundenservice antwortet".
5. Die Antwort erscheint als eigene Sprechblase; der Verlauf scrollt automatisch ans Ende.

### 4.3 Chat schließen

1. Klick auf **✕** oben rechts im Chat-Fenster.
2. Das Fenster verschwindet; die **💬-Schaltfläche** bleibt sichtbar und öffnet den Chat erneut.

### 4.4 Antworttext lesen

Antworten werden als Markdown formatiert dargestellt, d. h. unter anderem:

- Überschriften der Ebenen 1–4
- Fett (`**…**`), kursiv (`*…*`), durchgestrichen (`~~…~~`)
- Aufzählungen und Nummerierungen
- Codeblöcke (``` … ```) und Inline-Code (`…`)
- Tabellen
- Zitate (`> …`)
- Links und alleinstehende URLs (werden als klickbarer Link in einem neuen Tab geöffnet)
- Trennlinien (`---`)

**Sicherheitshinweis:** Antworten können Links enthalten. Öffnen Sie diese nur, wenn Sie dem Ziel vertrauen; unbekannte oder unerwartete Links sind nicht automatisch ein Hinweis auf einen Fehler.

---

## 5. Eingaben und Ausgaben

### 5.1 Eingaben

| Element | Bezeichnung | Eigenschaften |
|---|---|---|
| Textfeld | „Nachricht schreiben ✍" | Platzhalter, `maxlength="1800"`, `required`, `autocomplete="off"`, „Deine Nachricht" als Screenreader-Text |
| Senden-Knopf | „Nachricht senden" | aktiviert sich erst bei Inhalt; während der Anfrage deaktiviert (visuell abgedunkelt) |
| Öffnen-Knopf | „Kundensupport öffnen" | 🔘 |
| Schließen-Knopf | „Chat schließen" | ✕ |

### 5.2 Ausgaben

- **Eigene Nachrichten** erscheinen rechts in grüner Sprechblase, wörtlich als Text (keine Formatierung).
- **Antworten des Supports** erscheinen links in weißer Sprechblase, formatiert als Markdown.
- **Tipp-Anzeige** während der Wartezeit.

### 5.3 Verhalten bei Fehlern – bestätigt vs. vermutet

- **Bestätigt:** Ist das Eingabefeld leer, wird die Nachricht nicht versendet (der Knopf ist deaktiviert; zusätzlich ist das Feld als Pflichtfeld markiert).
- **Bestätigt:** Während einer laufenden Anfrage ist der Senden-Knopf deaktiviert, sodass keine doppelten Anfragen entstehen.
- **Vermutung:** Bei einem Netzwerk- oder Serverfehler erscheint vermutlich eine Fehlermeldung als Support-Bubble. Im gekürzten Auszug ist die Fehlerbehandlung **nicht eindeutig erkennbar**.

---

## 6. Typische Probleme und Fehlerbehebung

| Symptom | Mögliche Ursache | Abhilfe |
|---|---|---|
| Der **💬**-Knopf ist nicht sichtbar | Der Einbettungsblock wurde nicht geladen oder die Seite ist noch nicht fertig gerendert | Seite neu laden (F5); falls dauerhaft, Meldung an den Seitenbetreiber – die Einbettung erfolgt serverseitig durch den bereitgestellten Block |
| Der Chat öffnet sich nicht | JavaScript ist deaktiviert oder ein Inhaltsfilter blockiert den Block | JavaScript aktivieren; Werbe-/Tracking-Blocker für die Seite testweise deaktivieren und neu laden |
| Der Senden-Knopf ist grau | Eingabefeld ist leer oder es läuft bereits eine Anfrage | Text eingeben bzw. warten, bis die Tipp-Anzeige verschwindet |
| Der Chat öffnet sich auf dem Smartphone zu klein | Darstellung wird über `100dvh` berechnet | Seite ggf. neu laden oder in den Vollbild wechseln; ältere Browser können die Höhe abweichend berechnen |
| Keine Antwort kommt | Keine Netzwerkverbindung oder der externe KI-Dienst ist nicht erreichbar | Internetverbindung prüfen; später erneut versuchen; bei dauerhaftem Problem den Seitenbetreiber kontaktieren |
| Antwort enthält unleserliche Formatierung | Die Antwort verwendet Markdown-Syntax in einer Form, die der Renderer nicht abbildet | Inhalt als Klartext lesen oder Support auf andere Frageformulierung bitten |
| Nachricht wird nicht abgeschickt | Das Eingabefeld hat die maximale Länge erreicht | Kürzen (max. 1800 Zeichen) |

---

## 7. Datenschutz- und Berechtigungshinweise

### 7.1 Bestätigt

- **Übertragung an einen externen Dienst:** Der Chat sendet die eingegebene Nachricht sowie den bisherigen Gesprächsverlauf an eine hinterlegte externe Endpunkt-Adresse (Worker). *Die konkrete Adresse wird hier aus Sicherheitsgründen nicht wiedergegeben.* Die Nachricht verlässt damit die Website.
- **Keine Speicherung im Quellcode erkennbar:** Es gibt keine Cookies, kein `localStorage`, kein `sessionStorage` und keinen Analytics-/Tracking-Code in der eingebetteten Komponente. Der Gesprächsverlauf lebt nur im Arbeitsspeicher der Seite und ist nach einem Neuladen verloren.
- **Keine Anmeldung:** Die Chat-Komponente erfordert weder Login noch Berechtigungsprüfung.
- **HTML-Sicherheit:** Antworten werden vor der Darstellung escaped; eingebettetes HTML wird nicht ungeprüft übernommen. Links sind auf HTTP/HTTPS beschränkt und öffnen mit `rel="noopener noreferrer"`.

### 7.2 Nicht eindeutig erkennbar

- Ob und wie die Website FlohmarktScanner selbst Daten verarbeitet, speichert oder an Dritte weiterreicht.
- Welche Datenverarbeitungsrichtlinie und welche Server-Standorte gelten.

### 7.3 Empfehlung für Besucher

Geben Sie im Support-Chat **keine** personenbezogenen Daten, Passwörter, Zahlungs- oder Zugangsdaten ein. Der Chat ist für allgemeine Fragen gedacht.

---

## 8. FAQ

**1. Was ist FlohmarktScanner?**
Im Quellcode-Auszug ist nur der Support-Chat enthalten. Der eigentliche Zweck der Website ist aus dem Name „FlohmarktScanner" nur zu vermuten; weitere Funktionen sind **im Quellcode nicht eindeutig erkennbar**.

**2. Gibt es auf der Seite eine Anmeldung oder ein Benutzerkonto?**
**Im Quellcode nicht eindeutig erkennbar.** Der eingebettete Support-Chat selbst benötigt kein Konto.

**3. Wie lange darf eine Nachricht sein?**
Maximal 1800 Zeichen (`maxlength="1800"`). Längere Eingaben werden beim Tippen abgeschnitten.

**4. Was passiert, wenn ich das Fenster schließe?**
Der Chat wird ausgeblendet; die Verlauf wird beim erneuten Öffnen innerhalb derselben Seiten Sitzung weiterhin angezeigt, da er im Arbeitsspeicher liegt. Nach einem vollständigen Neuladen der Seite ist er nicht mehr vorhanden.

**5. Werden meine Nachrichten gespeichert?**
Die Chat-Komponente speichert nichts lokal. Die Nachricht wird jedoch zur Beantwortung an einen externen KI-Dienst übertragen. Details zur Verarbeitung dort sind **im Quellcode nicht eindeutig erkennbar**.

**6. Kann ich im Chat Links und Code verwenden?**
Ja. Antworten können formatierte Textblöcke, Tabellen und Links enthalten. Sie sollten Links nur öffnen, wenn Sie dem Ziel vertrauen.

**7. Der Chat reagiert nicht – was nun?**
Prüfen Sie in dieser Reihenfolge: JavaScript aktiv? Seite neu laden? Netzwerkverbindung vorhanden? Ad-/Tracking-Blocker testweise deaktivieren? Bleibt es dabei, wenden Sie sich an den Seitenbetreiber.

**8. Ist die Oberfläche auch für Mobilgeräte geeignet?**
Ja. Für schmale Bildschirme (bis 480 px) sind eigene Größen- und Abstandsregeln hinterlegt; das Chat-Fenster nimmt dann fast die volle Breite und Höhe ein.

**9. Kann ich den Chat mehrfach einbinden?**
Das Skript prüft, ob der Container bereits initialisiert wurde, und bricht in diesem Fall ab – eine doppelte Initialisierung wird vermieden. Ein zweiter, sichtbarer Chat-Fenster-Bereich entsteht dadurch nicht.

**10. Gibt es eine Speicherung meines Verlaufs für später?**
Nein. Weder Cookies noch lokale Speicher werden verwendet. Wenn Sie den Verlauf behalten möchten, müssen Sie den Text selbst kopieren.

---

## 9. Zusammenfassung der Bestätigungen

| Element | Status |
|---|---|
| Support-Chat „lamacHub Kundenservice" | Bestätigt |
| Öffnen-/Schließen-Schaltflächen, Eingabefeld, Senden-Knopf | Bestätigt |
| Markdown-Darstellung von Antworten inkl. Tabellen, Code, Links | Bestätigt |
| Tipp-Anzeige während der Verarbeitung | Bestätigt |
| Übertragung an externen KI-Endpunkt | Bestätigt (Adresse ausgelassen) |
| Maximale Nachrichtenlänge 1800 Zeichen | Bestätigt |
| Lokale Speicherung
