<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: FlohmarktScanner -->
<!-- source-files: ["FlohmarktScanner/index.html"] -->

# FlohmarktScanner – Support-Dokumentation

**Website:** FlohmarktScanner  
**Vermuteter Zweck:** Der vorliegende Quellcode-Auszug enthält keinen vollständigen Anwendungsbereich der Website, sondern ausschließlich einen eingebetteten, KI-gestützten Kundenservice. Der Kundenservice soll Besuchern helfen, Fragen zur Nutzung von FlohmarktScanner zu beantworten.  
**Quellcode-Pfad:** `FlohmarktScanner/index.html`  
**Datum der Erstellung:** 2025

> **Hinweis zur Quellcode-Basis:** Die bereitgestellte Datei ist gekürzt. Daraus lässt sich nicht zuverlässig ableiten, welche weiteren Seiten, Funktionen oder Inhalte FlohmarktScanner enthält. Die folgende Dokumentation beschreibt daher nur die im sichtbaren Quellcode bestätigten Bestandteile.

---

## 1. Überblick

FlohmarktScanner bindet auf der Website einen Kundenservice-Chat mit der Bezeichnung **„lamacHub Kundenservice“** und dem Hinweis **„KI-gestützter Support“** ein.

Der Support-Chat erscheint standardmäßig als schwebende, runde Schaltfläche mit einem Smiley-Symbol in der rechten unteren Ecke der Seite. Nach dem Öffnen wird ein Chatfenster mit folgenden Bereichen angezeigt:

- Kopfzeile mit der Bezeichnung **„lamacHub Kundenservice“**
- Untertitel **„KI-gestützter Support“**
- Schaltfläche **„×“** zum Schließen des Chats
- Nachrichtenbereich
- Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“**
- Schaltfläche mit Pfeilsymbol zum Absenden der Nachricht

Die erste sichtbare Nachricht lautet:

> Hallo! Wie kann ich dir weiterhelfen?

Der Chat ist für Desktop- und mobile Bildschirmbreiten gestaltet. Auf kleinen Bildschirmen wird das Chatfenster fast über die gesamte Breite des sichtbaren Bereichs dargestellt.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die Nutzung des eingebetteten Chats werden im Quellcode folgende Voraussetzungen erkennbar:

- Die Website muss die Datei `index.html` zusammen mit dem eingebetteten JavaScript und CSS ausliefern.
- Der Browser muss JavaScript aktiviert haben.
- Für die Antworten des Kundenservices muss eine Verbindung zu einem externen KI-Dienst erreichbar sein.
- Der Browser muss moderne Standardfunktionen wie `fetch`, `URL` und `AbortController` unterstützen.

### 2.2 Inhaltliche Voraussetzungen

Der Kundenservice beantwortet Fragen zu FlohmarktScanner. Welche Wissensbasis, Produktinformationen oder Dokumentationen dem Dienst zur Verfügung stehen, ist im vorliegenden gekürzten Quellcode nicht eindeutig erkennbar.

### 2.3 Zugang und Berechtigungen

Im Quellcode ist **keine Anmeldung** für die Nutzung des Chats erkennbar. Der Chat ist im Quellcode ohne sichtbare Login-, Rollen- oder Kontoanforderung eingebunden.

Ob der externe KI-Dienst für alle Nutzer anonym zugänglich ist und ob serverseitig Berechtigungen oder Rate-Limits existieren, ist im Quellcode nicht eindeutig erkennbar.

---

## 3. Sichtbare Bereiche der Website

Da nur ein Auszug aus `FlohmarktScanner/index.html` vorliegt, sind nur die folgenden Website-Bereiche sicher dokumentierbar.

### 3.1 Kundenservice-Schaltfläche

In der rechten unteren Ecke befindet sich eine feste runde Schaltfläche mit einem Smiley-Symbol.

Die Schaltfläche besitzt die Barrierefreiheitsbezeichnung **„Kundensupport öffnen“**.

Sie ist:

- immer sichtbar,
- auf kleinen Bildschirmen etwas näher am Seitenrand positioniert,
- grün hinterlegt,
- per Maus oder Touch bedienbar.

### 3.2 Chatfenster

Nach dem Öffnen erscheint rechts unten ein Chatfenster mit dunkler Kopfzeile.

Die Kopfzeile enthält:

- **„lamacHub Kundenservice“**
- **„KI-gestützter Support“**
- die Schaltfläche **„×“** mit der Bezeichnung **„Chat schließen“**

Das Chatfenster ist auf Desktop-Geräten maximal 390 Pixel breit. Die Höhe richtet sich nach der verfügbaren Fensterhöhe.

### 3.3 Nachrichtenbereich

Der Nachrichtenbereich ist scrollbar. Neue Nachrichten werden automatisch nach unten scrollt.

Erwartete Darstellung:

- **Bot-Nachrichten** erscheinen links in einem weißen Bereich.
- **Eigene Nachrichten** erscheinen rechts in einem hellgrünen Bereich.
- Während eine Antwort geladen wird, erscheint eine animierte Statusanzeige mit drei Punkten.
- Die Statusanzeige ist als **„Kundenservice antwortet“** für Screenreader gekennzeichnet.

### 3.4 Eingabebereich

Am unteren Rand des Chatfensters befinden sich:

- ein Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“**,
- eine runde grüne Schaltfläche mit Pfeilsymbol zum Senden.

Das Eingabefeld:

- ist erforderlich,
- erlaubt maximal 1.800 Zeichen,
- unterstützt keine automatische Vervollständigung,
- erhält den Fokus sichtbar hervorgehoben.

---

## 4. Bedienung des Kundenservices

### 4.1 Chat öffnen

1. Rufen Sie FlohmarktScanner auf.
2. Suchen Sie in der rechten unteren Ecke nach der runden Schaltfläche mit dem Smiley-Symbol.
3. Klicken Sie auf die Schaltfläche oder wählen Sie sie per Tastatur beziehungsweise Screenreader aus.
4. Das Chatfenster **„lamacHub Kundenservice“** öffnet sich.

### 4.2 Eine Frage stellen

1. Tippen Sie Ihre Nachricht in das Feld **„Nachricht schreiben …“**.
2. Formulieren Sie die Frage möglichst konkret.
3. Klicken Sie auf die Pfeil-Schaltfläche oder drücken Sie die Eingabetaste, um das Formular abzusenden.
4. Ihre Nachricht erscheint rechts im Chat.
5. Während der Bearbeitung wird eine dreifache Statusanzeige angezeigt.
6. Die Antwort erscheint anschließend als Bot-Nachricht im Chat.

### 4.3 Antwort formatieren

Der Kundenservice kann Antworten in Markdown-ähnlicher Formatierung darstellen. Im Quellcode sind folgende Formatierungen erkennbar:

- Überschriften
- Absätze
- Aufzählungen und nummerierte Listen
- fett, kursiv und durchgestrichen
- Inline-Code
- Codeblöcke
- Zitate
- Tabellen
- Trennlinien
- HTTP- und HTTPS-Links

Links werden in einem neuen Tab geöffnet. Der Quellcode setzt dabei zusätzliche Sicherheitsattribute, um eine direkte Verknüpfung mit dem verlinkten Tab zu vermindern.

### 4.4 Chat schließen

1. Klicken Sie oben rechts im Chatfenster auf **„×“**.
2. Das Chatfenster wird ausgeblendet.
3. Die runde Smiley-Schaltfläche bleibt sichtbar und kann den Chat erneut öffnen.

### 4.5 Nachricht mit langem Inhalt eingeben

Das Eingabefeld besitzt eine maximale Länge von 1.800 Zeichen. Eine längere Eingabe sollte vom Browser verhindert oder gekürzt werden. Für ausführliche Informationen empfiehlt sich eine kurze Zusammenfassung mit der Bitte um eine gezielte Rückfrage.

---

## 5. Eingaben und Ausgaben

### 5.1 Eingaben

Der Besucher kann ausschließlich Text in das Chat-Eingabefeld eingeben.

Bestätigte Einschränkungen:

- Das Feld ist erforderlich.
- Leere Nachrichten können nicht versendet werden.
- Die maximale Länge beträgt 1.800 Zeichen.
- Es gibt im sichtbaren Code keine Datei-, Bild- oder Audioanhang-Funktion.
- Es gibt keine sichtbare Auswahlfunktion für Kategorien oder vordefinierte Fragen.

### 5.2 Verarbeitung der Eingaben

Der JavaScript-Code:

1. verhindert den normalen Seiten-Neuladevorgang beim Absenden des Formulars,
2. fügt die Nachricht als Textelement zum Chat hinzu,
3. deaktiviert die Sendeschaltfläche während der laufenden Anfrage,
4. sendet die Nachricht sowie den bisherigen Chatverlauf an einen externen KI-Dienst,
5. zeigt währenddessen die Statusanzeige,
6. fügt die Antwort als Bot-Nachricht ein,
7. aktiviert die Sendeschaltfläche anschließend wieder.

Wie genau der übertragene Chatverlauf gespeichert oder verarbeitet wird, ist im gekürzten Quellcode nicht vollständig erkennbar.

### 5.3 Ausgaben

Der Kundenservice liefert formatierte Textantworten. Während der Verarbeitung wird eine Statusanzeige eingeblendet.

Ob Antworten aus einer festen Wissensbasis, aus der FlohmarktScanner-Dokumentation oder allgemein aus einem Sprachmodell stammen, ist im Quellcode nicht eindeutig erkennbar. Der Titel „KI-gestützter Support“ bestätigt lediglich den Einsatz eines KI-gestützten Systems.

---

## 6. Datenschutz und Berechtigungen

### 6.1 Übertragung an einen externen Dienst

Der Chat sendet Anfragen an einen externen KI-Dienst. Dadurch können eingegebene Inhalte und der übermittelte Gesprächsverlauf an diesen Dienst übertragen werden.

Der genaue Empfänger, dessen Datenverarbeitung, Speicherdauer, Löschfrist und Rechtsgrundlage sind im vorliegenden gekürzten Quellcode nicht eindeutig erkennbar.

### 6.2 Empfehlung für sensible Inhalte

Geben Sie im Chat keine geheimen oder sensiblen Informationen ein, insbesondere:

- Passwörter,
- API-Schlüssel,
- Zugriffstoken,
- vollständige Kontodaten,
- Zahlungsdaten,
- Gesundheitsdaten,
- vertrauliche interne Informationen.

Ob der Dienst solche Inhalte protokolliert oder für spätere Verarbeitung speichert, ist im Quellcode nicht eindeutig erkennbar.

### 6.3 Lokale Verarbeitung

Der sichtbare Nachrichtentext wird zunächst lokal im Browser als Chatnachricht dargestellt. Die eigentliche Antwortgenerierung erfolgt nach dem im Code erkennbaren Ablauf jedoch über einen externen Dienst.

### 6.4 HTML- und Link-Sicherheit

Der Quellcode enthält mehrere Schutzmechanismen:

- Antworten werden vor der HTML-Darstellung escaped.
- Eigene HTML-Tags in KI-Antworten werden dadurch nicht ungefiltert übernommen.
- Links sind nur bei den Protokollen `http:` und `https:` erlaubt.
- Andere Linkformate, etwa `javascript:`, werden verworfen.
- Extern geöffnete Links erhalten die Attribute `noopener` und `noreferrer`.

Diese Maßnahmen reduzieren das Risiko von eingebettetem HTML und unsicheren Linkprotokollen. Sie ersetzen keine vollständige Sicherheitsprüfung des externen Dienstes.

### 6.5 Zugriffsberechtigung

Im Quellcode ist keine Anmeldung oder Rollenprüfung für den Support-Chat erkennbar. Das bedeutet: Der Chat ist technisch für jeden Besucher erreichbar, der die Seite mit aktiviertem JavaScript lädt.

Ob der externe Dienst zusätzliche Zugriffsbeschränkungen anwendet, ist im Quellcode nicht eindeutig erkennbar.

---

## 7. Typische Probleme und Fehlerbehebung

### 7.1 Der Kundenservice erscheint nicht

**Mögliche Ursache:** JavaScript ist deaktiviert, die HTML-Datei wurde nicht vollständig geladen oder die Website liefert die eingebetteten Dateien nicht korrekt aus.

**Abhilfe:**

1. Laden Sie die Seite vollständig neu.
2. Prüfen Sie, ob JavaScript in den Browser-Einstellungen aktiviert ist.
3. Aktualisieren Sie die Seite.
4. Öffnen Sie die Website in einem aktuellen Browser.
5. Prüfen Sie, ob der restliche Inhalt der Website korrekt dargestellt wird.

Wenn auch der übrige Inhalt fehlerhaft erscheint, liegt das Problem wahrscheinlich nicht ausschließlich am Kundenservice.

### 7.2 Das Chatfenster öffnet sich nicht

**Abhilfe:**

1. Klicken Sie die Smiley-Schaltfläche einmal und warten Sie kurz.
2. Prüfen Sie, ob eine Tastaturbedienung möglich ist: Tab-Taste verwenden und die Schaltfläche mit Enter oder Leertaste aktivieren.
3. Deaktivieren Sie vorübergehend aggressive Browser-Erweiterungen, insbesondere Inhaltsblocker, und laden Sie die Seite neu.
4. Testen Sie einen anderen aktuellen Browser.

### 7.3 Eine Nachricht wird nicht gesendet

**Mögliche Ursachen:**

- Das Eingabefeld ist leer.
- Die maximale Länge von 1.800 Zeichen wurde erreicht.
- Die Verbindung zum externen KI-Dienst ist nicht verfügbar.
- Eine vorherige Anfrage wird noch verarbeitet.

**Abhilfe:**

1. Prüfen Sie, ob Text im Eingabefeld sichtbar ist.
2. Kürzen Sie die Nachricht bei Bedarf.
3. Warten Sie, bis die Statusanzeige verschwunden ist.
4. Senden Sie die Nachricht erneut.
5. Prüfen Sie die Internetverbindung.
6. Laden Sie die Seite neu, wenn der Status dauerhaft sichtbar bleibt.

### 7.4 Die Antwort dauert sehr lange

**Mögliche Ursache:** Der externe KI-Dienst ist langsam, vorübergehend nicht erreichbar oder die Anfrage ist ungewöhnlich umfangreich.

**Abhilfe:**

1. Warten Sie zunächst, bis die laufende Anfrage abgeschlossen ist.
2. Senden Sie währenddessen keine weiteren Nachrichten.
3. Verwenden Sie eine kürzere und eindeutigere Frage.
4. Prüfen Sie die Internetverbindung.
5. Laden Sie die Seite neu, wenn die Anfrage lange ohne Ergebnis bleibt.

### 7.5 Es erscheint eine allgemeine Fehlermeldung

Im gekürzten Quellcode ist der genaue Wortlaut der Fehlermeldung nicht vollständig erkennbar.

**Abhilfe:**

1. Notieren Sie sich
