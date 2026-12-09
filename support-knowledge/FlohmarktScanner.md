<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: FlohmarktScanner -->
<!-- source-files: ["FlohmarktScanner/index.html"] -->

# FlohmarktScanner – Support-Dokumentation

**Vermuteter Zweck:** FlohmarktScanner ist eine Website mit einem integrierten, KI-gestützten Kundenservice-Chat. Der Quellcode-Auszug zeigt jedoch nur den Kundensupport und keine eindeutigen Funktionen für die eigentliche Flohmarktsuche. Im Quellcode nicht eindeutig erkennbar sind daher insbesondere Such-, Filter-, Angebots- oder Kontofunktionen.

**Quellcode-Pfad:** `FlohmarktScanner/index.html`

**Datum der Erstellung:** 18.03.2025

> **Hinweis zur Quellcodebasis:** Der bereitgestellte Auszug ist gekürzt. Die Darstellung und die grundlegende Bedienlogik des Chats sind erkennbar; der vollständige Kommunikationsablauf mit dem externen KI-Dienst sowie der übrige Inhalt der Website sind jedoch nicht vollständig einsehbar.

---

## 1. Überblick

FlohmarktScanner enthält eine fest positionierte Support-Schaltfläche am rechten unteren Bildschirmrand. Über diese Schaltfläche lässt sich ein Chatfenster mit der Bezeichnung **„lamacHub Kundenservice“** öffnen.

Der Chat bietet:

- eine begrüßende Systemnachricht,
- ein Eingabefeld für Supportanfragen,
- eine Schaltfläche zum Absenden,
- eine KI-gestützte Antwortfunktion,
- die Darstellung strukturierter Antworten mit Überschriften, Listen, Tabellen, Links, Zitatblöcken und Codeblöcken,
- eine Ladeanzeige, während eine Antwort erstellt wird,
- eine Chat-Historie für die laufende Unterhaltung.

Die Chat-Historie wird im Browser im Arbeitsspeicher des Seitenaufrufs gehalten. Ob und wie lange sie serverseitig gespeichert wird, ist im Quellcode nicht eindeutig erkennbar.

---

## 2. Voraussetzungen

Für die sichtbare Bedienung benötigen Besucher:

- einen modernen Browser mit JavaScript,
- eine Internetverbindung, wenn die KI-Antwort vom externen Kundenservice-Dienst abgerufen werden soll,
- eine Bildschirmfläche, auf der das Chatfenster und der Eingabebereich sichtbar angezeigt werden können.

Für das Verfassen einer Nachricht gelten folgende Vorgaben:

- Das Eingabefeld ist **erforderlich**.
- Eine Nachricht darf höchstens **1.800 Zeichen** lang sein.
- Eine Eingabe kann über die Schaltfläche mit dem Pfeil-Symbol gesendet werden.

Ob eine Anmeldung, ein Konto oder eine Einwilligung für die Nutzung des KI-Dienstes erforderlich ist, ist im Quellcode nicht eindeutig erkennbar.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Kundensupport-Schaltfläche

Unten rechts befindet sich eine runde grüne Schaltfläche mit einem Smiley-Symbol.

Sie dient zum Öffnen des Kundenservice-Fensters. Auf kleinen Bildschirmen wird sie näher am unteren und rechten Rand positioniert.

Die Schaltfläche besitzt die Barrierefreiheitsbezeichnung **„Kundensupport öffnen“**.

### 3.2 Chatfenster

Nach dem Öffnen erscheint rechts unten ein rechteckiges Fenster mit der Überschrift:

- **„lamacHub Kundenservice“**
- **„KI-gestützter Support“**

Oben rechts befindet sich ein **„×“** zum Schließen des Chats. Die Schaltfläche besitzt die Barrierefreiheitsbezeichnung **„Chat schließen“**.

### 3.3 Nachrichtenbereich

Der mittlere Bereich zeigt den Chatverlauf. Neue Nachrichten werden unten angefügt, und der Bereich scrollt automatisch zum Ende.

Die erste sichtbare Nachricht lautet:

> Hallo! Wie kann ich dir weiterhelfen?

Eigene Nachrichten erscheinen rechts in einem hellgrünen Feld. Antworten des Kundenservice erscheinen links in einem weißen Feld.

Während der Kundenservice antwortet, wird eine animierte Statusanzeige mit drei Punkten eingeblendet. Sie ist für Screenreader als **„Kundenservice antwortet“** gekennzeichnet.

### 3.4 Eingabebereich

Im unteren Bereich des Chatfensters befindet sich ein Eingabefeld mit dem Platzhalter:

> Nachricht schreiben …

Rechts daneben befindet sich eine runde Schaltfläche mit einem Pfeil-Symbol. Sie dient zum Absenden der Nachricht.

Das Eingabefeld ist bei geöffnetem Chat in der Regel automatisch fokussiert. Die sichtbare Sendeschaltfläche wird deaktiviert, während bereits eine Anfrage verarbeitet wird.

---

## 4. Kundenservice Schritt für Schritt nutzen

### 4.1 Chat öffnen

1. Scrollen Sie bei Bedarf zur rechten unteren Ecke der Website.
2. Klicken Sie auf die grüne Schaltfläche mit dem Smiley-Symbol.
3. Das Fenster **„lamacHub Kundenservice“** öffnet sich.
4. Prüfen Sie, ob die Begrüßung **„Hallo! Wie kann ich dir weiterhelfen?“** angezeigt wird.

### 4.2 Eine Frage eingeben

1. Klicken Sie in das Feld **„Nachricht schreiben …“**.
2. Geben Sie Ihre Frage oder Ihr Anliegen ein.
3. Halten Sie die Nachricht unter der Grenze von 1.800 Zeichen.
4. Klicken Sie auf die Pfeil-Schaltfläche rechts neben dem Eingabefeld.

Alternativ kann die Eingabe mit der Eingabetaste beziehungsweise dem Drücken der Eingabetaste in Formulare abgeschickt werden. Dies hängt vom Browser ab und ist im gekürzten Quellcode-Auszug nicht vollständig nachprüfbar.

### 4.3 Antwort abwarten

1. Ihre Nachricht wird im Chatverlauf angezeigt.
2. Während die Antwort geladen wird, erscheint eine Statusanzeige mit drei animierten Punkten.
3. Sobald die Antwort vorliegt, wird die Statusanzeige durch die Antwort des Kundenservice ersetzt.
4. Der Nachrichtenbereich scrollt automatisch zum Ende.

### 4.4 Chat schließen

1. Klicken Sie oben rechts im Chatfenster auf **„×“**.
2. Der Chat wird ausgeblendet.
3. Die grüne Support-Schaltfläche bleibt unten rechts sichtbar.

Ein erneutes Öffnen setzt die Chat-Oberfläche wieder ein. Ob dadurch auch die Unterhaltung fortgesetzt wird, hängt vom Umgang mit der im JavaScript angelegten Historie ab. Der gekürzte Quellcode-Auszug lässt dies nicht eindeutig erkennen.

---

## 5. Eingaben und Ausgaben

### 5.1 Eingabe

Das Chatformular akzeptiert ausschließlich eine einzeilige Textnachricht.

| Merkmal | Bestätigtes Verhalten |
|---|---|
| Pflichtfeld | Ja |
| Maximale Länge | 1.800 Zeichen |
| Zeilenumbruch im Textfeld | Im sichtbaren Eingabefeld nicht ausdrücklich vorgesehen |
| Anhänge oder Dateiupload | Nicht erkennbar |
| Spracheingabe | Im Quellcode nicht eindeutig erkennbar |
| Automatische Vervollständigung | Deaktiviert (`autocomplete="off"`) |

### 5.2 Ausgabe

Antworten des Kundenservice können folgenden Formaten verwenden:

- Überschriften der Ebenen 1 bis 4,
- fett, kursiv, fett-kursiv und durchgestrichen,
- unnummerierte und nummerierte Listen,
- Tabellen,
- Zitatblöcke,
- horizontale Trennlinien,
- Inline-Code,
- mehrzeilige Codeblöcke,
- HTTP- und HTTPS-Links.

Links werden in einem neuen Tab geöffnet. Nicht erlaubte Linkprotokolle werden nicht als Link übernommen.

---

## 6. Datenschutz und Berechtigungen

### 6.1 Verarbeitung von Nachrichten

Der Quellcode zeigt, dass Nachrichten an einen externen KI-gestützten Kundenservice übertragen werden. Eine mögliche Adresse oder Konfiguration eines Geheimniswerts wurde in dieser Dokumentation aus Sicherheitsgründen nicht wiedergegeben.

Damit eine Antwort entstehen kann, wird die eingegebene Nachricht grundsätzlich an diesen externen Dienst übermittelt. Es ist daher ratsam, keine besonders sensiblen Daten einzugeben, darunter:

- Passwörter,
- API-Schlüssel oder Tokens,
- Zahlungsdaten,
- Gesundheitsdaten,
- personenbezogene Informationen Dritter,
- interne oder vertrauliche Dokumente.

### 6.2 Chat-Historie

Im Browser wird eine Chat-Historie für die laufende Unterhaltung vorgehalten. Diese wird offenbar zur Übermittlung des Gesprächszusammenhangs an den KI-Dienst verwendet.

Ob und für wie lange Inhalte beim externen Dienst gespeichert, zu Trainingszwecken verwendet oder durch andere Auftragsverarbeitende verarbeitet werden, ist im vorliegenden Quellcode nicht eindeutig erkennbar.

### 6.3 lokale Speicherung

Eine dauerhafte Speicherung im Browser, beispielsweise in `localStorage` oder Cookies, ist im sichtbaren Auszug nicht erkennbar. Ob die Seite oder nachgeladene Skripte solche Mechanismen verwenden, lässt sich wegen der Kürzung nicht vollständig feststellen.

### 6.4 Sicherheit der Antwortdarstellung

Antworten werden vor der HTML-Ausgabe maskiert. Die vorgesehene Verarbeitung reduziert damit das Risiko, dass HTML aus einer Antwort direkt als Skript ausgeführt wird.

Zusätzlich werden bei Links nur die Protokolle `http:` und `https:` zugelassen. Die Dokumentation kann dennoch keine vollständige Sicherheitsprüfung des externen Dienstes oder der gesamten Website ersetzen.

---

## 7. Typische Probleme und Fehlerbehebung

### 7.1 Die Support-Schaltfläche ist nicht sichtbar

1. Prüfen Sie, ob die gesamte Seite geladen wurde.
2. Scrollen Sie zur rechten unteren Ecke.
3. Verkleinern Sie den Browserzoom, falls Elemente außerhalb des sichtbaren Bereichs liegen.
4. Laden Sie die Seite neu.
5. Prüfen Sie, ob JavaScript im Browser blockiert wird.

Wenn die Schaltfläche trotz vollständiger Darstellung fehlt, kann dies an einem JavaScript-Fehler oder einer fehlerhaften Einbindung des Chat-Codes liegen.

### 7.2 Das Chatfenster öffnet sich nicht

1. Klicken Sie die Schaltfläche genau einmal an.
2. Warten Sie kurz, falls die Seite noch lädt.
3. Laden Sie die Seite neu.
4. Öffnen Sie die Browser-Entwicklerkonsole und prüfen Sie, ob JavaScript-Fehler angezeigt werden.
5. Prüfen Sie, ob Inhaltsblocker, Erweiterungen oder Sicherheitsrichtlinien Skripte blockieren.

### 7.3 Das Chatfenster ist geöffnet, reagiert aber nicht auf Eingaben

1. Klicken Sie direkt in das Eingabefeld **„Nachricht schreiben …“**.
2. Schreiben Sie einen kurzen Testtext.
3. Versuchen Sie, die Nachricht über die Pfeil-Schaltfläche zu senden.
4. Prüfen Sie, ob die Sendeschaltfläche deaktiviert ist. In diesem Fall wartet der Chat möglicherweise noch auf eine vorherige Anfrage.
5. Laden Sie die Seite neu, wenn die Anzeige dauerhaft im Status **„Kundenservice antwortet“** stehen bleibt.

### 7.4 Es erscheint keine Antwort

Mögliche Ursachen sind:

- keine oder unterbrochene Internetverbindung,
- eine Störung oder Überlastung des externen KI-Dienstes,
- eine blockierte Anfrage durch Browser, Netzwerk oder Sicherheitssoftware,
- ein Fehler bei der Verarbeitung der Antwort.

Gehen Sie wie folgt vor:

1. Prüfen Sie die Internetverbindung.
2. Laden Sie die Seite neu und senden Sie die Frage erneut.
3. Wiederholen Sie die Anfrage in einem privaten Browserfenster.
4. Testen Sie nach Möglichkeit ein anderes Netzwerk oder Gerät.
5. Formulieren Sie die Anfrage kürzer und ohne Tabellen oder Codeblöcke.

### 7.5 Die Nachricht wird nicht gesendet

1. Stellen Sie sicher, dass das Eingabefeld nicht leer ist.
2. Prüfen Sie die Länge der Nachricht; sie darf maximal 1.800 Zeichen enthalten.
3. Klicken Sie auf die Pfeil-Schaltfläche, statt nur die Eingabetaste zu verwenden.
4. Warten Sie, bis eine vorherige Anfrage abgeschlossen ist.
5. Klicken Sie bei einem sichtbaren Ladehinweis nicht erneut auf Senden.

### 7.6 Antworten sehen ungewöhnlich formatiert aus

Der Kundenservice interpretiert Antworten als Markdown. Probleme können entstehen, wenn:

-特殊 Markdown-Zeichen verwendet werden,
- Tabellen unvollständig aufgebaut sind,
- Links ein nicht erlaubtes Protokoll verwenden,
- Text in einem Codeblock beginnt, aber nicht passend beendet wird,
- die Formatierung durch die verwendete Markdown-Syntax nicht eindeutig ist.

Versuchen Sie eine kürzere, klarer gegliederte Formulierung ohne Markdown-Sonderzeichen.

### 7.7 Der Chat ist auf kleinen Bildschirmen schwer zu bedienen

1. Drehen Sie das Gerät bei Bedarf in die Querformatung.
2. Verwenden Sie die Systemeinstellung zum Vergrößern beziehungsweise Verkleinern.
3. Tippen Sie direkt auf das Eingabefeld, um die Tastatur zu öffnen.
4. Schließen Sie die Tastatur nach dem Senden, um den Verlauf besser sehen
