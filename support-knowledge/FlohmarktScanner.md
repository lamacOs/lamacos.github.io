<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: FlohmarktScanner -->
<!-- source-files: ["FlohmarktScanner/index.html"] -->

# FlohmarktScanner – Support-Dokumentation

**Vermuteter Zweck:** FlohmarktScanner ist vermutlich eine Website, über die Angebote oder Informationen zu Flohmärkten gesucht beziehungsweise verarbeitet werden können. Der vorliegende Quellcode-Auszug zeigt jedoch ausschließlich einen eingebetteten KI-gestützten Kundenservice. Die eigentlichen Funktionen des FlohmarktScanners sind im Auszug **nicht eindeutig erkennbar**.

**Quellcode-Pfad:** `FlohmarktScanner/index.html`  
**Datum der Erstellung:** 13. März 2025

> **Hinweis zur Quellcodegrundlage:** Der bereitgestellte Auszug ist unvollständig. Die Dokumentation beschreibt daher nur Funktionen, die im sichtbaren Code eindeutig erkennbar sind. Weitere Seitenbereiche, Anmeldefunktionen, Suchmasken oder flohmarktbezogene Abläufe werden nicht angenommen.

---

## 1. Überblick

FlohmarktScanner enthält im vorliegenden Quellcode einen fest positionierten Kundensupport-Chat mit der Bezeichnung:

- **„lamacHub Kundenservice“**
- **„KI-gestützter Support“**

Der Support-Chat ist über eine runde grüne Schaltfläche mit einem ausgesprochenen Zeichen erreichbar. Diese Schaltfläche befindet sich in der Standardansicht unten rechts auf der Seite.

### Bestätigte sichtbare Bestandteile

1. Schaltfläche **„💬“** zum Öffnen des Kundenservice
2. Fenster **„lamacHub Kundenservice“**
3. Schaltfläche **„×“** zum Schließen des Chats
4. Nachrichtenverlauf
5. Eingabefeld mit der Platzhalterbeschreibung **„Nachricht schreiben …“**
6. Senden-Schaltfläche mit einem Pfeilsymbol
7. Statusanzeige **„Kundenservice antwortet“**
8. Unterstützung der Antwortdarstellung mit verschiedenen Markdown-Formatierungen

---

## 2. Voraussetzungen

### Technische Voraussetzungen

Für die sichtbaren Chat-Funktionen benötigt die Seite:

- einen aktuellen Browser mit JavaScript-Unterstützung,
- eine funktionierende Internetverbindung,
- Zugriff auf den im Quellcode hinterlegten externen Support-Dienst.

Ob der eigentliche FlohmarktScanner weitere technische Voraussetzungen hat, ist **im Quellcode nicht eindeutig erkennbar**.

### Berechtigungen und Zugang

Der Support-Chat ist im gezeigten Code grundsätzlich ohne Anmeldung erreichbar. Ein Anmeldefeld, eine Registrierung oder eine Rollenberechtigung ist für den Support-Chat nicht erkennbar.

Ob die übrige Website FlohmarktScanner eine Anmeldung oder besondere Berechtigungen verlangt, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 3. Kundensupport öffnen

1. Öffnen Sie die Website **FlohmarktScanner**.
2. Warten Sie, bis die Seite vollständig geladen ist.
3. Suchen Sie in der rechten unteren Ecke nach der grünen runden Schaltfläche mit dem Zeichen **„💬“**.
4. Klicken Sie auf diese Schaltfläche.
5. Das Fenster **„lamacHub Kundenservice“** öffnet sich oberhalb der Schaltfläche.

Alternativ kann die Schaltfläche über ihre screenreader-beschriftung **„Kundensupport öffnen“** identifiziert werden.

### Darstellung auf Mobilgeräten

Auf schmalen Bildschirmen wird der Support-Chat fast über die gesamte verfügbare Breite dargestellt. Die öffnende Schaltfläche befindet sich weiterhin unten rechts.

---

## 4. Der Kundenservice-Chat

### 4.1 Kopfbereich

Im Kopfbereich des geöffneten Fensters stehen:

- **„lamacHub Kundenservice“**
- **„KI-gestützter Support“**

Rechts befindet sich die Schaltfläche **„×“**. Sie hat die screenreader-beschriftung **„Chat schließen“**.

### 4.2 Nachrichtenbereich

Beim Öffnen ist im Chat bereits die Begrüßung des Kundenservice sichtbar:

> „Hallo! Wie kann ich dir weiterhelfen?“

Eigene Nachrichten erscheinen rechts in einem hellgrünen Feld. Antworten des Kundenservice erscheinen links in einem weißen Feld.

Der Nachrichtenbereich ist scrollbar. Neue Nachrichten werden automatisch nach unten scrollt. Für assistive Techniken ist der Bereich mit `aria-live="polite"` und `aria-relevant="additions"` versehen.

### 4.3 Eingabefeld

Im unteren Bereich befindet sich ein Eingabefeld mit der Platzhalterbeschreibung:

> **„Nachricht schreiben …“**

Bestätigte Eigenschaften:

- Das Feld ist erforderlich.
- Es werden maximal **1.800 Zeichen** pro Nachricht akzeptiert.
- Eine automatische Vervollständigung ist deaktiviert.
- Während eine Anfrage verarbeitet wird, ist das Senden deaktiviert.
- Der aktuelle Text wird als einzeiliges Eingabefeld dargestellt.

### 4.4 Nachricht senden

1. Tippen oder klicken Sie in das Eingabefeld **„Nachricht schreiben …“**.
2. Geben Sie Ihre Frage oder Beschreibung ein.
3. Klicken Sie auf die runde Senden-Schaltfläche mit dem Pfeilsymbol.
4. Ihre Nachricht wird im Chatverlauf angezeigt.
5. Während die Antwort vorbereitet wird, erscheint eine Statusanzeige mit drei animierten Punkten und dem screenreader-Text **„Kundenservice antwortet“**.
6. Danach wird die Antwort im Chat angezeigt.

Alternativ kann die Eingabetaste verwendet werden, sofern der Browser das Formular beim Drücken der Eingabetaste absendet. Diese genaue Tastaturbedienung ist im sichtbaren Auszug jedoch nicht ausdrücklich dokumentiert.

---

## 5. Chat schließen

1. Klicken Sie im geöffneten Support-Fenster oben rechts auf **„×“**.
2. Das Chat-Fenster wird ausgeblendet.
3. Die Schaltfläche **„💬“** bleibt unten rechts sichtbar.
4. Ein erneuter Klick auf **„💬“** öffnet den Support erneut.

Im sichtbaren Quellcode ist nicht erkennbar, ob der Chatverlauf beim Schließen oder erneuten Öffnen vollständig zurückgesetzt wird. Bis zum Neuladen der Seite ist eine Beibehaltung des angezeigten Verlaufs jedoch grundsätzlich möglich.

---

## 6. Unterstützte Antwortformate

Der Kundenservice kann Antworten in Markdown-ähnlicher Formatierung darstellen. Im Quellcode sind folgende Formatierungen bestätigt:

- Überschriften der Ebenen 1 bis 4,
- fett,
- kursiv,
- fett und kursiv,
- durchgestrichen,
- unnummerierte und nummerierte Listen,
- Zitate,
- Inline-Code,
- mehrzeilige Codeblöcke,
- Tabellen,
- horizontale Trennlinien,
- Links auf `http://`- und `https://`-Adressen.

### Sicherheit bei eingebetteten Antworten

Antworten werden vor der HTML-Darstellung maskiert. Eigene HTML-Tags aus einer Antwort werden nicht ungeprüft als HTML ausgeführt. Links werden nur für die Protokolle `http:` und `https:` erzeugt und öffnen in einem neuen Tab.

Es werden keine Links mit anderen Protokollen, wie etwa `javascript:`, als anklickbare Links übernommen.

---

## 7. Beispiele für sinnvolle Supportanfragen

Da der eigentliche Funktionsumfang von FlohmarktScanner im Auszug nicht sichtbar ist, werden hier nur allgemeine, mit dem Kundenservice vereinbare Fragen genannt:

- „Welche Funktionen bietet diese Website?“
- „Wie beginne ich mit der Nutzung von FlohmarktScanner?“
- „Welche Browser werden unterstützt?“
- „Wie kann ich eine Flohmarkt-Suche durchführen?“
- „Welche Angaben werden für eine Suche benötigt?“

Ob der Kundenservice konkrete flohmarktbezogene Auskünfte geben kann, hängt vom hinterlegten Support-Dienst und dessen Datenbestand ab und ist **im Quellcode nicht eindeutig erkennbar**.

---

## 8. Typische Probleme und Fehlerbehebung

### 8.1 Der Kundensupport öffnet sich nicht

1. Prüfen Sie, ob JavaScript im Browser aktiviert ist.
2. Laden Sie die Seite vollständig neu.
3. Entfernen Sie gegebenenfalls eine blockierende Browser-Erweiterung oder verwenden Sie einen privaten Browserfenster.
4. Klicken Sie anschließend erneut auf **„💬“**.

**Mögliche Ursache:** Eine blockierte Datei, ein JavaScript-Fehler oder eine Blockierung durch Browser- und Sicherheitssoftware.  
**Bestätigung:** Der Code registriert einen Klick-Listener für die öffnende Schaltfläche; die konkrete Fehlerursache ist aus dem statischen Auszug nicht feststellbar.

### 8.2 Die Senden-Schaltfläche reagiert nicht

1. Klicken Sie zunächst in das Eingabefeld **„Nachricht schreiben …“**.
2. Geben Sie einen Text ein.
3. Prüfen Sie, ob die Nachricht unter 1.800 Zeichen liegt.
4. Versuchen Sie es erneut mit der Senden-Schaltfläche.

**Mögliche Ursache:** Das Eingabefeld ist leer, die maximale Länge wurde überschritten oder eine vorherige Anfrage wird noch verarbeitet. Während der Verarbeitung wird die Senden-Schaltfläche deaktiviert.

### 8.3 Es erscheint keine Antwort

1. Warten Sie, bis die animierte Statusanzeige verschwindet.
2. Prüfen Sie Ihre Internetverbindung.
3. Versuchen Sie, die Frage erneut zu senden.
4. Falls das Problem weiterhin besteht, laden Sie die Seite neu und öffnen Sie den Support erneut.

**Mögliche Ursache:** Der externe Support-Dienst ist vorübergehend nicht erreichbar oder die Anfrage konnte nicht verarbeitet werden.  
**Bestätigung:** Der Chat sendet Anfragen an einen externen Worker-Dienst. Dessen Verfügbarkeit, Zeitlimits und konkrete Fehlermeldungen sind im Auszug nicht erkennbar.

### 8.4 Der Chat ist auf kleinen Bildschirmen schwer zu bedienen

1. Verwenden Sie das Eingabefeld unterhalb der Nachrichten.
2. Scrollen Sie bei Bedarf im Nachrichtenbereich.
3. Drehen Sie das Gerät nicht zwingend um; das Layout unterstützt schmale Bildschirme bereits.

Das Chatfenster wird auf Mobilgeräten fast über die gesamte Breite dargestellt und nutzt die verfügbare Bildschirmhöhe.

### 8.5 Eine Antwort erscheint nicht vollständig formatiert

1. Warten Sie, bis die Antwort vollständig geladen wurde.
2. Prüfen Sie, ob Tabellen oder Codeblöcke horizontal beziehungsweise vertikal scrollbar sind.
3. Laden Sie die Seite neu, falls die Darstellung offenbar abgeschnitten bleibt.

Der Code enthält speziell für Tabellen und Codeblöcke eigene scrollbare Container.

---

## 9. Datenschutz- und Sicherheitshinweise

### Bestätigte technische Aspekte

- Der Chat sendet Nachrichten an einen externen, in der JavaScript-Datei festgelegten Support-Dienst.
- Der Dienst wird über eine HTTPS-Adresse angesprochen.
- Eigene Nachrichten werden im aktuellen Browserfenster dargestellt.
- Der Quellcode enthält die Adresse des externen Workers. Eine mögliche geheime Konfiguration wurde in dieser Dokumentation bewusst nicht wiedergegeben.
- Antworttexte werden HTML-sicher maskiert und Links werden auf HTTP(S) beschränkt.
- Es wird kein lokaler Speicher für den Chatverlauf verwendet.

### Für den Besucher wichtige Hinweise

**Vor dem Absenden einer Nachricht sollten Sie keine folgenden Informationen eingeben:**

- Passwörter,
- API-Schlüssel,
- Zugriffstoken,
- vollständige Zahlungsdaten,
- sensible personenbezogene Daten,
- vertrauliche interne Informationen.

Ob und wie der externe Support-Dienst eingegebene Nachrichten protokolliert, speichert, auswertet oder an weitere Stellen weiterleitet, ist **im Quellcode nicht eindeutig erkennbar**. Maßgeblich sind deshalb zusätzlich die Datenschutzhinweise und Nutzungsbedingungen der Website sowie des Support-Anbieters.

### Cookies und lokale Speicherung

Im gezeigten Code wird weder ein Cookie noch `localStorage` oder `sessionStorage` für den Chat verwendet. Aussagen über Speicherungen in anderen, nicht vorliegenden Teilen der Website sind daher nicht möglich.

---

## 10. Barrierefreiheit

Im Quellcode sind folgende Maßnahmen erkennbar:

- screenreader-beschriftete Schaltflächen,
- ein deutlich beschriftetes Eingabefeld,
- Pflichtfeld für Nachrichten,
- verständliche Labels wie **„Kundensupport öffnen“**, **„Chat schließen“** und **„Nachricht senden“**,
- Statusmeldung **„Kundenservice antwortet“**,
- Live-Bereich für neue Chat-Inhalte,
- Berücksichtigung der Systemeinstellung „Bewegung reduzieren“.

Wenn die Einstellung „Bewegung reduzieren“ im Betriebssystem aktiv ist, werden die Einblendanimation und die Bewegung der Statuspunkte deaktiviert.

---

## 11. Bestätigte Funktionen und begründete Vermutungen

### Bestätigte Funktionen

- Floating-Supportbutton unten rechts,
- Ein- und Ausblenden des Chatfensters,
- begrenzte Chat-Historie innerhalb der aktuellen Seiteninstanz,
- Nachrichteneingabe mit maximal 1.800 Zeichen,
- Lade- beziehungsweise Denkstatus während der Verarbeitung,
- Übergabe der Unterhaltung an einen externen KI-gestützten Dienst,
- Markdown-ähnliche Darstellung der Antworten,
- mobile Darstellung,
- grundlegende Screenreader-Unterstützung.

### Begründete Vermutungen

- Der Support kann Fragen zu FlohmarktScanner beantworten, da der Chat ausdrücklich in dieser Website eingebunden ist.
- Die sichtbaren Chatdaten werden
