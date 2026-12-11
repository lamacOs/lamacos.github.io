<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: FlohmarktScanner -->
<!-- source-files: ["FlohmarktScanner/index.html"] -->

# FlohmarktScanner – Support-Dokumentation

- **Website-Name:** FlohmarktScanner
- **Vermuteter Zweck:** Der Name legt nahe, dass die Website Flohmarktfunde, Angebote oder entsprechende Suchergebnisse erfasst beziehungsweise überwacht. Der vorliegende Quellcode-Auszug bestätigt jedoch lediglich einen eingebetteten KI-gestützten Kundenservice. Weitere Funktionen der eigentlichen Website sind im Quellcode nicht eindeutig erkennbar.
- **Quellcode-Pfad:** `FlohmarktScanner/index.html`
- **Datum der Erstellung:** 22. März 2025

> **Hinweis zur Quellcode-Basis:** Der bereitgestellte Auszug aus `FlohmarktScanner/index.html` ist gekürzt und enthält die eigentliche Flohmarkt-Scanlogik nicht. Diese Dokumentation beschreibt deshalb ausschließlich die nachweislich vorhandene Support-Oberfläche. Aussagen über Anmeldung, Suchfilter, Benachrichtigungen, Preise, Konten oder gespeicherte Fundstücke wären anhand der vorliegenden Daten nicht belastbar.

---

## 1. Überblick

FlohmarktScanner enthält eine feste Chat-Schaltfläche am rechten unteren Bildschirmrand. Über diese Schaltfläche lässt sich ein Kundenservice-Fenster mit der Bezeichnung **„lamacHub Kundenservice“** öffnen.

Der Dienst wird im Fenster als **„KI-gestützter Support“** bezeichnet. Er kann Fragen in Textform entgegennehmen und Antworten anzeigen. Die Antworten werden als Markdown formatiert dargestellt.

### Bestätigte Funktionen

- Öffnen und Schließen des Kundenservice-Fensters
- Eingabe einer Supportanfrage
- Anzeige der gesendeten Nachricht
- Anzeige einer KI-Antwort
- Ladeanzeige während der Antwortverarbeitung
- Unterstützung von Markdown-Formatierungen in Antworten
- Anzeige von Links, Tabellen und Codeblöcken
- Verhinderung einer doppelten Initialisierung des Widgets
- Responsive Darstellung auf kleinen Bildschirmen

### Im Quellcode nicht eindeutig erkennbar

- Welche Funktionen FlohmarktScanner selbst anbiet
- Ob Flohmärkte, Suchbegriffe oder Benachrichtigungen bedient werden
- Ob eine Anmeldung erforderlich ist
- Ob der Chatverlauf dauerhaft gespeichert wird
- Welche fachlichen Fragen der Kundenservice konkret beantworten kann
- Ob der Support in andere Seiten eingebettet wird
- Ob eine Fehlerbehandlung oder Retry-Funktion nach Netzwerkfehlern vorhanden ist

---

## 2. Voraussetzungen

### Technische Voraussetzungen

Für die sichtbare Oberfläche wird ein aktueller Browser mit JavaScript-Unterstützung vorausgesetzt. Die Seite enthält außerdem eine mobile Layoutanpassung für schmale Bildschirme.

### Inhaltliche Voraussetzungen

Für die Verwendung des Chats ist keine Anmeldung im vorliegenden Quellcode zu sehen. Die Berechtigungs- oder Anmeldebedingungen der gesamten Website sind jedoch **im Quellcode nicht eindeutig erkennbar**.

### Internetverbindung

Die Chat-Antworten werden an einen externen KI-Service übermittelt. Eine funktionierende Internetverbindung ist deshalb zumindest für den vollständigen Chatablauf erforderlich.

---

## 3. Sichtbare Bereiche der Website

## 3.1 Kundenservice-Schaltfläche

Unten rechts befindet sich eine runde, grüne Schaltfläche mit einem Roboter-Symbol. Sie ist fest am Bildschirm positioniert und bleibt beim Scrollen sichtbar.

Die Schaltfläche besitzt die interne Bezeichnung **„Kundensupport öffnen“**.

## 3.2 Kundenservice-Fenster

Nach dem Öffnen erscheint rechts unten ein Chatfenster mit folgenden Bereichen:

### Kopfbereich

Der Kopfbereich enthält:

- **„lamacHub Kundenservice“**
- **„KI-gestützter Support“**
- eine Schaltfläche mit dem Zeichen **„×“** zum Schließen des Chats

### Nachrichtenbereich

Der Nachrichtenbereich ist scrollbar. Zu Beginn enthält er die Begrüßung:

> Hallo! Wie kann ich dir weiterhelfen?

Eigene Nachrichten erscheinen rechts in grüner Darstellung. Antworten des Supports erscheinen links in weißer Darstellung.

### Eingabebereich

Am unteren Rand des Fensters befindet sich:

- ein Textfeld mit dem Platzhalter **„Nachricht schreiben …“**
- eine runde grüne Sendeschaltfläche mit einem nach rechts zeigenden Pfeil

Das Eingabefeld kann maximal **1.800 Zeichen** aufnehmen. Eine Eingabe ist erforderlich; das Senden einer leeren Nachricht wird daher nicht vorgesehen.

---

## 4. Kundenservice Schritt für Schritt verwenden

### Schritt 1: Support öffnen

1. Rufen Sie die Website FlohmarktScanner auf.
2. Klicken Sie unten rechts auf die runde Schaltfläche mit dem Roboter-Symbol.
3. Das Fenster **„lamacHub Kundenservice“** öffnet sich.

### Schritt 2: Frage eingeben

1. Tippen Sie in das Feld **„Nachricht schreiben …“**.
2. Beschreiben Sie Ihr Anliegen möglichst konkret.
3. Prüfen Sie, ob die Eingabe die zulässige Länge von 1.800 Zeichen nicht überschreitet.

### Schritt 3: Nachricht senden

1. Klicken Sie auf die runde Sendeschaltfläche mit dem Pfeil.
2. Ihre Nachricht wird im Chatbereich angezeigt.
3. Während die Antwort vorbereitet wird, erscheint eine animierte Statusanzeige mit drei Punkten.
4. Die Antwort wird anschließend im Chatbereich dargestellt.

### Schritt 4: Antwort lesen

Antworten können verschiedene Markdown-Elemente enthalten:

- Überschriften
- Absätze
- Aufzählungen und nummerierte Listen
- fett, kursiv und durchgestrichener Text
- Inline-Code
- mehrzeilige Codeblöcke
- Tabellen
- Links
- Zitate und Trennlinien

Links öffnen sich in einem neuen Browser-Tab. Der Quellcode setzt dabei Sicherheitsattribute, um einen direkten Zugriff der verlinkten Seite auf das ursprüngliche Browserfenster zu verhindern.

### Schritt 5: Chat schließen

1. Klicken Sie oben rechts im Chatfenster auf **„×“**.
2. Das Fenster wird ausgeblendet.
3. Die Schaltfläche mit dem Roboter-Symbol bleibt sichtbar und ermöglicht ein erneutes Öffnen.

---

## 5. Eingaben und Ausgaben

## 5.1 Eingaben

Die Nutzerin oder der Nutzer kann Text in das Eingabefeld schreiben.

Bestätigte Einschränkungen:

- Maximale Länge: **1.800 Zeichen**
- Leere Eingaben werden nicht gesendet
- Die automatische Vervollständigung des Browsers ist deaktiviert
- Nach dem Absenden wird das Eingabefeld im vorgesehenen Normalfall erneut nutzbar

## 5.2 Ausgaben

Die Supportoberfläche kann Folgendes anzeigen:

1. die Begrüßung des Kundenservice,
2. die gesendete Nachricht,
3. eine Statusanzeige während der Verarbeitung,
4. die Antwort des KI-Services,
5. formatierte Antwortinhalte mit Überschriften, Listen, Tabellen, Links und Code,
6. eine Fehlermeldung, falls die Anfrage nicht erfolgreich verarbeitet werden konnte.

Die genaue Fehlermeldung und das konkrete Verhalten bei einem fehlgeschlagenen Netzwerkaufruf sind im gekürzten Quellcode nicht vollständig erkennbar.

---

## 6. Typische Probleme und Fehlerbehebung

## 6.1 Die Kundenservice-Schaltfläche ist nicht sichtbar

**Mögliche Ursache:** Der eingebettete HTML- oder RTF-Code wurde möglicherweise nicht korrekt als HTML interpretiert.

Im bereitgestellten Auszug steht der eigentliche HTML-Container in einer RTF-ähnlichen Textstruktur. Dadurch können Browser den normalen HTML-Dokumentaufbau beeinträchtigen.

**Prüfung:**

1. Öffnen Sie die Seite in einem aktuellen Browser.
2. Prüfen Sie, ob die Roboter-Schaltfläche unten rechts erscheint.
3. Falls nicht, aktualisieren Sie die Seite.
4. Löschen Sie den Browser-Cache und laden Sie die Seite erneut.
5. Verwenden Sie gegebenenfalls einen anderen aktuellen Browser.

**Wenn das Problem bleibt:** Die Einbettung sollte technisch geprüft werden. Im Quellcode ist außerdem eine mögliche Ursache für eine fehlerhafte Darstellung erkennbar: Der HTML-Inhalt steht innerhalb von RTF-Markierungen. Diese Markierungen müssen beim Einbetten in eine normale HTML-Datei entfernt werden.

---

## 6.2 Das Chatfenster öffnet sich nicht

**Mögliche Ursachen:**

- JavaScript ist im Browser deaktiviert.
- Der eingebettete Code wurde durch einen HTML- oder RTF-Formatfehler beschädigt.
- Ein anderer Script-Bereich auf der Seite verursacht einen JavaScript-Fehler.
- Das Widget wurde doppelt eingebettet und ist deshalb inaktiv.

**Fehlerbehebung:**

1. Laden Sie die Seite neu.
2. Prüfen Sie, ob JavaScript aktiviert ist.
3. Öffnen Sie die Entwicklerwerkzeuge des Browsers und prüfen Sie dort auf JavaScript-Fehler.
4. Stellen Sie sicher, dass das Widget nur einmal eingebunden wird.
5. Prüfen Sie, ob das HTML direkt nach dem öffnenden Container korrekt fortgesetzt wird.

Der Code enthält bereits einen Schutz gegen eine doppelte Initialisierung auf derselben Seite.

---

## 6.3 Die Nachricht wird nicht gesendet

**Mögliche Ursachen:**

- Das Eingabefeld ist leer.
- Die maximale Länge von 1.800 Zeichen wurde überschritten.
- Während einer laufenden Anfrage wird die Sendeschaltfläche deaktiviert.
- Die Internetverbindung ist nicht verfügbar.

**Fehlerbehebung:**

1. Klicken Sie in das Eingabefeld.
2. Geben Sie eine nicht leere Nachricht ein.
3. Kürzen Sie die Nachricht, falls sie sehr lang ist.
4. Warten Sie, bis eine vorherige Anfrage beantwortet wurde.
5. Prüfen Sie die Internetverbindung.
6. Laden Sie die Seite neu und senden Sie die Nachricht erneut.

---

## 6.4 Es erscheint keine oder nur eine unvollständige Antwort

**Mögliche Ursache:** Die Anfrage konnte nicht vollständig verarbeitet werden oder die Verbindung zum Supportdienst wurde unterbrochen.

**Fehlerbehebung:**

1. Warten Sie kurz, ob die Statusanzeige verschwindet.
2. Prüfen Sie die Internetverbindung.
3. Formulieren Sie die Frage möglichst kurz und eindeutig.
4. Senden Sie die Anfrage erneut.
5. Falls weiterhin keine Antwort erscheint, öffnen Sie die Seite neu.

Ob der Dienst automatisch eine erneute Anfrage startet, ist im gekürzten Quellcode nicht eindeutig erkennbar.

---

## 6.5 Der Chat passt nicht vollständig auf das Display

Das Fenster passt sich der verfügbaren Bildschirmhöhe an. Auf kleinen Bildschirmen nutzt es fast die gesamte Breite und besitzt einen separaten mobilen Abstand zum Bildschirmrand.

**Vorgehen:**

1. Drehen Sie das Gerät bei Bedarf in eine andere Ausrichtung.
2. Verkleinern Sie den Browserzoom, falls das Fenster zu klein wirkt.
3. Scrollen Sie im Nachrichtenbereich, um ältere Nachrichten zu erreichen.
4. Prüfen Sie, ob eine andere Browser-Erweiterung ebenfalls feste Elemente über der Webseite anzeigt.

---

## 6.6 Eine Antwort enthält keine Formatierung

**Mögliche Ursache:** Der KI-Dienst hat die Antwort ohne die erwartete Markdown-Syntax zurückgegeben.

Die Formatierung wird serverseitig durch die vom Dienst gelieferte Antwort bestimmt. Die lokale Oberfläche kann nur bereits vorhandene Markdown-Strukturen darstellen. Die genaue Qualitätssicherung der Antworten ist im Quellcode nicht eindeutig erkennbar.

---

## 7. Datenschutz und Berechtigungen

## 7.1 Übermittlung von Nachrichten

Der Chatcode übermittelt eingegebene Nachrichten an einen externen KI-gestützten Dienst. Dadurch können die eingegebenen Inhalte außerhalb der Website verarbeitet werden.

Es wird daher empfohlen:

- keine Passwörter oder Zugangsdaten einzugeben,
- keine personenbezogenen Daten zu übermitteln,
- keine geheimen Schlüssel oder Tokens zu nennen,
- keine sensiblen Zahlungs- oder Vertragsdaten zu senden.

Ob eine Einwilligung vor der ersten Nutzung eingefordert wird, ist im vorliegenden Auszug **nicht eindeutig erkennbar**.

## 7.2 Lokaler Chatverlauf

Im Quellcode ist ein lokaler Verlauf für die laufende Unterhaltung vorhanden. Ob und wie lange Nachrichten gespeichert werden, ist **im Quellcode nicht eindeutig erkennbar**.

Daher sollte nicht davon ausgegangen werden, dass ein Chatverlauf dauerhaft gespeichert, wiederhergestellt oder gelöscht werden kann. Eine sichtbare Schaltfläche zum Löschen des Verlaufs ist im dargestellten Fenster nicht vorhanden.

## 7.3 Externe Links

Antworten können Links enthalten. Diese öffnen in einem neuen Browser-Tab. Beim Anklicken gelten dann die Datenschutzbestimmungen und Sicherheitsregeln der jeweils verlinkten externen Seite.

## 7.4 HTML-Sicherheit

Die Antworten werden vor der Anzeige in HTML-sicherere Form umgewandelt. Unerwartete HTML-Tags aus der Antwort werden escaped. Links werden nur akzeptiert, wenn sie mit HTTP oder HTTPS beginnen.

Dies reduziert das Risiko, dass eine Antwort direkt beliebiges HTML oder Skripte in das Chatfenster einfügt. Es ersetzt jedoch keine fachliche Prüfung der inhaltlichen Richtigkeit der Antworten.

## 7.5 Berechtigungen und Zugangsschutz

Für den gezeigten Kundenservice
