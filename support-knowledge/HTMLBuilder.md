<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder – Support-Dokumentation

**Website-Name:** HTMLBuilder  
**Vermuteter Zweck:** HTMLBuilder ist eine webbasierte Anwendung, in der HTML-Code eingegeben, verarbeitet und offenbar in einer Vorschau dargestellt werden kann. Die Oberfläche enthält dafür einen großen Eingabebereich, Ausgabeelemente und einen separaten Vorschau-Container.  
**Quellcode-Pfad:** `HTMLBuilder`  
**Bekannte Quelldatei:** `HTMLBuilder/index.html`  
**Datum der Erstellung:** 18. März 2025

> **Hinweis zur Quellcodebasis:** Die bereitgestellten Auszüge sind ausdrücklich unvollständig. Die tatsächlichen Schaltflächen, Beschriftungen und die JavaScript-Logik für die HTML-Erzeugung sind nicht vollständig sichtbar. Nicht eindeutig belegbare Funktionen werden in dieser Dokumentation ausdrücklich als solche gekennzeichnet.

---

## 1. Zweck und Funktionsumfang

HTMLBuilder ist eine einzelne Weboberfläche zum Erstellen beziehungsweise Bearbeiten von HTML-Inhalten. Aus dem Quellcode lassen sich folgende Bestandteile bestätigen:

- eine Navigationsleiste mit Branding-Bereich,
- eine zentrale Überschrift und ein Einleitungstext,
- ein zweispaltiger Arbeitsbereich auf breiten Bildschirmen,
- ein mehrzeiliges Eingabefeld für HTML-Code,
- mindestens ein Ausgabebereich,
- ein separates, rahmenloses Vorschaufenster,
- Schaltflächen für Aktionen und einen Dark Mode,
- ein integrierter Kundenservice-Chat mit KI-gestützter Antwortfunktion.

Der genaue Prozess, durch den aus dem eingegebenen Code eine Ausgabe oder Vorschau erzeugt wird, ist im vorliegenden Auszug nicht vollständig erkennbar.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

HTMLBuilder ist als statische Webseite angelegt. Für die Grunddarstellung werden benötigt:

- ein aktueller Browser,
- JavaScript-Unterstützung,
- eine Internetverbindung, sofern die extern eingebundene Schriftart und der Kundenservice verwendet werden sollen.

Die Seite lädt die Schriftart „Inter“ über Google Fonts. Fällt diese Ressource nicht verfügbar aus, sollte die Oberfläche weiterhin nutzbar bleiben; die konkrete Ersatzdarstellung ist im Quellcode nicht ausdrücklich konfiguriert.

### 2.2 Keine Anmeldung erkennbar

Im sichtbaren Quellcode gibt es:

- kein Anmeldeformular,
- keine Registrierung,
- keine sichtbare Kontoverwaltung,
- keine Anforderung von Benutzerrechten.

**Bestätigt:** Die dargestellte Oberfläche arbeitet ohne erkennbare Anmeldung.

**Im Quellcode nicht eindeutig erkennbar:** Ob serverseitig zusätzliche Berechtigungen oder Zugriffsbeschränkungen bestehen.

---

## 3. Aufbau der Website

### 3.1 Navigationsleiste

Oben befindet sich eine horizontale Navigationsleiste. Sie enthält:

- einen Branding-Bereich mit einem Bild,
- den sichtbaren Text „HTML Builder“,
- rechts mindestens eine orangefarbene Schaltfläche.

Der Branding-Bereich enthält ein Bild mit einer Bildbreite und -höhe von jeweils 44 Pixeln. Im vorliegenden Auszug ist nicht erkennbar, welches Logo verwendet wird.

Die rechte Schaltfläche besitzt die Klasse `action-btn`. Sie kann deshalb als Hauptaktion oder Themenumschalter verwendet werden. **Welche Beschriftung diese Schaltfläche tatsächlich trägt, ist im sichtbaren Auszug nicht eindeutig erkennbar.**

### 3.2 Kopfbereich

Im Hero-Bereich werden eine große Überschrift und ein erläuternder Text angezeigt.

- Die Überschrift ist orangefarben.
- Der Beschreibungstext ist in der Standarddarstellung grau.
- Auf kleineren Bildschirmen wird die Überschrift von 3 Rem auf 2 Rem verkleinert.

Der genaue Wortlaut von Überschrift und Beschreibung ist im bereitgestellten Auszug nicht enthalten.

### 3.3 Arbeitsbereich

Der Arbeitsbereich besteht aus einer Grid mit zwei Spalten. Jede Spalte ist als Karte gestaltet.

Auf Bildschirmen mit einer Breite von mehr als 1000 Pixeln stehen die beiden Karten nebeneinander. Bei einer Breite von höchstens 1000 Pixeln werden sie untereinander angezeigt.

### 3.4 Eingabebereich

Im Quellcode ist ein `textarea` mit folgenden Eigenschaften vorhanden:

- Mindesthöhe: 250 Pixel,
- vertikal skalierbare Größe,
- Monospace-Schrift,
- eigenständiges Eingabefeld innerhalb der Karte.

Der Platzhalter, die sichtbare Überschrift und etwaige Hinweise zum erlaubten Inhalt sind im Auszug nicht enthalten.

### 3.5 Aktionsbereich

Unter dem Eingabefeld befindet sich ein Aktionsbereich mit mehreren Schaltflächen. Der Quellcode sieht vor:

- mehrere Schaltflächen,
- einen Abstand zwischen den Schaltflächen,
- automatisches Umbruchverhalten bei schmalen Bildschirmen.

Die konkreten Beschriftungen und Funktionen der Schaltflächen sind nicht vollständig sichtbar. Daher lassen sich Namen wie „Generieren“, „Kopieren“, „Zurücksetzen“ oder „Vorschau aktualisieren“ nicht bestätigen.

### 3.6 Ausgabebereich

Es existiert ein Element mit der ID `output` und einer Mindesthöhe von 250 Pixeln.

**Bestätigt:** Der bereitgestellte HTML-Code besitzt einen vorgesehenen Ausgabebereich.

**Im Quellcode nicht eindeutig erkennbar:**

- ob dort generierter HTML-Code, eine Fehlermeldung oder beides erscheint,
- ob der Inhalt automatisch aktualisiert wird,
- ob der Ausgabebereich separat kopiert werden kann,
- ob Syntaxhervorhebung oder Fehlermarkierungen eingesetzt werden.

### 3.7 Vorschau

Zusätzlich ist ein Element mit der Klasse `preview` vorhanden. Es ist:

- 500 Pixel hoch,
- über die gesamte Kartenbreite gestreckt,
- rahmenlos,
- mit weißem Hintergrund,
- als eingebetteter Dokumentrahmen gestaltet.

Die CSS-Klasse deutet auf eine HTML-Vorschau hin. Da der zugehörige HTML- und JavaScript-Code nicht vollständig vorliegt, ist die konkrete Einbindung – etwa über ein `iframe` – nur eine begründete Vermutung.

---

## 4. Bedienung

### 4.1 HTML-Code eingeben

1. Öffnen Sie die Website im Browser.
2. Warten Sie, bis der Arbeitsbereich geladen wurde.
3. Klicken Sie in das große Eingabefeld im linken Kartenbereich.
4. Geben Sie Ihren HTML-Code ein.
5. Passen Sie die Höhe des Eingabefelds bei Bedarf über den unteren Rand an, sofern Ihr Browser dies zulässt.

Die Oberfläche bietet keine erkennbare automatische Syntaxprüfung. Eine Prüfung kann jedoch im nicht sichtbaren JavaScript-Teil vorhanden sein.

### 4.2 HTML erzeugen oder verarbeiten

1. Geben Sie den vollständigen HTML-Code in das Eingabefeld ein.
2. Suchen Sie im Aktionsbereich unterhalb des Eingabefelds die Schaltfläche, die zur gewünschten Aktion gehört.
3. Klicken Sie diese Schaltfläche an.
4. Prüfen Sie den Ausgabebereich und die Vorschau.

Die genaue Bezeichnung der auszuführenden Schaltfläche ist im vorliegenden Quellcode-Auszug nicht sichtbar. Verwenden Sie daher die Beschriftung, die Ihnen in der tatsächlich geladenen Website angezeigt wird.

### 4.3 Vorschau prüfen

Prüfen Sie das große Vorschaufenster in der Vorschaukarte:

1. Vergleichen Sie die Darstellung mit dem eingegebenen HTML.
2. Kontrollieren Sie, ob Stylesheets, Bilder und Verweise wie vorgesehen dargestellt werden.
3. Prüfen Sie die Darstellung bei unterschiedlichen Fensterbreiten.

Bei Geräten mit schmaler Breite werden die beiden Karten untereinander angezeigt. Dadurch kann das Vorschaufenster weiterhin breit, aber deutlich tiefer positioniert sein.

### 4.4 Darstellung ändern

1. Klicken Sie in der Navigationsleiste auf die rechte Aktionsschaltfläche.
2. Prüfen Sie, ob die Seite in den dunklen Farbmodus wechselt.

Im Quellcode ist ein Dark-Theme für `[data-theme="dark"]` definiert. Ein tatsächlich sichtbarer Schalter mit der Beschriftung „Dark Mode“ oder ähnlich ist im Auszug jedoch nicht enthalten. Die Zuordnung der Aktionsschaltfläche zum Theme-Schalter ist deshalb eine **begründete Vermutung**, nicht vollständig bestätigt.

---

## 5. Kundenservice-Chat

### 5.1 Zweck

Am rechten unteren Rand befindet sich ein fester Support-Button. Er öffnet ein Chat-Fenster mit der Überschrift:

- **„lamacHub Kundenservice“**
- **„KI-gestützter Support“**

Das Chatfenster ist im Desktop-Bereich ungefähr 390 Pixel breit und bis zu 570 Pixel hoch. Auf kleinen Bildschirmen passt es sich an die verfügbare Breite und Höhe an.

### 5.2 Chat öffnen

1. Klicken Sie auf den runden grünen Button mit dem Kundensupport-Symbol rechts unten.
2. Das Chatfenster öffnet sich über der Seite.
3. Eine Begrüßung erscheint: „Hallo! Wie kann ich dir weiterhelfen?“

### 5.3 Nachricht senden

1. Klicken Sie in das Eingabefeld mit dem Platzhalter „Nachricht schreiben“.
2. Geben Sie Ihre Frage ein.
3. Klicken Sie auf das runde Senden-Symbol rechts neben dem Eingabefeld.

Alternativ kann das Formular per Eingabetaste abgeschickt werden, sofern der Browser das Standardverhalten des Formulars ausführt.

Für das Eingabefeld gelten folgende bestätigte Einschränkungen:

- Maximale Länge: 1800 Zeichen,
- automatische Vervollständigung ist deaktiviert,
- ein leeres Eingabefeld ist nicht zulässig.

### 5.4 Während der Antwort

Während der Kundenservice antwortet:

- wird eine Statusanzeige mit drei animierten Punkten eingeblendet,
- die Sendeschaltfläche wird deaktiviert,
- der Chat scrollt automatisch zum neuesten Eintrag.

Die Schaltfläche kann erst wieder verwendet werden, wenn die laufende Anfrage abgeschlossen ist.

### 5.5 Antwortformatierung

Antworten können folgende Formatierungen darstellen:

- Überschriften,
- Absätze,
- Listen,
- Tabellen,
- Zitate,
- Inline-Code,
- Codeblöcke,
- fett, kursiv und durchgestrichen,
- horizontale Linien,
- HTTP- und HTTPS-Links.

Links werden in einem neuen Tab geöffnet. Der Quellcode setzt dabei `noopener noreferrer`, um den neuen Tab technisch abzusichern.

### 5.6 Chat schließen

1. Klicken Sie oben rechts im Chatfenster auf das „×“.
2. Das Fenster wird geschlossen.
3. Über den grünen runden Button können Sie es erneut öffnen.

---

## 6. Inhalte, Eingaben und Ausgaben

### 6.1 HTML-Eingabefeld

**Eingabe:** HTML- beziehungsweise möglicherweise CSS- und JavaScript-Code  
**Ausgabe:** Im sichtbaren Quellcode ist nicht eindeutig feststellbar, was genau erzeugt wird.

Mögliche Ausgaben sind aufgrund der Struktur:

- HTML-Code in einem Ausgabefeld,
- eine gerenderte Vorschau.

Welche dieser Ausgaben tatsächlich befüllt wird und ob beide gleichzeitig reagieren, ist im unvollständigen Quellcode nicht eindeutig erkennbar.

### 6.2 Support-Eingabefeld

**Eingabe:** Freitext mit bis zu 1800 Zeichen  
**Ausgabe:** Eine Antwort des KI-gestützten Kundenservice  
**Verarbeitung:** Die Anfrage wird an einen externen Worker-Dienst übertragen. Die konkrete Adresse wird hier aus Sicherheits- und Konfigurationsgründen nicht wiedergegeben.

### 6.3 Ausgabeverhalten

Bestätigt sind:

- Chatnachrichten werden als normaler Text eingefügt,
- Bot-Antworten werden als Markdown interpretiert,
- die Chat-Historie wird für die laufende Sitzung im Browser gehalten,
- während einer laufenden Anfrage wird der Senden-Button deaktiviert.

**Im Quellcode nicht eindeutig erkennbar:**

- ob der Chatverlauf dauerhaft gespeichert wird,
- ob ein Zurücksetzen oder Löschen der Historie angeboten wird,
- wie lange Serverantworten oder Chatdaten gespeichert werden,
- welche Daten an den externen Kundenservice übertragen werden.

---

## 7. Responsive Darstellung

### 7.1 Desktop

- Maximale Inhaltsbreite: 1400 Pixel,
- zwei gleich breite Arbeitskarten,
- Navigationsleiste mit Branding links und Aktion rechts,
- Vorschauhöhe: 500 Pixel.

### 7.2 Tablet und Mobilgeräte

Bei einer Fensterbreite von höchstens 1000 Pixeln:

- werden die Karten untereinander angezeigt,
- die Hero-Überschrift wird kleiner.

Bis 480 Pixel Breite:

- bewegt sich der Support-Button näher an den Bildschirmrand,
- das Chatfenster nutzt fast die gesamte verfügbare Breite,
- das Chatfenster passt seine Höhe an den verfügbaren Viewport an.

Die Oberfläche berücksichtigt außerdem die Systemeinstellung „Bewegung reduzieren“. Bei aktivierter Einstellung werden Animationen des Chatfensters und der Statusanzeige deaktiviert.

---

## 8. Datenschutz und Berechtigungen

### 8.1 Externe Ressourcen

Die Website bindet Schriftarten von Google Fonts ein. Beim Aufruf der Seite kann dadurch eine Verbindung zu Google Fonts entstehen. Im vorliegenden Quellcode ist keine Einwilligungsbanner-Logik für diese externe Ressource erkennbar.

### 8.2 Kundenservice

Der Kundens
