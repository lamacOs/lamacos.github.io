<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: FlohmarktScanner -->
<!-- source-files: ["FlohmarktScanner/index.html"] -->

# FlohmarktScanner – Support-Dokumentation

**Vermuteter Zweck:** FlohmarktScanner ist dem Namen nach eine Website zum Auffinden oder Vergleichen von Flohmarkt-Angeboten. Im bereitgestellten Quellcode sind jedoch **keine eigentlichen Such-, Scanner- oder Angebotsfunktionen** erkennbar. Bestätigt ist ausschließlich ein eingebauter, KI-gestützter Kundenservice-Chat.

**Repository-Pfad:** `FlohmarktScanner`

**Datum der Erstellung:** 22.03.2025

> **Hinweis zur Quellcode-Basis:** Der bereitgestellte Auszug ist gekürzt. Die Aussagen zu bestätigten Funktionen stützen sich auf den sichtbaren HTML-, CSS- und JavaScript-Code. Nicht erkennbare Funktionen werden ausdrücklich als **„Im Quellcode nicht eindeutig erkennbar“** gekennzeichnet.

---

## 1. Überblick

### 1.1 Was auf der Website bestätigt vorhanden ist

Der Quellcode enthält einen fest positionierten Kundenservice:

- eine runde Schaltfläche mit einem Chat-Symbol,
- ein aufklappbares Chat-Fenster,
- die Überschrift **„lamacHub Kundenservice“**,
- den Hinweis **„KI-gestützter Support“**,
- eine Begrüßung mit **„Hallo! Wie kann ich dir weiterhelfen?“**,
- ein Nachrichtenfeld mit dem Platzhalter **„Nachricht schreiben …“**,
- eine Schaltfläche mit einem Papiersymbol zum Absenden,
- eine animierte Statusanzeige während eine Antwort verarbeitet wird,
- Unterstützung der Antwortdarstellung in Markdown,
- responsive Darstellung für Smartphones und Tablets.

### 1.2 Funktionen, die im vorliegenden Quellcode nicht erkennbar sind

Die folgenden Funktionen sind **im Quellcode nicht eindeutig erkennbar**:

- eine Flohmarkt- oder Angebotssuche,
- Scanner- oder Kamerafunktionen,
- Standort-, Entfernungs- oder Kategoriefilter,
- Detailseiten für Angebote,
- Merklisten oder Benachrichtigungen,
- eine Benutzeranmeldung,
- Preise, Abos oder Zahlungen,
- ein Warenkorb,
- ein eigenständiges Menü oder eine Navigationsleiste,
- ein Export, Teilen oder Speichern von Ergebnissen,
- eine Verwaltung von Nutzerkonten,
- eine Offline-Funktion.

Diese Elemente dürfen daher nicht als Bestandteil der Website vorausgesetzt werden.

---

## 2. Voraussetzungen

Für die sichtbaren Bestandteile der Website gelten folgende Voraussetzungen:

1. Die Seite muss mit einem aktuellen Browser geöffnet werden.
2. JavaScript muss im Browser aktiviert sein.
3. Für die Verarbeitung von Chatnachrichten ist eine funktionierende Internetverbindung erforderlich, sofern die Kommunikation mit dem externen KI-Dienst – wie im Quellcode angelegt – genutzt wird.
4. Der Browser muss grundsätzlich `fetch` und moderne Web-APIs unterstützen.
5. Für die vollständige mobile Darstellung wird die CSS-Angabe `100dvh` verwendet. Ältere Browser, die diese Einheit nicht unterstützen, können das Chat-Fenster möglicherweise zu groß oder zu klein anzeigen.

Ob FlohmarktScanner selbst eine Anmeldung, Zahlung oder sonstige Freischaltung voraussetzt, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Kundenservice-Schaltfläche

In der rechten unteren Ecke der Seite befindet sich eine feste, runde grüne Schaltfläche. Sie trägt ein Chat-Symbol und hat die Barrierefreiheitsbezeichnung **„Kundensupport öffnen“**.

Die Schaltfläche:

- bleibt beim Scrollen an der unteren rechten Bildschirmecke,
- wird beim Darüberfahren etwas größer,
- öffnet das Kundenservice-Fenster,
- ist auf kleinen Bildschirmen näher am unteren Rand und an der rechten Bildschirmkante positioniert.

### 3.2 Chat-Fenster

Nach dem Öffnen erscheint rechts unten ein separates Fenster mit dem Titel:

- **„lamacHub Kundenservice“**
- **„KI-gestützter Support“**

Im Kopfbereich befindet sich rechts ein **„×“** mit der Barrierefreiheitsbezeichnung **„Chat schließen“**.

Der Dialog enthält:

1. einen Kopfbereich,
2. einen scrollbaren Nachrichtenbereich,
3. ein Eingabefeld,
4. eine Absenden-Schaltfläche.

Das Fenster ist bei Desktop-Bildschirmen höchstens ungefähr 390 Pixel breit und 570 Pixel hoch. Auf Smartphones wird es fast über die gesamte verfügbare Breite dargestellt.

### 3.3 Nachrichtenbereich

Beim Öffnen ist im Nachrichtenbereich die Begrüßung sichtbar:

> Hallo! Wie kann ich dir weiterhelfen?

Eigene Nachrichten erscheinen rechts in einem grünen Farbfeld. Antworten des Kundenservice erscheinen links in einem hellen Feld.

Während auf eine Antwort gewartet wird, zeigt das Chat-Fenster eine Statusanzeige mit drei animierten Punkten. Diese Statusanzeige ist zusätzlich als **„Kundenservice antwortet“** gekennzeichnet.

Der Nachrichtenbereich kann bei längeren Unterhaltungen gescrollt werden.

### 3.4 Eingabefeld

Im unteren Bereich des Chat-Fensters befindet sich ein Eingabefeld mit dem Platzhalter:

> Nachricht schreiben …

Eigenschaften des Eingabefelds:

- Es ist erforderlich; leere Nachrichten werden nicht versendet.
- Die maximale Länge beträgt **1.800 Zeichen**.
- Die automatische Browser-Vervollständigung ist abgeschaltet.
- Beim Fokussieren wird der Rand grün hervorgehoben.

### 3.5 Absenden-Schaltfläche

Rechts neben dem Eingabefeld befindet sich eine runde grüne Schaltfläche mit einem Papiersymbol. Ihre Barrierefreiheitsbezeichnung lautet **„Nachricht senden“**.

Während bereits eine Anfrage verarbeitet wird, ist die Schaltfläche deaktiviert und wird weniger kräftig dargestellt.

---

## 4. Bedienung des Kundenservice

## 4.1 Kundenservice öffnen

1. Öffnen Sie die Website **FlohmarktScanner**.
2. Suchen Sie die runde grüne Chat-Schaltfläche in der rechten unteren Ecke.
3. Klicken Sie auf die Schaltfläche mit dem Chat-Symbol.
4. Das Fenster **„lamacHub Kundenservice“** öffnet sich.
5. Lesen Sie die Begrüßung im Nachrichtenbereich.

### Bestätigte Schaltfläche

Verwenden Sie die grüne runde Schaltfläche mit dem Chat-Symbol. Im Quellcode besitzt sie die Barrierefreiheitsbezeichnung **„Kundensupport öffnen“**.

## 4.2 Eine Nachricht senden

1. Tippen oder klicken Sie in das Feld **„Nachricht schreiben …“**.
2. Geben Sie Ihre Frage oder Beschreibung Ihres Problems ein.
3. Klicken Sie auf das Papiersymbol rechts neben dem Eingabefeld.
4. Ihre Nachricht wird im Chatverlauf angezeigt.
5. Während die Antwort verarbeitet wird, erscheint die animierte Statusanzeige.
6. Die Antwort wird anschließend links im Chatverlauf dargestellt.

Alternativ kann die Eingabetaste verwendet werden, sofern der Browser das Absenden des Formulars bei der Eingabetaste unterstützt. Die bevorzugte und im Code eindeutig erkennbare Methode ist jedoch die Schaltfläche mit dem Papiersymbol.

## 4.3 Den Chat schließen

1. Klicken Sie oben rechts im Chat-Fenster auf das **„×“**.
2. Das Kundenservice-Fenster wird ausgeblendet.
3. Die Chat-Schaltfläche in der unteren rechten Ecke bleibt sichtbar.

## 4.4 Den Chat erneut öffnen

1. Klicken Sie erneut auf die runde Chat-Schaltfläche.
2. Der bisherige Chatverlauf wird in der aktuellen Browseransicht weiterhin angezeigt.

Ob der Chatverlauf dauerhaft gespeichert, beim Neuladen wiederhergestellt oder zwischen verschiedenen Seiten synchronisiert wird, ist **im vorliegenden Quellcode nicht eindeutig erkennbar**.

---

## 5. Eingaben und Ausgaben

### 5.1 Eingegebene Informationen

Der Nutzer kann im Eingabefeld frei Text eingeben. Der Code setzt keine sichtbare Filterung für einzelne Wörter, Links oder Dateitypen voraus.

Nicht unterstützt beziehungsweise im Quellcode nicht erkennbar sind:

- Datei-Uploads,
- Bilder oder Fotos,
- Sprachaufnahmen,
- Anhänge,
- strukturierte Formulare,
- eine Auswahl aus festen Support-Themen.

### 5.2 Angezeigte Antworten

Antworten können im Chat in folgenden Formaten dargestellt werden:

- Absätze,
- Überschriften der Ebenen 1 bis 4,
- fett und kursiv geschriebener Text,
- durchgestrichener Text,
- unnummerierte und nummerierte Listen,
- Inline-Code,
- mehrzeilige Codeblöcke,
- Tabellen,
- Zitate,
- Links,
- horizontale Trennlinien.

### 5.3 Behandlung von Links

Links in Antworten:

- öffnen sich in einem neuen Browser-Tab,
- dürfen nur über die Protokolle `http` oder `https` erzeugt werden,
- erhalten technische Sicherheitsattribute, die ein direktes Öffnen der Zielseite im Ausgabefenster verhindern sollen.

Nicht erlaubte Linkformate werden nicht als aktiver Link ausgegeben.

### 5.4 Behandlung von HTML in Antworten

Antwortinhalte werden vor der HTML-Darstellung maskiert. Dadurch kann eine KI-Antwort grundsätzlich keine eigenen HTML-Tags in die Seite einfügen. Anschließend werden nur ausgewählte, kontrollierte Markdown-Elemente erzeugt.

Dies ist eine technische Schutzmaßnahme. Eine vollständige Sicherheitsprüfung des externen Dienstes oder der Netzwerkkommunikation kann aus dem gekürzten Quellcode nicht abgeleitet werden.

---

## 6. Mobile Bedienung

Für Bildschirmbreiten bis 480 Pixel sind folgende Anpassungen vorgesehen:

- Die Chat-Schaltfläche befindet sich 16 Pixel vom rechten und unteren Rand entfernt.
- Das Chat-Fenster nutzt fast die gesamte Bildschirmbreite.
- Der Abstand zum unteren Rand wird reduziert.
- Der Nachrichtenbereich erhält etwas kleinere innere Abstände.

Bei sehr kleinen Bildschirmen kann das Fenster wegen der Mindesthöhe von 300 Pixeln möglicherweise nicht vollständig in den sichtbaren Bereich passen. In diesem Fall sollte die Seite nicht in einem vergrößerten Zoomzustand betrachtet werden.

Die Website berücksichtigt außerdem die Browsereinstellung für reduzierte Bewegung:

- Die Öffnungsanimation des Fensters wird deaktiviert.
- Die Bewegung der Statuspunkte wird deaktiviert.
- Der Hover-Effekt der Chat-Schaltfläche wird ohne Übergang dargestellt.

---

## 7. Typische Probleme und Fehlerbehebung

## 7.1 Die Chat-Schaltfläche reagiert nicht

### Mögliche Ursachen

1. JavaScript ist deaktiviert.
2. Das Seiten-JavaScript wurde nicht vollständig geladen.
3. Der Browser blockiert Skripte oder Netzwerkzugriffe.
4. Die Seite ist noch nicht vollständig geladen.
5. Der eingebettete Quellcode wurde nicht korrekt in die HTML-Datei übernommen.

### Prüfung und Abhilfe

1. Laden Sie die Seite neu.
2. Prüfen Sie, ob JavaScript in den Browsereinstellungen aktiviert ist.
3. Öffnen Sie die Browser-Entwicklerkonsole.
4. Prüfen Sie, ob beim Laden ein JavaScript-Fehler angezeigt wird.
5. Testen Sie die Seite in einem aktuellen Browser.
6. Falls eine Erweiterung eingreift, testen Sie die Seite im privaten Fenster oder mit deaktivierten Erweiterungen.

Der genaue Fehlertext und die technische Ursache eines Fehlers lassen sich ohne die konkrete Browserkonsole nicht bestimmen.

## 7.2 Das Chat-Fenster öffnet sich, aber es bleibt leer

### Mögliche Ursachen

- Der relevante HTML- oder JavaScript-Code wurde beim Einfügen in die Datei verändert.
- Elemente wie `lamac-ai-window` oder `lamac-ai-messages` fehlen.
- CSS oder JavaScript wird durch eine nachfolgende Datei überschrieben.
- Der Browser blockiert einzelne Ressourcen.

### Abhilfe

1. Prüfen Sie die Seite in einem privaten Fenster.
2. Aktualisieren Sie den Browser-Cache.
3. Öffnen Sie die Entwicklerkonsole und suchen Sie nach Fehlern bei den Elementen `lamac-ai-window` und `lamac-ai-messages`.
4. Prüfen Sie, ob die Chat-Schaltfläche und der Dialog dieselbe übergeordnete Struktur besitzen.
5. Stellen Sie sicher, dass der JavaScript-Code nach den HTML-Elementen geladen oder korrekt auf das Laden der Seite vorbereitet ist.

## 7.3 Eine Nachricht wird nicht gesendet

### Mögliche Ursachen

- Das Eingabefeld ist leer.
- Die maximale Länge von 1.800 Zeichen wurde überschritten.
- Die externe Verbindung zum KI-Dienst ist nicht verfügbar.
- Das Netzwerk, ein Browser-Sicherheitsfilter oder eine Firewall blockiert die Verbindung.
- Eine Anfrage wird bereits verarbeitet, sodass die Sendeschaltfläche deaktiviert ist.

### Abhilfe

1. Prüfen Sie, ob Text im Eingab
