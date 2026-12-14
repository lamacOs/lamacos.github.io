<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder – Support-Dokumentation

**Website:** HTMLBuilder  
**Vermuteter Zweck:** Online-Tool zum Erstellen, Bearbeiten und Anzeigen von HTML-Code  
**Quellcode-Pfad:** `HTMLBuilder/index.html`  
**Erstellungsdatum der Dokumentation:** 11.03.2025

> **Hinweis zur Quellcode-Analyse:** Der bereitgestellte Quellcode ist gekürzt. Bestätigt sind unter anderem der grundsätzliche Aufbau der Seite, die Gestaltung, das Eingabefeld, die Ausgabefläche, der Vorschau-Container, ein Dark-Theme sowie der integrierte lamacHub-Kundenservice. Die zugehörige JavaScript-Logik für den eigentlichen HTML-Builder ist im Auszug nicht vollständig enthalten. Funktionen, Aktionen und Beschriftungen, die daraus nicht eindeutig hervorgehen, werden nachfolgend ausdrücklich als nicht eindeutig erkennbar behandelt.

---

## 1. Überblick

HTMLBuilder ist eine einzelne, in HTML, CSS und JavaScript aufgebaute Website. Aus der Seitenstruktur lässt sich vermuten, dass Besucher dort HTML-Code eingeben, bearbeiten und anschließend in einer Ausgabe beziehungsweise Vorschau ansehen können.

Bestätigt im Quellcode sind:

- eine Navigationsleiste mit einem Bild und dem sichtbaren Namen „HTML Builder“,
- ein zentraler Begrüßungsbereich mit Überschrift und kurzer Beschreibung,
- ein zweispaltiger Arbeitsbereich,
- ein größeres Eingabefeld für Text beziehungsweise Quellcode,
- Aktionen für den Hauptbereich,
- ein Ausgabebereich,
- ein separater Bereich für eine gerenderte Vorschau,
- ein dunkles Farbschema,
- ein integrierter KI-gestützter Kundenservice von lamacHub.

Ob die Website tatsächlich aus beliebig eingegebenem HTML ein vollständiges Dokument erzeugt, welche Editorfunktionen vorhanden sind und wie die Vorschau aktualisiert wird, ist im gekürzten Quellcode nicht eindeutig erkennbar.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die Nutzung wird ein aktueller Browser mit folgenden Funktionen empfohlen:

- JavaScript,
- HTML5,
- CSS3,
- Unterstützung für `localStorage` oder `sessionStorage`, falls die Theme-Einstellung lokal gespeichert wird,
- eine Internetverbindung, wenn der externe Schriftartendienst oder der Kundenservice verwendet werden soll.

Die Seite lädt die Schriftart „Inter“ von Google Fonts. Für die Grundfunktionen dürfte dieser externe Abruf nicht zwingend erforderlich sein; bei einer blockierten oder nicht verfügbaren Internetverbindung kann die Seite jedoch mit einer Ersatzschriftart dargestellt werden.

### 2.2 Berechtigungen und Zugang

Im Quellcode ist kein Anmeldeformular und keine Benutzerverwaltung erkennbar. Der gezeigte Arbeitsbereich scheint daher ohne Anmeldung erreichbar zu sein.

Ob die Ausführung oder Speicherung von HTML-Codes weiteren Berechtigungen unterliegt, ist im Quellcode nicht eindeutig erkennbar.

---

## 3. Sichtbare Bereiche der Website

### 3.1 Navigationsleiste

Im oberen Bereich befindet sich eine Leiste mit:

- einem Marken- bzw. Logo-Bild,
- dem sichtbaren Text **„HTML Builder“**,
- einem orangefarbenen Schaltflächenbereich.

Im CSS wird für diese Schaltflächen die Klasse `theme-btn` verwendet. Daraus lässt sich vermuten, dass mindestens eine Schaltfläche das Erscheinungsbild zwischen hell und dunkel umschaltet.

**Im Quellcode nicht eindeutig erkennbar:**

- die sichtbare Beschriftung der Theme-Schaltfläche,
- ob der aktuelle Theme-Zustand dauerhaft gespeichert wird,
- ob weitere Schaltflächen in der Navigationsleiste vorhanden sind.

### 3.2 Begrüßungsbereich

Unterhalb der Navigationsleiste befindet sich ein zentraler Hero-Bereich mit:

- einer großen orangefarbenen Überschrift,
- einer kurzen erläuternden Textzeile.

Die konkreten Texte sind im bereitgestellten Auszug nicht vollständig enthalten. Der Bereich dient vermutlich dazu, den Zweck des Builders kurz zu erklären.

### 3.3 Arbeitsbereich

Der Hauptbereich ist als Raster mit zwei Spalten aufgebaut.

#### Linke Spalte

Die linke Spalte enthält:

- eine Karte mit einer Überschrift der Ebene `h2`,
- ein mehrzeiliges Eingabefeld,
- eine Zeile mit Aktionsschaltflächen.

Das Eingabefeld besitzt:

- eine Mindesthöhe von 250 Pixeln,
- eine veränderbare Höhe,
- eine monospazierte Schrift,
- einen der Website-Farbe entsprechenden Hintergrund,
- einen sichtbaren Rahmen.

Es ist daher für die Eingabe von HTML- beziehungsweise CSS-Code geeignet.

#### Rechte Spalte

Die rechte Spalte enthält:

- eine Ausgabe- beziehungsweise Ergebnisfläche mit der ID `output`,
- einen Vorschau-Container mit der Klasse `preview`,
- eine Vorschaufläche mit einer Höhe von 500 Pixeln.

Die Vorschau ist als eingebetteter Rahmen (`iframe`) gestaltet. Der Quellcode enthält jedoch nicht die vollständige Logik, die festlegt, wann und mit welchem Inhalt dieser Rahmen aktualisiert wird.

**Bestätigt:** Für die Vorschau ist ein reservierter Bereich vorhanden.  
**Nicht eindeutig erkennbar:** Ob die Vorschau live während der Eingabe aktualisiert wird, ob das Ausgabefeld formatierten oder rohen HTML-Code anzeigt und ob eine Ausgabemöglichkeit zum Kopieren oder Herunterladen existiert.

### 3.4 Responsives Layout

Bei einer Bildschirmbreite von höchstens 1000 Pixeln wird das zweispaltige Raster in eine einzige Spalte umgebrochen. Dadurch erscheinen Eingabe- und Ausgabebereich untereinander.

Die Hero-Überschrift wird in dieser Ansicht von 3 rem auf 2 rem verkleinert.

### 3.5 Footer

Am Ende der Seite befindet sich ein zentrierter Footer mit grauer Textfarbe und zusätzlichem Abstand zum Hauptinhalt.

Der genaue Footer-Text ist im gekürzten Auszug nicht sichtbar.

---

## 4. Bedienung des HTMLBuilders

Die folgenden Schritte beschreiben den erkennbaren Aufbau. Einzelne Aktionsbeschriftungen und ihre genaue Wirkung sind nur eingeschränkt bekannt.

### 4.1 HTML-Code eingeben

1. Öffnen Sie die Website.
2. Wechseln Sie bei Bedarf vom Startbereich zur Bearbeitungsfläche.
3. Klicken oder tippen Sie in das große Eingabefeld im linken Bereich.
4. Geben Sie Ihren HTML-Code ein.
5. Passen Sie die Höhe des Eingabefelds bei Bedarf über dessen unteren Rand an, sofern Ihre Maus oder das verwendete Eingabegerät das Ziehen unterstützt.

Beispiel für einen einfachen Einstieg:

```html
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Meine Seite</title>
</head>
<body>
  <h1>Hallo Welt</h1>
  <p>Dies ist eine HTML-Vorschau.</p>
</body>
</html>
```

### 4.2 Builder-Aktion ausführen

1. Prüfen Sie den eingegebenen Code.
2. Wählen Sie eine der sichtbaren Schaltflächen im Bereich **„actions“**.
3. Beobachten Sie das Ausgabefeld und die Vorschau.

Die genaue Zuordnung zwischen den sichtbaren Schaltflächen und ihren Funktionen ist im gekürzten JavaScript-Code nicht eindeutig erkennbar. Aus dem HTML allein lassen sich daher keine konkreten Namen wie „Generieren“, „Vorschau aktualisieren“, „Kopieren“, „Zurücksetzen“ oder „Download“ ableiten.

### 4.3 Ausgabe prüfen

1. Lesen Sie den Inhalt des Ausgabefelds mit der ID `output`.
2. Prüfen Sie anschließend die darunter beziehungsweise daneben angezeigte Vorschau.
3. Korrigieren Sie Fehler direkt in der Eingabe und wiederholen Sie die jeweilige Aktion.

**Bestätigt:** Ein Ausgabebereich und eine separate Vorschau sind vorgesehen.  
**Im Quellcode nicht eindeutig erkennbar:** Das genaue Ausgabeformat und ob die Vorschau automatisch oder erst nach einer Schaltflächenaktion aktualisiert wird.

### 4.4 Darstellung ändern

1. Betätigen Sie die im Kopfbereich vorgesehene Theme-Schaltfläche.
2. Prüfen Sie, ob Hintergrund, Textfarben, Karten und Rahmen auf das dunkle Farbschema wechseln.

Die konkrete sichtbare Beschriftung der Schaltfläche ist im Auszug nicht enthalten. Die Dark-Theme-Regeln sind im Quellcode jedenfalls definiert.

---

## 5. Eingaben und Ausgaben

### 5.1 Eingabe

Für den Builder ist ein sichtbares, mehrzeiliges Texteingabefeld vorhanden. Es ist nicht ersichtlich, ob zusätzlich eine Datei-Upload-Funktion, ein Dropdown für Ausgabeformate oder mehrere Tabs existieren.

### 5.2 Ausgabe

Der Quellcode enthält:

- ein Ausgabefeld mit der ID `output`,
- eine Vorschau mit der Klasse `preview`,
- eine Vorschaufläche mit 500 Pixeln Höhe.

Die Ausgabe kann optisch formatiert werden, da im Stylesheet für `#output` unter anderem ein Rahmenradius und eine Mindesthöhe festgelegt sind. Das konkrete Ausgabeformat ist jedoch nicht eindeutig erkennbar.

### 5.3 Formatierung

Im Chatbereich des Kundenservice werden Markdown-Formatierungen verarbeitet. Dazu gehören:

- Überschriften,
- Absätze,
- Listen,
- Hervorhebungen,
- kursiver Text,
- durchgestrichener Text,
- Inline-Code,
- Codeblöcke,
- Tabellen,
- Zitate,
- horizontale Linien,
- HTTP- und HTTPS-Links.

Diese Formatierungen beziehen sich auf den Kundenservice und sind nicht automatisch als Bearbeitungsfunktionen des HTMLBuilders dokumentiert.

---

## 6. Integrierter lamacHub-Kundenservice

Unabhängig vom Builder ist rechts unten ein fester Kundenservice-Schalter sichtbar. Er öffnet ein Chatfenster mit der Überschrift **„lamacHub Kundenservice“** und dem Untertitel **„KI-gestützter Support“**.

### 6.1 Chat öffnen

1. Klicken Sie auf den runden grünen Support-Schalter am rechten unteren Bildschirmrand.
2. Das Chatfenster öffnet sich über der Seite.
3. Die Begrüßung **„Hallo! Wie kann ich dir weiterhelfen?“** wird angezeigt.

### 6.2 Nachricht senden

1. Klicken Sie in das Eingabefeld mit dem Platzhalter **„Nachricht schreiben“**.
2. Geben Sie Ihre Frage oder Problembeschreibung ein.
3. Klicken Sie auf das runde Senden-Symbol am rechten Rand des Eingabefelds oder drücken Sie die Eingabetaste, sofern das Formular den Standardversand unterstützt.
4. Während der Verarbeitung zeigt eine animierte Statusanzeige **„Kundenservice antwortet“**.
5. Die Antwort erscheint als formatierte Chatnachricht.

Das Eingabefeld ist auf 1800 Zeichen begrenzt und als erforderlich markiert. Eine leere Nachricht kann daher nicht versendet werden.

### 6.3 Chat schließen

1. Klicken Sie oben rechts im Chatfenster auf das **„×“**.
2. Das Chatfenster wird geschlossen.
3. Über den grünen Support-Schalter können Sie es erneut öffnen.

### 6.4 Unterstützte Formatierung

Der Kundenservice kann Antworten unter anderem in folgenden Formaten darstellen:

- Markdown-Überschriften,
- fett und kursiv,
- Listen,
- Tabellen,
- Codeblöcke,
- Links,
- Zitate.

HTML aus eingehenden Support-Antworten wird vor der Darstellung escaped. Links werden nur für die Protokolle `http` und `https` erzeugt und öffnen sich in einem neuen Tab mit zusätzlichen Browserschutzattributen.

### 6.5 Verfügbarkeit und Verbindungsabhängigkeit

Der Kundenservice sendet Anfragen an einen externen Dienst. Für eine Antwort ist daher eine funktionierende Internetverbindung und ein erreichbarer Backend-Dienst erforderlich.

**Im Quellcode nicht eindeutig erkennbar:**

- welche konkreten Daten neben der Nachricht übertragen werden,
- ob frühere Chatnachrichten dauerhaft gespeichert werden,
- ob es eine serverseitige Konversationshistorie gibt,
- welche Datenschutzrichtlinie für den Supportdienst gilt,
- ob der Dienst authentifiziert oder durch ein Geheimnis geschützt ist.

Ein möglicher Geheimniswert wurde bei der Dokumentation bewusst nicht wiedergegeben.

---

## 7. Typische Probleme und Fehlerbehebung

### 7.1 Die Vorschau bleibt leer

1. Prüfen Sie, ob im Eingabefeld überhaupt HTML-Code vorhanden ist.
2. Achten Sie darauf, dass der Code nicht nur als Text in Anführungszeichen steht.
3. Verwenden Sie ein vollständiges Grundgerüst mit `DOCTYPE`, `html`, `head` und `body`.
4. Schließen Sie alle geöffneten HTML-Tags.
5. Führen Sie die im Quellcode nicht eindeutig erkennbare Builder-Aktion erneut aus.
6. Laden Sie die Seite neu und prüfen Sie, ob das Problem weiterhin besteht.

### 7.2 Der HTML-Code erscheint nicht korrekt in der Vorschau

1. Prüfen Sie auf falsch verschachtelte Elemente, beispielsweise:

   ```html
   <p><strong>Text</p></strong>
   ```

2. Schließen Sie Tags in der Reihenfolge, in der sie geöffnet wurden.
3. Entfernen Sie widersprüchliche CSS-Regeln.
4. Prüfen Sie, ob im Dokument ein `charset` angegeben ist:

   ```html
   <meta charset="UTF-8">
   ```
