<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-World -->
<!-- source-files: ["Live-World/index.html"] -->

# Live-World – Support-Dokumentation

**Vermuteter Zweck:** Live-World ist ein responsives Dashboard, das vermutlich Kennzahlen oder Statusinformationen in mehreren Karten anzeigt. Zusätzlich ist ein KI-gestützter Kundenservice eingebunden.  
**Quellcode-Pfad:** `Live-World/index.html`  
**Datum der Erstellung:** 2025; ein genaues Erstellungsdatum ist im Quellcode nicht hinterlegt.

> **Hinweis zur Quellcode-Basis:** Der bereitgestellte Quellcode ist gekürzt. Beschreibungen zu Inhalten oder Abläufen, die im Ausschnitt nicht eindeutig sichtbar sind, werden ausdrücklich als solche gekennzeichnet.

---

## 1. Überblick

Live-World besteht aus zwei erkennbaren Komponenten:

1. **Dashboard-Oberfläche**
   - Eine obere Navigationsleiste mit Logo-Bereich.
   - Ein Schaltflächenbereich, dessen Styling auf einen Dark-Mode-Umschalter hindeutet.
   - Ein responsives Kachelraster für Dashboard-Karten.
   - Jede Karte besitzt eine Beschriftung und einen hervorgehobenen Zahlenwert.

2. **lamacHub Kundenservice**
   - Über eine schwebende Sprechblase wird ein Chat-Fenster geöffnet.
   - Nachrichten können über ein Eingabefeld und die Senden-Schaltfläche übermittelt werden.
   - Der Service stellt KI-gestützte Antworten in Markdown-Formatierung dar.
   - Während eine Antwort geladen wird, erscheint eine animierte Tipp-Anzeige.

Die genaue fachliche Bedeutung der Dashboard-Karten sowie deren Herkunft ist im vorliegenden Quellcodeausschnitt **nicht eindeutig erkennbar**.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die Nutzung wird ein aktueller Browser mit folgenden Funktionen empfohlen:

- JavaScript
- CSS Grid
- `position: sticky`
- CSS Custom Properties
- Unterstützung für `100dvh` beziehungsweise dynamische Viewport-Höhen
- Internetzugang für die externe Schrift „Inter“ und den KI-gestützten Kundenservice

Die Seite ist so gestaltet, dass sie auf Desktop-, Tablet- und Mobilgeräten verwendet werden kann.

### 2.2 Inhaltliche Voraussetzungen

Der Quellcode enthält keine bestätigten Anmeldung, Benutzerkonto oder Authentifizierung. Daher ist nicht erkennbar, ob:

- die vollständige Live-World-Anwendung eine Anmeldung benötigt,
- bestimmte Dashboard-Karten nur mit Berechtigung sichtbar sind,
- Daten aus einem Benutzerkonto geladen werden.

Diese Punkte sind **im Quellcode nicht eindeutig erkennbar**.

---

## 3. Sichtbare Bereiche

## 3.1 Navigationsleiste

Im oberen Bereich der Seite befindet sich eine horizontal angeordnete Navigationsleiste.

Bestätigte Merkmale:

- Die Leiste bleibt beim Scrollen an der oberen Bildschirmkante stehen.
- Links ist ein Logo-Bereich vorgesehen.
- Das Logo enthält ein Bild mit einer Größe von 32 × 32 Pixeln.
- Neben dem Logo ist eine Textmarke vorgesehen.
- Rechts befindet sich mindestens eine weitere Schaltfläche.

Der Code enthält Styling für ein Element mit der Klasse `.toggle`. Daher ist **vermutlich** ein Umschalter für einen dunklen Darstellungsmodus gemeint. Ob diese Schaltfläche im vollständigen HTML vorhanden ist und ob sie die Klasse `dark` tatsächlich aktiviert beziehungsweise entfernt, ist im gekürzten Quellcode **nicht eindeutig erkennbar**.

### Dunkelmodus

Der Quellcode definiert dunkle Farbvariablen für:

- Seitenhintergrund
- Kartenhintergrund
- Textfarbe
- sekundäre Textfarbe
- Rahmenfarbe

Diese Variablen werden aktiviert, wenn ein übergeordnetes Element die Klasse `dark` erhält. Die technische Umsetzung des Umschalters ist im vorliegenden Ausschnitt jedoch nicht enthalten.

---

## 3.2 Dashboard und Karten

Unterhalb der Navigationsleiste ist ein Dashboard vorgesehen.

### Aufbau

- Maximale Breite: 1100 Pixel
- Automatischer horizontaler und vertikaler Abstand
- Responsive Spaltenzahl
- Mindestbreite einer Karten-Spalte: 220 Pixel
- Standardabstand zwischen den Karten: 22 Pixel

Je nach verfügbarer Fensterbreite ordnet das Dashboard die Karten automatisch in eine, mehrere oder viele Spalten.

### Aufbau einer Karte

Jede Karte enthält:

- eine graue Beschriftung mit der Klasse `.label`,
- einen größeren Zahlenwert mit der Klasse `.number`,
- einen weißen oder dunklen Hintergrund,
- abgerundete Ecken,
- einen feinen Rahmen,
- eine leichte Bewegung nach oben beim Überfahren mit der Maus.

Die Zahl wird orangefarben hervorgehoben. Welche Kennzahlen tatsächlich angezeigt werden, ist im gekürzten HTML-Auszug **nicht eindeutig erkennbar**.

### Bedienung

Die Karten besitzen im sichtbaren Code keine erkennbare Schaltflächenfunktion, keinen Link und keine weitere Interaktion. Eine Nutzung beschränkt sich daher auf das Lesen der angezeigten Beschriftung und des Zahlenwerts.

---

## 3.3 lamacHub Kundenservice

Am rechten unteren Bildschirmrand befindet sich eine runde, grüne Schaltfläche mit einem Sprechblasen-Symbol.

#### „💬“

Diese Schaltfläche öffnet den Kundenservice. Sie bleibt auch beim Scrollen an der Bildschirmposition fixiert.

#### „×“

Diese Schaltfläche im Kopfbereich des Chats schließt das Chat-Fenster.

#### „➤“

Diese runde Schaltfläche am Ende des Eingabefelds sendet die eingegebene Nachricht ab.

### Fensterdarstellung

Bei geöffnetem Dienst erscheint rechts unten ein Chat-Fenster mit:

- der Überschrift **„lamacHub Kundenservice““,
- dem Hinweis **„KI-gestützter Support““,
- einem scrollbaren Nachrichtenbereich,
- einem Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“**,
- einer Senden-Schaltfläche.

Auf kleinen Bildschirmen nimmt der Chat fast die gesamte verfügbare Breite ein. Die Höhe wird an die Bildschirmhöhe angepasst.

---

# 4. Bedienung des Kundenservice

## 4.1 Chat öffnen

1. Rufen Sie die Live-World-Website auf.
2. Suchen Sie in der rechten unteren Ecke die grüne Schaltfläche mit dem Sprechblasen-Symbol **„💬“**.
3. Klicken Sie auf diese Schaltfläche.
4. Der Bereich **„lamacHub Kundenservice“** öffnet sich.
5. Die Begrüßung **„Hallo! Wie kann ich dir weiterhelfen?“** wird angezeigt.

## 4.2 Nachricht eingeben

1. Klicken Sie in das Eingabefeld **„Nachricht schreiben …“**.
2. Geben Sie Ihre Frage oder Beschreibung ein.
3. Die maximale Eingabelänge beträgt **1.800 Zeichen**.
4. Ein leeres Eingabefeld kann nicht abgeschickt werden.
5. Drücken Sie die Senden-Schaltfläche **„➤“** oder verwenden Sie die Eingabetaste im Eingabefeld.

## 4.3 Nachricht senden

1. Sobald Text eingegeben wurde, senden Sie ihn über **„➤“** ab.
2. Ihre Nachricht erscheint rechts im Chatverlauf.
3. Während der Dienst antwortet, wird eine Tipp-Anzeige mit drei animierten Punkten dargestellt.
4. Die Antwort erscheint anschließend als Bot-Nachricht.
5. Der Chatverlauf wird automatisch nach unten gescrollt.

## 4.4 Chat schließen

1. Klicken Sie oben rechts im Chat-Fenster auf **„×“**.
2. Der Chat wird ausgeblendet.
3. Über die Schaltfläche **„💬“** können Sie ihn erneut öffnen.

## 4.5 Unterstützte Antwortformatierungen

Der Kundenservice kann Antworten in verschiedenen Markdown-Formaten darstellen:

- Überschriften der Ebenen 1 bis 4
- Absätze
- Aufzählungen
- nummerierte Listen
- fett und kursiv formatierter Text
- durchgestrichener Text
- Inline-Code
- mehrzeilige Codeblöcke
- Zitate
- horizontale Linien
- Tabellen
- HTTP- und HTTPS-Links

Links werden in einem neuen Tab geöffnet. Nicht erlaubte Linkprotokolle werden nicht als klickbare Links dargestellt.

---

# 5. Eingaben und Ausgaben

## 5.1 Eingaben

Der Kundenservice besitzt ein einzelnes sichtbares Eingabefeld:

| Eingabe | Bestätigte Eigenschaften |
|---|---|
| Nachricht | Freitext |
| Maximale Länge | 1.800 Zeichen |
| Leere Eingabe | Sendung ist nicht möglich |
| Autovervollständigung | Deaktiviert |
| Mehrzeilige Eingabe | Im Quellcode nicht eindeutig erkennbar |
| Anhänge | Nicht erkennbar |
| Sprachausgabe | Nicht erkennbar |
| Mikrofon- oder Kamerafunktion | Nicht erkennbar |

## 5.2 Ausgaben

Der Kundenservice zeigt:

- eine anfängliche Begrüßung,
- von Ihnen eingegebene Nachrichten,
- eine Tipp-Anzeige während der Antwortverarbeitung,
- formatierte Antworten des KI-Dienstes,
- bei Bedarf scrollbare Tabellen und Codeblöcke.

Ein sichtbarer Verlauf zum erneuten Öffnen des Chats ist **nicht eindeutig erkennbar**. Im JavaScript existiert zwar eine lokale Chat-History, deren genaue Lebensdauer und Übertragung an den externen Dienst ist im gekürzten Quellcode jedoch nicht vollständig nachvollziehbar.

---

# 6. Typische Probleme und Fehlerbehebung

## 6.1 Der Kundenservice lässt sich nicht öffnen

### Prüfen

1. Öffnen Sie die Website in einem aktuellen Browser.
2. Klicken Sie direkt auf die grüne Schaltfläche **„💬“**.
3. Prüfen Sie, ob JavaScript im Browser aktiviert ist.
4. Laden Sie die Seite vollständig neu.
5. Öffnen Sie die Entwicklerwerkzeuge des Browsers und prüfen Sie, ob JavaScript-Fehler angezeigt werden.

### Mögliche Ursache

Der Quellcode steuert das Öffnen vollständig über JavaScript. Wenn JavaScript blockiert wird oder beim Laden ein Fehler auftritt, kann das Fenster trotz vorhandener HTML-Elemente nicht geöffnet werden.

---

## 6.2 Eine Nachricht wird nicht gesendet

### Prüfen

1. Stellen Sie sicher, dass das Eingabefeld nicht leer ist.
2. Prüfen Sie, ob die Nachricht weniger als 1.800 Zeichen enthält.
3. Klicken Sie auf **„➤“**.
4. Beobachten Sie, ob danach eine Tipp-Anzeige erscheint.
5. Prüfen Sie Ihre Internetverbindung.

### Erklärung

- Leere Nachrichten werden durch das Formular verhindert.
- Während laufender Verarbeitung wird die Senden-Schaltfläche deaktiviert.
- Für den externen KI-Dienst ist grundsätzlich eine Internetverbindung erforderlich. Die genaue Fehlerbehandlung bei Netzwerkproblemen ist im gekürzten Quellcode **nicht eindeutig erkennbar**.

---

## 6.3 Der Chat wird angezeigt, aber es kommt keine Antwort

1. Prüfen Sie die Internetverbindung.
2. Warten Sie, bis die Tipp-Anzeige verschwindet.
3. Senden Sie die Nachricht erneut, sofern die Senden-Schaltfläche wieder aktiv ist.
4. Aktualisieren Sie die Seite.
5. Prüfen Sie, ob externe Webdienste in Ihrem Browser, Netzwerk oder Virenschutz blockiert werden.

Der Kundenservice ist für die Verarbeitung an einen externen Dienst gekoppelt. Eine vollständig offline nutzbare Antwortfunktion ist im Quellcode nicht erkennbar.

---

## 6.4 Das Chat-Fenster ist auf Mobilgeräten zu groß oder überlagert Inhalte

Das Fenster passt sich zwar an die Bildschirmgröße an, kann aber weiterhin einen significanten Teil der Seite belegen.

1. Drehen Sie das Gerät bei Bedarf in die Querformatung.
2. Vergrößern Sie den Browser-Zoom nicht unnötig.
3. Schließen Sie den Chat über **„×“**, um wieder die vollständige Dashboard-Ansicht zu sehen.
4. Verwenden Sie bei aktivem Chat das scrollsende Nachrichtsfeld, statt die gesamte Seite zu verschieben.

---

## 6.5 Das Dashboard oder die Schrift lädt nicht vollständig

Die Website lädt die Schrift „Inter“ von einem externen Google-Fonts-Dienst. Eine blockierte Verbindung kann dazu führen, dass eine Ersatzschrift verwendet wird.

1. Laden Sie die Seite neu.
2. Prüfen Sie, ob Inhalte von Drittanbietern in Ihrem Netzwerk oder Browser blockiert werden.
3. Prüfen Sie, ob die Seite grundsätzlich ohne die externe Schrift funktioniert.

Die grundlegende_layouts sind nicht von der externen Schrift abhängig. Eine möglicherweise abweichende Optik ist daher kein Funktionsausfall der Website.

---

## 6.6 Der Dark-Mode-Umschalter reagiert nicht

Im vorliegenden Ausschnitt ist nur das Styling für den Dark Mode enthalten. Die zugehörige Java
