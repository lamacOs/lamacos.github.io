<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder – Support-Dokumentation

**Vermuteter Zweck:** Erstellen, Bearbeiten und Anzeigen von HTML-Code in einem browserbasierten Editor.  
**Quellcode-Pfad:** `HTMLBuilder/index.html`  
**Datum der Erstellung:** 14.03.2025

> **Hinweis zur Quellcodeanalyse:** Der bereitgestellte Auszug ist gekürzt. Funktionen, die nach dem sichtbaren Ausschnitt liegen – insbesondere die JavaScript-Logik des Editors und die vollständige Bedienung des Support-Chats – werden hier nur beschrieben, wenn sie im vorliegenden Quellcode eindeutig erkennbar sind.

---

## 1. Überblick

HTMLBuilder ist eine einzelne HTML-Seite mit einem responsiven Layout. Der Quellcode enthält einen Kopfbereich, einen Hauptbereich mit Karten und Eingabefeldern, einen Ausgabe- beziehungsweise Vorschaubereich sowie einen fest positionierten KI-gestützten Kundenservice.

Die Website ist vollständig clientseitig aufgebaut:

- Darstellung und Layout erfolgen mit HTML und CSS.
- Die Oberfläche passt sich unterschiedlichen Bildschirmgrößen an.
- Es gibt eine helle und eine dunkle Farbvariante.
- Der Kundenservice wird über JavaScript geöffnet, geschlossen und mit Nachrichten bedient.
- Die Kommunikation mit dem Support-Backend erfolgt über eine externe Worker-Adresse.

Ob HTMLBuilder eine Anmeldung, Benutzerkonten, eine Speicherung von Projekten oder einen Download von Dateien anbietet, ist im vorliegenden Auszug **nicht eindeutig erkennbar**.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die sichtbare Website werden keine besonderen Installationen genannt. Erforderlich ist lediglich ein aktueller Browser mit Unterstützung für:

- HTML5
- CSS Grid
- `data-theme` für den Dunkelmodus
- JavaScript
- `iframe`-Vorschau

Die Seite lädt die Schriftart „Inter“ über Google Fonts. Falls diese Ressource nicht geladen werden kann, sollte die Website weiterhin bedienbar bleiben; möglicherweise wird lediglich eine Ersatzschrift verwendet.

### 2.2 Voraussetzungen für den Kundenservice

Für den Support-Chat ist eine Internetverbindung erforderlich, da der Chat eine externe KI-Schnittstelle kontaktiert. Der genaue Server, die verwendeten Daten und die Aufbewahrung von Nachrichten sind im gekürzten Quellcode **nicht eindeutig erkennbar**.

### 2.3 Zugangs- und Berechtigungshinweise

Im sichtbaren Quellcode gibt es:

- keine Anmeldemaske,
- keine Kontoerstellung,
- keine Rollen- oder Rechteverwaltung,
- keine sichtbare Passwortabfrage.

Die vollständige Funktionsweise des Support-Backends und mögliche Zugriffsbeschränkungen sind **im Quellcode nicht eindeutig erkennbar**.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Kopfbereich

Im Kopfbereich befindet sich links eine Marke:

- ein Bild beziehungsweise Logo mit einer festen Größe,
- daneben der sichtbare Name „HTML Builder“.

Rechts befindet sich mindestens eine Schaltfläche. Der Code zeigt, dass dort unter anderem eine Schaltfläche für den Dunkelmodus vorgesehen ist. Der genaue sichtbare Text bzw. das Symbol dieser Schaltfläche ist im gekürzten Ausschnitt nicht vollständig erkennbar.

**Bestätigt:** Ein Dunkelmodus ist über die CSS-Eigenschaft `[data-theme="dark"]` vorgesehen.  
**Im Quellcode nicht eindeutig erkennbar:** Die vollständige Beschriftung der Schaltfläche und ob der Dunkelmodus dauerhaft gespeichert wird.

### 3.2 Hero-Bereich

Unterhalb des Kopfbereichs ist ein zentrierter Einleitungsbereich vorgesehen. Er enthält:

- eine große Hauptüberschrift,
- einen erklärenden Untertext.

Die konkreten Texte sind im bereitgestellten Ausschnitt nicht sichtbar.

### 3.3 Hauptbereich

Der Hauptbereich besteht aus einem Raster mit Karten. Bei einer Bildschirmbreite von mehr als 1000 Pixeln werden zunächst zwei Spalten verwendet. Auf kleineren Bildschirmen werden die Karten untereinander angeordnet.

#### Eingabebereich

Im Quellcode ist ein mehrzeiliges Eingabefeld sichtbar. Es verfügt über:

- eine Mindesthöhe von 250 Pixeln,
- vertikale Größenänderung,
- eine monospaceartige Schrift,
- Texteingabe mit Zeilenumbrüchen.

Der sichtbare Platzhalter oder die Überschrift dieses Bereichs ist im gekürzten Auszug nicht vollständig erkennbar.

#### Ausgabe- und Vorschaubereich

Der Quellcode enthält außerdem:

- einen Ausgabebereich mit der Kennung `output`,
- ein Element mit der Mindesthöhe von 250 Pixeln,
- einen eingebetteten Rahmen (`iframe`) mit einer Höhe von 500 Pixeln.

Der eingebettete Rahmen ist sehr wahrscheinlich für die HTML-Vorschau vorgesehen. Die genaue Zuordnung der Schaltflächen zu Generierung, Ausgabe und Vorschau lässt sich aus dem gekürzten Ausschnitt jedoch nicht vollständig bestimmen.

### 3.4 Aktionsschaltflächen

Im Eingabebereich ist eine flexibel umbrechende Gruppe von Schaltflächen vorgesehen. Die zugehörigen sichtbaren Beschriftungen sind im Auszug nicht enthalten.

Daher werden in dieser Dokumentation keine nicht bestätigten Schaltflächenbezeichnungen erfunden. Die tatsächlich sichtbaren Namen sollten anhand der vollständigen Datei geprüft werden.

### 3.5 Fußbereich

Am Ende der Seite befindet sich ein zentrierter Fußbereich mit einem Text in der Farbe der sekundären Texte. Der konkrete Inhalt ist im Auszug nicht sichtbar.

---

## 4. Dark Mode

### 4.1 Zweck

Die Website unterstützt eine helle Standarddarstellung und eine dunkle Darstellung. Für den Dunkelmodus werden unter anderem folgende Farben definiert:

- dunkler Hintergrund,
- dunkle Kartenflächen,
- weiße Haupttexte,
- hellere sekundäre Texte,
- hellere Rahmenlinien,
- stärkere Schatten.

### 4.2 Bedienung

1. Öffnen Sie die Website.
2. Betätigen Sie oben rechts die für den Dunkelmodus vorgesehene Schaltfläche.
3. Die Seite wechselt in die dunkle Farbvariante.

**Bestätigt:** Die Farbvariante wird technisch über das Attribut `data-theme` gesteuert.  
**Im Quellcode nicht eindeutig erkennbar:** Ob die Auswahl in `localStorage`, Cookies oder auf dem Server gespeichert wird.

---

## 5. HTML-Eingabe und Vorschau

> Die folgende Bedienung beschreibt die im Quellcode sichtbaren Bereiche. Der genaue Zusammenhang zwischen Eingabe, Generierung, Ausgabe und Vorschau sowie die Namen der Aktionsschaltflächen sind im gekürzten Quellcode **nicht eindeutig erkennbar**.

### 5.1 Code eingeben

1. Öffnen Sie den sichtbaren Editorbereich.
2. Klicken Sie in das mehrzeilige Eingabefeld.
3. Geben Sie Ihren HTML- oder sonstigen Textcode ein.
4. Passen Sie die Höhe des Feldes bei Bedarf über den unteren Rand an.

Der Editor besitzt keine sichtbare Syntaxhervorhebung. Die Darstellung verwendet ausschließlich eine Monospace-Schrift.

### 5.2 Aktion ausführen

1. Wählen Sie im Bereich unterhalb des Eingabefelds die zutreffende Aktionsschaltfläche.
2. Der erzeugte oder ausgegebene Integre wird im Ausgabebereich angezeigt.
3. Die HTML-Darstellung kann im eingebetteten Vorschaufenster überprüft werden.

Die genaue Bezeichnung und Funktion jeder sichtbaren Aktion ist im gekürzten Auszug nicht enthalten. Der vollständige JavaScript-Teil sollte herangezogen werden, um diese Schritte mit den tatsächlichen Schaltflächenbezeichnungen zu vervollständigen.

### 5.3 Ausgabe prüfen

Der Ausgabebereich ist unterhalb der Aktionen vorgesehen. Er besitzt eine Mindesthöhe, sodass sowohl kurze als auch längere Ausgaben angezeigt werden können.

### 5.4 Vorschau prüfen

Die Vorschau befindet sich in einem eingebetteten Rahmen mit weißem Hintergrund und einer Höhe von 500 Pixeln. Sie dient daher wahrscheinlich dazu, HTML wie im Browser darzustellen.

**Bestätigt:** Ein `iframe` mit der Klasse `preview` ist vorhanden.  
**Im Quellcode nicht eindeutig erkennbar:**

- ob der Quellcode automatisch bei jeder Eingabe aktualisiert wird,
- ob die Vorschau erst nach einem Klick erscheint,
- ob Skripte in der Vorschau ausgeführt werden,
- ob externe Ressourcen in der Vorschau blockiert werden,
- ob Syntaxfehler angezeigt werden.

---

## 6. lamacHub-Kundenservice

### 6.1 Zweck

In der rechten unteren Ecke befindet sich ein fester runter Kundenservice-Knopf. Beim Öffnen erscheint ein Chatfenster mit der Bezeichnung:

- **„lamacHub Kundenservice“**
- **„KI-gestützter Support“**

Das Chatfenster bietet einen KI-gestützten Support an. Es handelt sich nicht um eine live zugewandte Person; die Antworten werden technisch von einem externen KI-Dienst bezogen.

### 6.2 Chat öffnen

1. Klicken Sie unten rechts auf den runden Kundensupport-Knopf mit dem Supportsymbol.
2. Das Chatfenster öffnet sich über der Website.
3. Im Chat wird die Begrüßung **„Hallo! Wie kann ich dir weiterhelfen?“** angezeigt.

Alternativ kann der Chat über die Tastatur beziehungsweise Screenreader-Bedienung angesprochen werden, sofern die Umgebung dies unterstützt.

### 6.3 Nachricht senden

1. Klicken Sie in das Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“**.
2. Geben Sie Ihre Frage oder Ihr Anliegen ein.
3. Klicken Sie auf die Senden-Schaltfläche am rechten Rand des Eingabefelds.
4. Ihre Nachricht erscheint in der Chat-Historie.
5. Während die Antwort vorbereitet wird, zeigt der Chat eine animierte Tipp-Anzeige.
6. Anschließend wird die Antwort des Kundenservice angezeigt.

Das Eingabefeld ist auf 1.800 Zeichen begrenzt und darf nicht leer abgeschickt werden.

### 6.4 Unterstützte Formatierungen in Antworten

Der Support-Chat kann gängige Markdown-Formatierungen darstellen:

- Überschriften,
- fett und kursiv,
- durchgestrichener Text,
- Listen,
- Inline-Code,
- Codeblöcke,
- Zitate,
- Tabellen,
- Links und Trennlinien.

Links werden in einem neuen Tab geöffnet. Es werden nur HTTP- und HTTPS-Links als klickbare Links zugelassen. Inhalte werden vor der HTML-Ausgabe maskiert, sodass HTML aus einer Antwort nicht ungefiltert eingefügt wird.

### 6.5 Chat schließen

Klicken Sie oben rechts im Chatfenster auf das **„×“**. Das Chatfenster wird geschlossen und kann über den runden Kundensupport-Knopf erneut geöffnet werden.

### 6.6 Verhalten während einer laufenden Antwort

Bestätigt sind:

- eine Tipp-Anzeige während der Verarbeitung,
- ein Ladezustand der Senden-Schaltfläche,
- automatisches Scrollen zum Ende der Nachrichtenliste.

Der genaue Umgang mit mehreren gleichzeitig gesendeten Nachrichten ist im gekürzten Quellcode nicht vollständig erkennbar.

---

## 7. Datenschutz und Berechtigungen

### 7.1 Übermittlung an den Support-Dienst

Der Chat ist als „KI-gestützter Support“ gekennzeichnet und kontaktiert eine externe technische Schnittstelle. Es ist daher anzunehmen, dass eingegebene Nachrichten zur Verarbeitung an diesen externen Dienst übertragen werden.

**Bestätigt:**  
- Der Chat verwendet eine externe Worker-Adresse.
- Der vollständige Inhalt der Netzwerkanfrage ist im gekürzten Auszug nicht sichtbar.

**Im Quellcode nicht eindeutig erkennbar:**

- welche Bestandteile einer Nachricht übertragen werden,
- ob zusätzlich Seiten- oder Nutzerinformationen gesendet werden,
- ob die Nachrichtensituation serverseitig gespeichert wird,
- wie lange Daten gespeichert werden,
- wer für die Verarbeitung verantwortlich ist.

Es ist daher ratsam, im Support-Chat keine geheimen Zugangsdaten, Tokens, Passwörter, personenbezogenen Daten oder vertraulichen Konfigurationen zu nennen.

### 7.2 Lokale Chat-Historie

Im sichtbaren JavaScript wird eine Variable für die Chat-Historie angelegt. Ob diese nur für die aktuelle Sitzung im Browser verwendet oder dauerhaft gespeichert wird, ist im gekürzten Ausschnitt **nicht eindeutig erkennbar**.

### 7.3 HTML-Eingabebereich

Der Quellcode zeigt keinen sichtbaren Hinweis darauf, dass eingegebener HTML-Code gespeichert, hochgeladen oder an einen Server übertragen wird. Eine solche Funktion ist im gekürzten Quellcode jedoch nicht vollständig ausgeschlossen.

### 7.4 Externe Schriftart

Die Website lädt die Schriftart „Inter“ von Google Fonts. Dabei kann bereits der Seitenaufruf eine Verbindung zu Google Fonts auslösen. Weitere Informationen zu Datenschutz und Verarbeitung sind im Quell
