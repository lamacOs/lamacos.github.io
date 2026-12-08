<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: FlohmarktScanner -->
<!-- source-files: ["FlohmarktScanner/index.html"] -->

# FlohmarktScanner – Support-Dokumentation

**Vermuteter Zweck:** Der Name „FlohmarktScanner“ lässt darauf schließen, dass die Website beim Auffinden von Flohmarkt-Angeboten oder bei der Suche nach gebrauchten Artikeln unterstützt. Der vorliegende Quellcode-Auszug zeigt jedoch vor allem den integrierten Kundenservice-Chat. Die eigentlichen Inhalte und Funktionen der Website sind im bereitgestellten Auszug **nicht eindeutig erkennbar**.

**Quellcode-Pfad:** `FlohmarktScanner/index.html`

**Datum der Erstellung:** 19. März 2025

---

## 1. Überblick

Auf der Website ist ein zentraler Kundenservice-Chat von **lamacHub** integriert. Er befindet sich standardmäßig als runde grüne Schaltfläche in der rechten unteren Ecke der Seite.

Besucher können den Chat öffnen, eine Frage eingeben und die Antwort beziehungsweise den Bearbeitungsstatus über den KI-gestützten Kundenservice abrufen.

Im Quellcode bestätigt sind:

- ein schwebender Button zum Öffnen des Chats,
- ein Chatfenster mit Kopfzeile,
- ein Begrüßungstext des Kundenservice,
- ein Eingabefeld für Nachrichten,
- eine Schaltfläche zum Absenden,
- eine Statusanzeige „Kundenservice antwortet“,
- formatierte Antworten mit Überschriften, Listen, Tabellen, Links und Codeblöcken,
- eine maximale Eingabelänge von 1.800 Zeichen,
- die Übergabe des Chatverlaufs an einen externen KI-Dienst.

Ob und wie FlohmarktScanner selbst Artikel sucht, Angebote bewertet, Filter anbietet oder Benutzerkonten verwaltet, ist im bereitgestellten Quellcode **nicht eindeutig erkennbar**.

---

## 2. Voraussetzungen

Für die Nutzung des sichtbaren Kundenservice-Chats benötigen Besucher:

- einen modernen Browser mit aktiviertem JavaScript,
- eine stabile Internetverbindung,
- Zugriff auf den vom Webcode angesprochenen externen Worker-Dienst.

Es ist im Quellcode nicht eindeutig erkennbar, ob der Chat ohne Internetverbindung offline verfügbar ist oder ob die Grundausstattung der Website ohne JavaScript vollständig nutzbar bleibt.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Kundenservice-Schaltfläche

In der rechten unteren Ecke wird eine runde, grüne Schaltfläche mit einem sichtbaren Unterstützungs-Symbol angezeigt. Der HTML-Zugriffswert lautet:

> **„Kundensupport öffnen“**

Die Schaltfläche ist fest auf der Seite positioniert. Auf schmalen Bildschirmen wird sie näher an den unteren und rechten Rand herangezogen.

### 3.2 Chatfenster

Nach dem Öffnen erscheint über der Schaltfläche ein Chatfenster mit folgenden Bereichen:

#### Kopfzeile

Die Kopfzeile enthält:

- **„lamacHub Kundenservice“**
- **„KI-gestützter Support“**
- ein Schließen-Symbol mit dem Zugriffswert **„Chat schließen“**

#### Nachrichtenbereich

Der erste sichtbare Beitrag lautet:

> **„Hallo! Wie kann ich dir weiterhelfen?“**

Eigene Nachrichten erscheinen rechts, Antworten des Kundenservice links. Der Nachrichtenbereich kann gescrollt werden und wird nach neuen Beiträgen automatisch nach unten geführt.

#### Eingabebereich

Im unteren Bereich befinden sich:

- ein Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“**,
- eine runde Schaltfläche zum Senden.

Der Senden-Button besitzt den Zugriffswert **„Nachricht senden“**. Das Eingabefeld ist erforderlich und akzeptiert maximal **1.800 Zeichen**.

---

## 4. Bedienung Schritt für Schritt

### 4.1 Kundenservice öffnen

1. Scrollen Sie bei Bedarf zur rechten unteren Ecke der Website.
2. Klicken Sie auf die grüne Schaltfläche mit dem Unterstützungs-Symbol.
3. Das Chatfenster **„lamacHub Kundenservice“** öffnet sich.
4. Lesen Sie bei Bedarf die Begrüßung:
   > „Hallo! Wie kann ich dir weiterhelfen?“

### 4.2 Eine Frage stellen

1. Klicken Sie in das Eingabefeld **„Nachricht schreiben …“**.
2. Tippen Sie Ihre Frage oder Beschreibung ein.
3. Senden Sie die Nachricht mit der Schaltfläche **„Nachricht senden“** oder über die Eingabetaste, sofern der Browser das Formular standardmäßig absendet.
4. Ihre Nachricht wird rechts im Chatverlauf angezeigt.
5. Während die Antwort vorbereitet wird, erscheint eine Statusanzeige mit drei animierten Punkten.
6. Die Antwort des Kundenservice wird anschließend links angezeigt.

### 4.3 Chat schließen

1. Klicken Sie oben rechts im Chatfenster auf das Schließen-Symbol.
2. Das Chatfenster wird ausgeblendet.
3. Die Schaltfläche **„Kundensupport öffnen“** bleibt sichtbar und kann den Chat erneut öffnen.

Im Quellcode ist nicht eindeutig erkennbar, ob der bisherige Chatverlauf beim Schließen und erneuten Öffnen erhalten bleibt.

---

## 5. Eingaben und Ausgaben

### 5.1 Vom Besucher eingegebene Daten

Der Besucher kann eine freie Textnachricht senden. Zulässig sind maximal **1.800 Zeichen**.

Die Nachricht wird im Chatverlauf als eigener Beitrag angezeigt. Der Quellcode enthält außerdem eine interne Chat-History für die Kommunikation mit dem KI-Dienst.

### 5.2 Verarbeitete Ausgaben

Antworten des Kundenservice können als Markdown interpretiert und in kontrollierte HTML-Elemente umgewandelt werden. Der Code unterstützt:

- Überschriften der Ebenen 1 bis 4,
- fett, kursiv, beziehungsweise durchgestrichen formatierte Textstellen,
- nummerierte und unnummerierte Listen,
- Inline-Code,
- mehrzeilige Codeblöcke,
- Tabellen,
- Zitate,
- horizontale Trennlinien,
- HTTP- und HTTPS-Links.

HTML aus einer Antwort wird vor der Ausgabe maskiert. Links werden mit zusätzlichen Sicherheitsattributen in einem neuen Tab geöffnet.

### 5.3 Ladeanzeige

Während eine Antwort vorbereitet wird, ist die Statusanzeige **„Kundenservice antwortet“** sichtbar. Sie informiert darüber, dass der Kundenservice gerade antwortet.

---

## 6. Datenschutz und Berechtigungen

### 6.1 Übermittlung an einen externen Dienst

Der Quellcode bestätigt, dass Chat-Anfragen und die interne Chat-History an einen externen Worker-Dienst übertragen werden. Der konkrete Datenumfang, die Speicherdauer und die Serverstandorte sind im bereitgestellten Auszug **nicht eindeutig erkennbar**.

Es wird daher empfohlen:

- keine Passwörter,
- keine Zugangsdaten oder geheimen Schlüssel,
- keine personenbezogenen Daten,
- keine Zahlungsdaten,
- keine vertraulichen Geschäftsinformationen

in den Chat zu schreiben.

### 6.2 Berechtigungen im Browser

Für die dargestellten Funktionen ist im Quellcode keine Anmeldung, Benutzerkennung oder Prüfung einer bestimmten Rolle erkennbar. Der Kundenservice ist im bereitgestellten Auszug offenbar direkt erreichbar.

Ob FlohmarktScanner selbst geschützte Bereiche oder kontoabhängige Funktionen besitzt, ist **nicht eindeutig erkennbar**.

### 6.3 Lokale Verarbeitung

Eigene Nachrichten werden direkt in die Chat-Oberfläche eingefügt. Ob Nachrichten zusätzlich im Browser gespeichert werden, ist im bereitgestellten Auszug **nicht eindeutig erkennbar**. Eine interne Chat-History wird für die Kommunikation mit dem externen Dienst vorgehalten; deren Lebensdauer über ein Neuladen der Seite hinaus ist nicht dokumentiert.

---

## 7. Typische Probleme und Fehlerbehebung

### 7.1 Die grüne Schaltfläche ist nicht sichtbar

**Mögliche Ursachen:**

- JavaScript wird nicht ausgeführt.
- Die Seite wurde nicht vollständig geladen.
- Eine Erweiterung blendet überlagerende Inhalte aus.
- Der Browser befindet sich in einem ungewöhnlichen Zoom- oder Darstellungsmodus.

**Abhilfe:**

1. Laden Sie die Seite neu.
2. Prüfen Sie, ob JavaScript im Browser aktiviert ist.
3. Deaktivieren Sie testweise störende Erweiterungen, insbesondere Inhalts- oder Chat-Blocker.
4. Öffnen Sie die Website in einem aktuellen Browser.
5. Stellen Sie sicher, dass die Seite nicht durch eine andere Anwendung vollständig überlagert wird.

### 7.2 Das Chatfenster öffnet sich nicht

1. Klicken Sie direkt auf das Unterstützungs-Symbol.
2. Prüfen Sie, ob JavaScript blockiert wird.
3. Laden Sie die Seite vollständig neu.
4. Öffnen Sie die Website in einem anderen aktuellen Browser.
5. Prüfen Sie die Internetverbindung, da der Chat für Antwortungen einen externen Dienst benötigt.

### 7.2.1 Die Nachricht wird nicht gesendet

- Prüfen Sie, ob das Eingabefeld leer ist. Leere Nachrichten sind nicht zulässig.
- Prüfen Sie, ob die Nachricht länger als 1.800 Zeichen ist. Kürzen Sie sie gegebenenfalls.
- Klicken Sie auf die Schaltfläche **„Nachricht senden“**.
- Prüfen Sie, ob während einer laufenden Anfrage die Senden-Schaltfläche deaktiviert ist. Warten Sie in diesem Fall auf die Antwort.

### 7.3 Es erscheint keine Antwort

1. Warten Sie, bis die Statusanzeige „Kundenservice antwortet“ verschwindet.
2. Prüfen Sie die Internetverbindung.
3. Senden Sie die Nachricht erneut.
4. Laden Sie die Seite neu und versuchen Sie es erneut.
5. Falls das Problem weiterhin besteht, kann der Fehler an den externen KI-Dienst weitergegeben werden. Eine konkrete Kontaktadresse oder ein weiteres Meldeformular ist im Auszug **nicht eindeutig erkennbar**.

### 7.4 Antworten werden ungewöhnlich formatiert angezeigt

Die Unterstützung kann Markdown-Formatierungen wie Listen, Tabellen, Codeblöcke und Links verwenden. Dadurch kann eine Antwort anders erschenen als eine einfache Textnachricht.

Wird eine Antwort vollständig oder teilweise als Code angezeigt, sollte geprüft werden, ob die Antwort mit einem Codeblock-Marker wie drei Backticks begonnen hat. Solche Rückstände können zu einer unbeabsichtigten Interpretation des folgenden Textes als Code führen.

### 7.5 Ein Link öffnet sich nicht wie erwartet

Nur Links mit `http://` oder `https://` werden als klickbare Links erzeugt. Andere Linkformate, etwa lokale Dateipfade oder benutzerdefinierte Protokolle, werden vom Renderer nicht als Hyperlink übernommen.

Öffnen Sie einen externen Link nur, wenn Sie dem Ziel vertrauen. Die Links werden in einem neuen Tab geöffnet; dennoch kann das Ziel Daten erheben oder Inhalte verändern.

### 7.6 Chatfenster ist auf kleinen Bildschirmen ungünstig platziert

Das Fenster passt sich grundsätzlich an die verfügbare Bildschirmhöhe an. Auf kleinen Geräten kann es einen großen Teil der Seite beanspruchen. Schließen Sie das Fenster über das Symbol **„Chat schließen“**, wenn Sie wieder den Seiteninhalt benötigen.

---

## 8. Barrierefreiheit

Im Quellcode sind mehrere Maßnahmen zur Barrierefreiheit erkennbar:

- Die Chat-Schaltfläche besitzt den beschreibenden Zugriffswert **„Kundensupport öffnen“**.
- Das Chatfenster ist mit **„lamacHub Kundenservice“** beschriftet.
- Der Schließen-Button besitzt den Zugriffswert **„Chat schließen“**.
- Das Eingabefeld ist mit **„Deine Nachricht“** beschriftet.
- Der Senden-Button besitzt den Zugriffswert **„Nachricht senden“**.
- Der Nachrichtenbereich besitzt die Live-Region-Eigenschaft `aria-live="polite"`.
- Die Statusanzeige hat die Rolle „Status“ und den Namen **„Kundenservice antwortet“**.
- Die automatische Scrollanimation wird bei aktivierter reduzierter Bewegung deaktiviert.

Ob Tastaturbedienung, Kontrastverhältnisse und die sichtbare Fokusanzeige in allen Browsern ausreichend geprüft wurden, ist im Quellcode **nicht eindeutig erkennbar**.

---

## 9. Hinweis zum Quellcode

Der bereitgestellte `index.html`-Auszug enthält zwischen den normalen HTML- und CSS-Bereichen einen Abschnitt, der wie eingebetteter RTF-Text beziehungsweise ein fehlerhaft eingefügter Dateiinhalt aussieht. Das kann die korrekte Darstellung oder Ausführung der Website beeinträchtigen.

Daraus lässt sich jedoch nicht sicher ableiten, welche konkreten Elemente in einer vollständigen Datei tatsächlich angezeigt werden. Die oben beschriebenen Funktionen basieren auf den im Quellcode eindeutig vorhandenen Chat-Elementen und JavaScript-Funktionen.

---

## 10. FAQ

### Kann ich den Kundenservice auf jeder Seite der Website öffnen?

Im vorliegenden `index.html` ist der Chat direkt eingebettet. Ob dieselbe Einbettung auch auf weiteren Unterseiten vorhanden ist, ist im Quellcode-Auszug **nicht eindeutig erkennbar**.

### Muss ich mich für den Chat anmelden?

Eine Anmeldung ist im bereitgestellten Code nicht erkennbar. Die sichtbare Chat-Oberfläche enthält lediglich ein Nachrichtenformular.

### Welche Fragen kann ich stellen?

Der Kundenservice ist allgemein als „KI-gestützter Support“ gekennzeichnet. Die genauen Themenbereiche, die er zuverlässig beantworten kann, sind im Quellcode **nicht eindeutig erkennbar**.

### Kann ich Fehler oder Storno melden?

Der Chat kann grundsätzlich eine freie Nachricht ent
