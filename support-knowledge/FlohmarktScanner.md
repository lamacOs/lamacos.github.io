<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: FlohmarktScanner -->
<!-- source-files: ["FlohmarktScanner/index.html"] -->

# FlohmarktScanner – Support-Dokumentation

**Vermuteter Zweck:** Der Quellcode enthält einen KI-gestützten Kundenservice-Chat für die Website „FlohmarktScanner“.  
**Repository-Pfad:** `FlohmarktScanner`  
**Quellcode-Pfad:** `FlohmarktScanner/index.html`  
**Datum der Erstellung:** 2025-03-08

> **Hinweis zu den Quellcode-Auszügen:** Die Analyse basiert auf den bereitgestellten, teilweise gekürzten Ausschnitten. Funktionen, die im sichtbaren Code nicht eindeutig belegt sind, werden ausdrücklich als solche gekennzeichnet.

---

## 1. Überblick

FlohmarktScanner enthält in `index.html` einen fest positionierten Kundensupport-Chat mit der Bezeichnung **„lamacHub Kundenservice“** und dem Untertitel **„KI-gestützter Support“**.

Der Support-Chat soll Besuchern offenbar ermöglichen, Fragen in einem Chat-Fenster zu stellen und Antworten von einem externen KI-Dienst zu erhalten.

Die eigentliche fachliche Funktionalität von FlohmarktScanner – beispielsweise die Suche nach Flohmarkt-Terminen, eine Artikelsuche oder eine Merkliste – ist im bereitgestellten Quellcode-Auszug nicht erkennbar. Die Dokumentation beschreibt daher nur den tatsächlich sichtbaren Kundensupport-Bereich.

---

## 2. Voraussetzungen

Für die Nutzung des eingebauten Chats sind keine Anmeldung und kein Konto im vorliegenden Quellcode erforderlich.

Voraussetzungen sind:

1. Eine aktuelle Website-Version, die den Quellcode aus `FlohmarktScanner/index.html` enthält.
2. Ein moderner Browser mit JavaScript-Aktivierung.
3. Für den Abruf von Antworten eine erreichbare Internetverbindung, da der Chat für die Kommunikation einen externen Webdienst nutzt.

Die vollständige Übertragung an den externen Dienst ist im gekürzten Quellcode-Auszug nicht nachvollziehbar. Es ist daher **im Quellcode nicht eindeutig erkennbar**, welche technischen Daten neben der Chatnachricht übermittelt werden.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Kundensupport-Schaltfläche

In der rechten unteren Ecke des Browserfensters befindet sich eine runde grüne Schaltfläche mit einem Smiley-Symbol.

Die Schaltfläche besitzt die zugängliche Bezeichnung **„Kundensupport öffnen“**. Sie öffnet den Kundenservice-Chat.

Auf kleinen Bildschirmen wird die Schaltfläche näher an den Rand des Fensters positioniert.

### 3.2 Chat-Fenster

Nach dem Öffnen erscheint ein Chat-Fenster mit folgenden Bestandteilen:

- **Titel:** „lamacHub Kundenservice“
- **Untertitel:** „KI-gestützter Support“
- **Nachrichtenbereich**
- **Eingabefeld** mit der Beschriftung „Nachricht schreiben …“
- **Senden-Schaltfläche** mit einem Papierflügel-Symbol
- **Schließen-Schaltfläche** mit einem „×“

Das Chat-Fenster ist rechts unten positioniert und auf Mobilgeräten fast für die gesamte verfügbare Breite vorgesehen.

### 3.3 Nachrichtenbereich

Beim Öffnen des Chats ist eine Begrüßung des Kundenservice sichtbar:

> „Hallo! Wie kann ich dir weiterhelfen?“

Eigene Nachrichten werden in einem grünen Feld rechts angezeigt. Antworten des Kundenservice erscheinen in einem weißen Feld links.

Während eine Antwort vorbereitet wird, ist eine animierte Statusanzeige mit drei Punkten vorgesehen. Sie trägt die zugängliche Bezeichnung **„Kundenservice antwortet“**.

Der Bereich lässt sich vertikal scrollen. Nach dem Eingang einer Nachricht oder Antwort wird automatisch zum Ende des Verlaufs gescrollt.

---

## 4. Bedienung des Kundenservice-Chats

### 4.1 Chat öffnen

1. Öffnen Sie die Website „FlohmarktScanner“.
2. Klicken Sie unten rechts auf die runde Schaltfläche mit dem Smiley-Symbol.
3. Das Fenster „lamacHub Kundenservice“ öffnet sich.
4. Lesen Sie die Begrüßung im Nachrichtenbereich.

### 4.2 Eine Nachricht senden

1. Klicken Sie in das Eingabefeld **„Nachricht schreiben …“**.
2. Geben Sie Ihre Frage oder Beschreibung des Problems ein.
3. Klicken Sie auf die runde Schaltfläche mit dem Papierflügel-Symbol.
4. Ihre Nachricht erscheint im Chatverlauf.
5. Während die Antwort erstellt wird, kann die Statusanzeige „Kundenservice antwortet“ erscheinen.
6. Die fertige Antwort wird im Chat angezeigt.

Der Code sieht für das Eingabefeld eine maximale Länge von **1.800 Zeichen** sowie eine automatische Vervollständigung deaktiviert vor. Leere Nachrichten werden vom Formular abgewiesen.

Ob zusätzlich die Taste **Enter** zum Senden führt, ist im gekürzten Quellcode-Auszug nicht eindeutig erkennbar.

### 4.3 Chat schließen

Klicken Sie oben rechts im Chat-Fenster auf **„×“**. Der Bereich wird ausgeblendet und die Smiley-Schaltfläche bleibt geöffnet beziehungsweise wieder sichtbar.

Ob der Chat beim Schließen vollständig zurückgesetzt wird, ist im Quellcode nicht eindeutig erkennbar.

---

## 5. Eingaben, Ausgaben und Grenzen

### 5.1 Nachrichteneingabe

Besucher können Textnachrichten eingeben. Der sichtbare Platzhalter lautet:

> „Nachricht schreiben …“

Bestätigt sind:

- erforderliche Eingabe,
- maximale Länge von 1.800 Zeichen,
- deaktivierte Browser-Autovervollständigung,
- Übernahme der Nachricht als Text in den Chatverlauf.

Dateien, Bilder, Sprachnachrichten, Anhänge und erweiterte Eingabefelder sind im sichtbaren Quellcode nicht vorhanden.

### 5.2 Antwortformatierung

Antworten können im Chat in verschiedenen Formaten dargestellt werden. Der Quellcode unterstützt:

- Überschriften der Ebenen 1 bis 4,
- Fett- und Kursivschrift,
- durchgestrichenen Text,
- Inline-Code,
- Codeblöcke,
- nummerierte und unnummerierte Listen,
- Zitate,
- Tabellen,
- horizontale Linien,
- Markdown-Links,
- automatisch erkannte HTTP- und HTTPS-Adressen.

Die Unterstützung dieser Formatierungen ist im Quellcode eindeutig erkennbar. Welche Inhalte der externe Dienst tatsächlich erzeugt, hängt vom KI-Dienst ab.

### 4.3 Sicherheit bei Antwortinhalten

Der Quellcode maskiert eingehende Antwortinhalte, bevor sie in HTML übersetzt werden. Direkte HTML-Tags aus einer Antwort werden dadurch nicht ungeprüft übernommen.

Links werden nur erzeugt, wenn die Adresse mit `http://` oder `https://` beginnt. Geöffnete Links verwenden ein neues Browser-Tab-Fenster und schützen den Verweis vor unerwünschtem Zugriff auf das ursprüngliche Fenster.

Diese Maßnahmen reduzieren das Risiko von HTML-Einschleusung über Antworttexte. Dennoch kann eine KI-Antwort sachlich unzutreffend oder irreführend sein. Verlässliche rechtliche, finanzielle oder sicherheitskritische Entscheidungen sollten nicht allein auf einer automatisierten Antwort beruhen.

---

## 6. Mobile Darstellung und Barrierefreiheit

### 6.1 Mobile Darstellung

Bis zu einer Bildschirmbreite von 480 Pixeln gilt:

- Das Chat-Fenster nutzt fast die gesamte Breite des sichtbaren Bereichs.
- Die Position wird an den mobilen Bildschirmrand angepasst.
- Die Höhe wird auf den verfügbaren vertikalen Raum begrenzt.
- Der Nachrichtenbereich bleibt scrollbar.

Die Anwendung berücksichtigt außerdem die Einstellung „Bewegung reduzieren“. Bei aktivierter Systemeinstellung werden die Einblendanimation und die springende Statusanzeige abgeschaltet.

### 6.2 Unterstützte Bedienung und Screenreader

Im Quellcode sind mehrere Barrierefreiheitsmerkmale erkennbar:

- Die Support-Schaltfläche besitzt die aria-Beschriftung „Kundensupport öffnen“.
- Die Schließen-Schaltfläche besitzt die aria-Beschriftung „Chat schließen“.
- Das Eingabefeld besitzt die aria-Beschriftung „Deine Nachricht“.
- Die Senden-Schaltfläche besitzt die aria-Beschriftung „Nachricht senden“.
- Der Nachrichtenbereich ist als Live-Bereich mit der Relevantheit „additions“ gekennzeichnet.
- Die Statusanzeige während einer laufenden Antwort besitzt die Rolle „status“.

Ob alle Bestandteile in jedem Screenreader vollständig und ohne zusätzliche manuelle Bedienung funktionieren, kann aus dem Quellcode nicht abschließend beurteilt werden.

---

## 7. Typische Probleme und Fehlerbehebung

### 7.1 Der Kundensupport-Button ist nicht sichtbar

**Mögliche Ursache:** Der eingebettete Code wurde nicht vollständig geladen oder die Seite ist durch den bereitgestellten Quellcode fehlerhaft eingebunden.

**Prüfung:**

1. Laden Sie die Seite vollständig neu.
2. Prüfen Sie, ob JavaScript im Browser aktiviert ist.
3. Öffnen Sie die Seite in einem aktuellen Browser.
4. Prüfen Sie, ob unten rechts die grüne Schaltfläche mit dem Smiley erscheint.
5. Falls sie fehlt, prüfen Sie die Browserkonsole auf JavaScript- oder Syntaxfehler.

### 7.2 Die Seite zeigt Textfragmente wie RTF-Markierungen

Im bereitgestellten Quellcode beginnt der HTML-Inhalt nach dem Dokumentkopf mit RTF-artigen Steuerzeichen und Markup. Dadurch können im Browser sichtbare Textfragmente wie `\rtf1`, `\ansi` oder ähnliche Steuersequenzen erscheinen.

**Vorgehen:**

1. Öffnen Sie die Seite mit einem normalen Browser.
2. Prüfen Sie, ob die Ausgabe auch ohne den Kundensupport weiterhin fehlerhaft ist.
3. Falls ja, muss die HTML-Einbettung serverseitig bereinigt werden.
4. Der problematische Abschnitt sollte ausschließlich aus gültigem HTML bestehen und darf keine RTF- oder Editor-Steuerzeichen enthalten.
5. Beseitigen Sie außerdem versehentliche Rückstriche vor Anführungszeichen und spitzen Klammern, da diese zu einem gültigen HTML-Dokument gehören.

Die genaue Serverkonfiguration ist im Quellcode nicht eindeutig erkennbar.

### 7.3 Der Chat lässt sich nicht öffnen

1. Klicken Sie direkt auf das Smiley-Symbol.
2. Prüfen Sie, ob JavaScript aktiviert ist.
3. Falls die Seite zuvor durch einen Browser-Erweiterung oder Script blockiert wurde, deaktivieren Sie diese für die Testseite vorübergehend.
4. Laden Sie die Seite neu.
5. Prüfen Sie die Browserkonsole auf Fehler beim Initialisieren des Chats.

Ein JavaScript-Fehler kann die gesamte Initialisierung verhindern. Die konkrete Fehlermeldung ist im bereitgestellten Ausschnitt nicht enthalten.

### 7.4 Eine Nachricht wird nicht gesendet

1. Prüfen Sie, ob das Eingabefeld leer ist. Eine leere Nachricht wird nicht versendet.
2. Prüfen Sie, ob die Nachricht höchstens 1.800 Zeichen lang ist.
3. Klicken Sie auf das Papierflügel-Symbol.
4. Warten Sie, bis die Statusanzeige verschwindet.
5. Falls die Schaltfläche deaktiviert erscheint, kann bereits eine Anfrage verarbeitet werden. Warten Sie den Abschluss ab.

### 7.5 Es erscheint keine Antwort

Mögliche Ursachen sind eine fehlende Internetverbindung, ein nicht erreichbarer externer Dienst oder eine zu lange Bearbeitungszeit.

**Prüfung:**

1. Testen Sie eine andere Website, um die Internetverbindung zu prüfen.
2. Laden Sie FlohmarktScanner neu.
3. Senden Sie eine kurze Testnachricht.
4. Beobachten Sie, ob die Statusanzeige „Kundenservice antwortet“ erscheint.
5. Falls sie dauerhaft sichtbar bleibt oder eine Fehlermeldung erscheint, prüfen Sie die Browserkonsole.
6. Der Status des externen Dienstes muss gegebenenfalls separat geprüft werden; seine Verfügbarkeit ist im Quellcode nicht garantiert.

### 7.6 Eine Antwort wird nicht korrekt dargestellt

Der Chat interpretiert Antworten als Markdown. Ungewöhnliche Formatierungen können deshalb anders erscheinen als in einer klassischen Markdown-Dokumentation.

**Vorgehen:**

1. Bitten Sie den Kundenservice um eine kurze, nummerierte Antwort.
2. Vermeiden Sie in der Frage komplexe Tabellen oder verschachtelte Formatierungen.
3. Falls Links nicht funktionieren, prüfen Sie, ob die Adresse mit `http://` oder `https://` beginnt.
4. Andere Linkprotokolle werden absichtlich nicht als klickbare Links dargestellt.

### 7.7 Der Chat überlappt Inhalte

Der Chat ist fest positioniert und besitzt eine hohe Stapelebene. Dadurch kann er insbesondere auf kleinen Bildschirmen einen Teil der Website verdecken.

1. Schließen Sie den Chat über **„×“**.
2. Scrollen Sie anschließend zur gewünschten Stelle.
3. Öffnen Sie den Support erst wieder, wenn Sie ihn benötigen.
4. Nutzen Sie das Browser-Zoom, falls Elemente auf sehr kleinen Displays schwer lesbar sind.

---

## 8. Datenschutz-, Sicherheits- und Berechtigungshinweise

### 8.1 Übermittlung an einen externen
