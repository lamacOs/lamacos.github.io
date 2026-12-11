<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder

- **Website-Name:** HTML Builder
- **Vermuteter Zweck:** HTMLBuilder ist eine browserbasierte Webanwendung, mit der Besucher vermutlich HTML- und CSS-Code eingeben, formatieren, in einer Vorschau darstellen und anschließend als Text ausgeben können. Die genaue Zuordnung der sichtbaren Schaltflächen zu den einzelnen Funktionen ist im bereitgestellten Quellcode-Auszug **nicht eindeutig erkennbar**.
- **Quellcode-Pfad:** `HTMLBuilder/index.html`
- **Datum der Erstellung:** 14.02.2025
- **Quellcode-Status:** Der bereitgestellte Auszug ist ausdrücklich gekürzt. Aussagen zur eigentlichen Codebearbeitung, zum Kopieren, Herunterladen oder Speichern sind daher nur eingeschränkt bestätigt.

> **Wichtig:** Diese Dokumentation beschreibt ausschließlich Funktionen, die im vorliegenden Quellcode-Auszug erkennbar sind. Nicht eindeutig belegte Funktionen werden ausdrücklich als solche gekennzeichnet.

## 1. Zweck der Website

HTMLBuilder wird aufgrund der sichtbaren Oberfläche als ein visueller Editor für HTML- und CSS-Code eingeschätzt. Bestätigt sind:

- ein mehrzeiliges Eingabefeld für Quellcode,
- eine getrennte Ausgabe- beziehungsweise Ergebnisfläche,
- eine eingebettete Vorschau,
- Schaltflächen für Aktionen,
- eine Umschaltung zwischen einem hellen und einem dunklen Farbschema,
- ein KI-gestützter Kundenservice-Chat.

Die eigentliche Verarbeitung des eingegebenen Codes sowie die Aktionen der orangefarbenen Schaltflächen sind im gekürzten Quellcode nicht vollständig sichtbar. Die Verwendung der Oberfläche als HTML-/CSS-Builder ist daher eine **begründete Vermutung**, die durch die Bezeichnungen „HTML Builder“, die vorhandene Codeeingabe und die Vorschau nahegelegt wird.

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die Nutzung wird ein aktueller Browser mit folgenden Funktionen erwartet:

- JavaScript,
- CSS,
- HTML5,
- Unterstützung für iframes,
- lokaler Speicher, sofern die Theme-Einstellung diesen verwendet.

Im Quellcode ist eine JavaScript-Initialisierung für den Kundenservice vorhanden. Die vollständige Einbettung dieser Funktion in den HTMLBuilder ist im gekürzten Auszug nur teilweise sichtbar.

### 2.2 Optionale Online-Funktionen

Für den Kundenservice-Chat wird im Quellcode eine externe Worker-Adresse verwendet. Daher ist für die Chatfunktion grundsätzlich eine Internetverbindung erforderlich.

Die eigentliche Builder-Funktion kann vollständig im Browser arbeiten. Ob auch sie eine Internetverbindung benötigt, ist **im Quellcode nicht eindeutig erkennbar**. Lediglich die Schrift „Inter“ wird über Google Fonts geladen; die restliche Oberfläche ist auch ohne diese externe Schrift grundsätzlich nutzbar.

## 3. Aufbau der Website

### 3.1 Kopf- und Navigationsbereich

Im oberen Bereich befindet sich eine Navigationsleiste mit:

- einem Bild beziehungsweise Logo,
- dem sichtbaren Namen **„HTML Builder“**,
- einer orangefarbenen Schaltfläche mit der internen Klasse `theme-btn`.

Die genaue Beschriftung dieser Schaltfläche ist im gekürzten Auszug nicht sichtbar. Aus dem Quellcode lässt sich jedoch bestätigen, dass sie das Farbschema zwischen hell und dunkel umschaltet.

### 3.2 Hero-Bereich

Unterhalb der Navigation wird ein zentraler Begrüßungsbereich angezeigt. Er enthält:

- eine große Überschrift,
- einen erklärenden Text,
- orangefarbene Akzentfarbe für die Hauptüberschrift.

Der konkrete Wortlaut der Überschrift und des Begleittextes ist im bereitgestellten Auszug nicht enthalten.

### 3.3 Editor- und Ausgabebereich

Der zentrale Arbeitsbereich besteht aus einem Raster mit zwei Karten:

1. **Eingabebereich**
   - ein großes, mehrzeiliges Textfeld,
   - eine monospaced Schrift,
   - vertikale Größenänderung,
   - standardmäßig mindestens 250 Pixel Höhe.

2. **Ausgabebereich**
   - eine separate Fläche mit der ID `output`,
   - ebenfalls standardmäßig mindestens 250 Pixel Höhe,
   - darunter beziehungsweise in derselben Karte eine HTML-Vorschau in einem `iframe`.

Auf breiten Bildschirmen stehen Eingabe und Ausgabe nebeneinander. Bei einer Fensterbreite von höchstens 1000 Pixeln werden die Karten untereinander angezeigt.

### 3.4 Aktionsschaltflächen

Im Eingabebereich ist eine Aktionsleiste mit einer oder mehreren orangefarbenen Schaltflächen der Klasse `action-btn` vorgesehen. Die sichtbaren Beschriftungen und die zugehörige JavaScript-Logik sind im gekürzten Quellcode-Auszug nicht enthalten.

Daher ist nur bestätigt:

- Es gibt mehrere vorgesehene Aktionen.
- Die Schaltflächen werden mit „Aktion ausführen“ beziehungsweise ähnlich behandelt.
- Welche Aktionen tatsächlich verfügbar sind, ist **im Quellcode nicht eindeutig erkennbar**.

### 3.5 Vorschau

Die Vorschau verwendet ein eingebettetes `iframe`:

- Breite: 100 Prozent,
- Höhe: 500 Pixel,
- weißer Hintergrund,
- abgerundete Ecken,
- kein sichtbarer Rahmen.

Ob der dargestellte Code unmittelbar bei jeder Eingabe aktualisiert wird oder erst nach Betätigung einer Aktionsschaltfläche, ist im gekürzten Auszug **nicht eindeutig erkennbar**.

### 3.6 Footer

Am Ende der Seite befindet sich ein zentrierter Footer mit grauer Textfarbe und zusätzlichem vertikalem Abstand. Der konkrete Footer-Text ist im Auszug nicht sichtbar.

## 4. Bedienung

## 4.1 Code eingeben oder bearbeiten

1. Öffnen Sie die Website im Browser.
2. Wechseln Sie zur Eingabekarte mit dem mehrzeiligen Textfeld.
3. Klicken Sie in das Textfeld.
4. Geben Sie Ihren HTML- beziehungsweise CSS-Code ein.
5. Nutzen Sie bei Bedarf den Ziehregler am rechten unteren Rand des Textfeldes, um dessen Höhe zu verändern.

Das Eingabefeld erlaubt beliebigen Text. Eine Prüfung auf gültiges HTML, eine automatische Syntaxhervorhebung oder eine automatische Fehlermarkierung ist im vorliegenden Auszug nicht erkennbar.

## 4.2 Builder-Aktion ausführen

1. Geben Sie den gewünschten Code in das Eingabefeld ein.
2. Wählen Sie die dafür vorgesehene Aktionsschaltfläche im Bereich unter dem Eingabefeld.
3. Prüfen Sie das Ergebnis in der Ausgabefläche.
4. Prüfen Sie die Darstellung zusätzlich in der Vorschau.

> Die genaue Bezeichnung und Funktion der Schaltfläche ist im gekürzten Quellcode nicht eindeutig erkennbar. Klicken Sie daher nur diejenige Aktionsschaltfläche, deren Beschriftung in der vollständigen Oberfläche eindeutig zu Ihrer gewünschten Funktion passt.

## 4.3 Ergebnis prüfen

Die Ausgabe unterscheidet zwei Darstellungen:

- **Ausgabe:** Sie enthält das erzeugte beziehungsweise formatierte Ergebnis als Inhalt der Fläche mit der ID `output`.
- **Vorschau:** Sie zeigt, wie der HTML-Code in einem isolierten Rahmen gerendert wird.

Die Vorschau ist für die Beurteilung von Layout, Farben, Abständen und Struktur hilfreich. Sie kann sich auf kleinen Bildschirmen von der Desktop-Darstellung unterscheiden.

## 4.4 Zwischen hellem und dunklem Design wechseln

1. Klicken Sie in der Navigationsleiste auf die dort sichtbare dunkelmodusbezogene Schaltfläche.
2. Hintergrund, Karten, Texte und Rahmen wechseln in das dunkle Farbschema.
3. Ein erneuter Klick wechselt zurück zum hellen Farbschema.

Ob die Auswahl dauerhaft gespeichert wird, ist im gekürzten Quellcode **nicht eindeutig erkennbar**. Im Auszug ist zwar ein CSS-Attribut für das Theme vorgesehen, die zugehörige Speicherung ist jedoch nicht vollständig sichtbar.

## 4.5 Kundenservice-Chat verwenden

### Chat öffnen

1. Klicken Sie auf den grünen runden Button mit dem Roboter-Symbol „🤖“ in der rechten unteren Ecke.
2. Das Chat-Fenster **„lamacHub Kundenservice“** öffnet sich.
3. Die Begrüßung **„Hallo! Wie kann ich dir weiterhelfen?“** wird angezeigt.

### Nachricht senden

1. Klicken Sie in das Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“**.
2. Geben Sie Ihre Frage ein.
3. Klicken Sie auf das Sende-Symbol rechts neben dem Eingabefeld.
4. Ihre Nachricht erscheint als grüne Sprechblase.
5. Während der Verarbeitung wird eine animierte Statusanzeige **„Kundenservice antwortet“** dargestellt.
6. Die Antwort erscheint anschließend als/support-Botschrift im Chat.

Das Eingabefeld:

- ist erforderlich,
- akzeptiert maximal 1.800 Zeichen,
- deaktiviert die automatische Browser-Vervollständigung.

### Chat schließen

Klicken Sie oben rechts im Chat-Fenster auf **„×“**. Das Fenster wird ausgeblendet. Über den grünen Roboter-Button kann es erneut geöffnet werden.

## 5. Unterstützte Chat-Formatierungen

Der Kundenservice kann Antworten in verschiedenen Formaten darstellen:

- Überschriften der Ebenen 1 bis 4,
- Absätze,
- Aufzählungen und nummerierte Listen,
- fett, kursiv, fett-kursiv und durchgestrichen,
- Inline-Code,
- Codeblöcke,
- Zitate,
- Links,
- Tabellen,
- horizontale Trennlinien.

Links werden nur für HTTP- beziehungsweise HTTPS-Adressen erzeugt und öffnen sich in einem neuen Tab. Unsichere Linkprotokolle werden verworfen.

Die Chat-Antworten werden vor der Darstellung in kontrollierte HTML-Elemente umgewandelt. Das soll verhindern, dass beliebige HTML- oder Skript-Inhalte aus einer Antwort direkt übernommen werden.

## 6. Eingaben und Ausgaben

### 6.1 Builder-Eingaben

Für den Builder ist im Quellcode ein einzelnes großes Textfeld erkennbar. Es handelt sich um eine freie Texteingabe ohne im Auszug sichtbare:

- Formularvalidierung,
- Zeichenbegrenzung,
- automatische Korrektur,
- Syntaxprüfung,
- Zwischenspeicherung,
- Dateiauswahl.

### 6.2 Builder-Ausgaben

Bestätigt sind zwei Darstellungen:

1. eine Textausgabe mit der ID `output`,
2. eine gerenderte Vorschau in einem `iframe`.

Ein Download, eine Datei-Auswahl, ein Kopierbutton, ein Zurücksetzen-Button oder eine Speicherung in einer Datei ist im gekürzten Auszug nicht belegt.

### 6.3 Chat-Eingaben und -Ausgaben

- **Eingabe:** bis zu 1.800 Zeichen pro Nachricht,
- **Ausgabe:** formatierte Antwort des externen Kundenservice-Backends,
- **Status:** animierte Anzeige während der Antwortverarbeitung,
- **Verlauf:** wird im Chat-Verlauf innerhalb der aktuellen Browser-Sitzung angezeigt.

Die technische Umsetzung des Chat-Verlaufs ist im Auszug nur teilweise sichtbar. Ob Nachrichten dauerhaft gespeichert oder bei einer Seitenneuladung wiederhergestellt werden, ist **nicht eindeutig erkennbar**.

## 7. Mobile Nutzung

Für schmale Bildschirme gelten folgende bestätigte Anpassungen:

- Das zweispaltige Layout wird zu einer einzigen Spalte.
- Die Hero-Überschrift wird kleiner dargestellt.
- Der grüne Chat-Button rückt näher an den Bildschirmrand.
- Das Chat-Fenster nimmt fast die gesamte verfügbare Breite ein.
- Die Höhe des Chat-Fensters passt sich an die verfügbare Bildschirmhöhe an.

Bei Geräten mit reduzierter Bewegung wird die Öffnungsanimation des Chats deaktiviert. Auch die animierten Statuspunkte werden statisch dargestellt.

## 8. Typische Probleme und Fehlerbehebung

### 8.1 Der Code wird nicht in der Vorschau angezeigt

1. Prüfen Sie, ob der Code vollständig im Eingabefeld steht.
2. Kontrollieren Sie, ob die Datei mit `</html>` beziehungsweise `</body>` korrekt abgeschlossen wurde.
3. Verwenden Sie die in der Oberfläche angebotene Aktionsschaltfläche erneut.
4. Falls mehrere Aktionen vorhanden sind, wählen Sie diejenige, die ausdrücklich zum Generieren, Aktualisieren oder Anzeigen des Ergebnisses gehört.
5. Laden Sie die Seite neu und wiederholen Sie den Vorgang.

Im gekürzten Quellcode ist nicht zu erkennen, welche konkrete Fehlermeldung bei fehlerhaftem HTML angezeigt wird.

### 8.2 Die Vorschau sieht anders aus als erwartet

1. Prüfen Sie, ob im Code Links auf Stylesheets oder Bilder enthalten sind.
2. Stellen Sie sicher, dass verwendete Ressourcen online erreichbar sind.
3. Öffnen Sie die Vorschau möglichst in derselben Fensterbreite wie die spätere Verwendung.
4. Beachten Sie, dass die Vorschau in einem eingebetteten Rahmen dargestellt wird.
5. Prüfen Sie, ob absolute Breiten, feste Pixelwerte oder `@media`-Regeln das Ergebnis beeinflussen.

###
