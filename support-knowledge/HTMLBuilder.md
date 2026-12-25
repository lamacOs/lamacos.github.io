<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder – Support-Dokumentation

**Vermuteter Zweck:** HTMLBuilder ist eine browserbasierte Website zum Erstellen, Bearbeiten und Anzeigen von HTML-Code. Eine Eingabemaske, eine Ausgabe, eine Vorschau sowie Schaltflächen für Aktionen und einen Dark Mode sind im Quellcode angelegt. Die vollständigen JavaScript-Funktionen des HTML-Editors sind im bereitgestellten Ausschnitt jedoch nicht enthalten.

**Quellcode-Pfad:** `HTMLBuilder/index.html`  
**Datum der Erstellung:** 18.03.2025

---

## 1. Überblick

HTMLBuilder ist eine einzelne, statische Website. Im Quellcode ist kein Login, kein Benutzerkonto und keine serverseitige Datenspeicherung für den HTML-Editor erkennbar.

Die Website verwendet ein responsives Layout mit zwei nebeneinanderliegenden Karten auf größeren Bildschirmen. Auf schmaleren Bildschirmen werden die Karten untereinander angezeigt.

### Bestätigte Bereiche

1. Navigationsleiste mit Markenbereich
2. Hero-Bereich mit Überschrift und Unterzeile
3. Kartenbereich mit zwei Hauptkarten
4. Eingabebereich für HTML beziehungsweise Quellcode
5. Aktionsschaltflächen
6. Ausgabebereich
7. HTML-Vorschau in einem eingebetteten Rahmen
8. Fußbereich
9. KI-gestützter Kundenservice-Chat

---

## 2. Voraussetzungen

### Für die Verwendung des HTMLBuilders

- Ein aktueller Browser mit Unterstützung für HTML, CSS und JavaScript
- Internetzugang, sofern die extern geladene Schriftart und der Kundenservice verwendet werden sollen
- Grundkenntnisse in HTML und CSS werden für die effektive Nutzung empfohlen

### Für den Kundenservice-Chat

- Internetzugang
- Ein Browser, der JavaScript ausführt
- Keine Anmeldung ist im Quellcode erkennbar

Die vom Chat angesprochenen Dienste, Datenverarbeitung und Aufbewahrungsdauer sind **im Quellcode nicht eindeutig erkennbar**.

---

## 3. Sichtbarer Aufbau der Website

## 3.1 Navigationsleiste

Im oberen Seitenbereich befindet sich eine Leiste mit:

- einem Bild mit einer maximalen Größe von 44 × 44 Pixeln,
- einem Markennamen neben dem Bild,
- einer Schaltfläche mit der CSS-Klasse `theme-btn`.

Die Funktion der Schaltfläche ist aus dem CSS und der Definition eines dunklen Farbschemas sehr wahrscheinlich der Wechsel zwischen einem hellen und einem dunklen Erscheinungsbild. Die konkrete sichtbare Beschriftung der Schaltfläche ist im bereitgestellten Ausschnitt nicht enthalten.

**Bestätigt:**  
- Die Seite besitzt ein helles Standardfarbschema.
- Ein dunkles Farbschema ist definiert.
- Es existiert eine Schaltfläche mit der Klasse `theme-btn`.

**Begründete Vermutung:**  
- Die Schaltfläche schaltet zwischen hellen und dunklen Farben um.

## 3.2 Hero-Bereich

Unterhalb der Navigationsleiste wird ein zentrierter Begrüßungsbereich angezeigt. Er enthält:

- eine große Hauptüberschrift,
- einen erläuternden Text,
- eine orange hervorgehobene Überschrift.

Die konkreten Texte sind im bereitgestellten Ausschnitt nicht enthalten.

## 3.3 Kartenbereich

Der Hauptbereich besteht aus zwei Karten. Die Karten werden auf Bildschirmen mit mehr als 1.000 Pixeln Breite nebeneinander und auf kleineren Bildschirmen untereinander dargestellt.

### Karte 1: Eingabe

Die erste Karte enthält ein mehrzeiliges Textfeld mit der ID `html-input` beziehungsweise einer entsprechenden im Quellcode erkennbaren Eingabe-ID. Das Textfeld:

- ist mindestens 250 Pixel hoch,
- kann in der Höhe vergrößert oder verkleinert werden,
- verwendet eine Monospace-Schrift,
- übernimmt die Text- und Hintergrundfarbe des gewählten Farbschemas.

Die sichtbare Beschriftung des Textfeldes ist im Auszug nicht enthalten. Der Zweck ergibt sich jedoch aus dem Kontext der Website: Es handelt sich sehr wahrscheinlich um den HTML-Editor.

### Karte 2: Ausgabe und Vorschau

Die zweite Karte enthält:

- eine Ausgabefläche mit der ID `output`,
- einen eingebetteten Vorschau-Container mit der Klasse `preview`,
- eine Höhe von 500 Pixeln für die Vorschau.

**Bestätigt:**  
- Für die Ausgabe ist eine eigene Fläche vorgesehen.
- Eine HTML-Vorschau ist technisch vorgesehen.
- Die Vorschau besitzt keinen sichtbaren Rahmen.

**Begründete Vermutung:**  
- Der Inhalt der Ausgabe wird gleichzeitig in der Vorschau gerendert.
- Die Ausgabe kann kopiert, heruntergeladen oder an einen Server übermittelt werden.

Die genaue Belegung der sichtbaren Schaltflächen ist **im Quellcode nicht eindeutig erkennbar**.

---

## 4. Bedienung des HTMLBuilders

## 4.1 HTML-Code eingeben

1. Öffnen Sie die Website.
2. Wechseln Sie zur Eingabekarte.
3. Klicken Sie in das große Textfeld.
4. Geben Sie Ihren HTML- beziehungsweise CSS-Code ein.
5. Ziehen Sie bei Bedarf den unteren Rand des Textfeldes nach unten, um mehr Platz zu erhalten.

Der Quellcode enthält keine automatische Formatierung, Syntaxhervorhebung oder Zeilennummern. Diese Funktionen sind daher nicht als bestätigt zu betrachten.

## 4.2 Code verarbeiten

1. Prüfen Sie den eingegebenen Code auf Tippfehler und offene beziehungsweise geschlossene Tags.
2. Betätigen Sie in der Aktionsleiste die zutreffende Aktionsschaltfläche.
3. Warten Sie, bis die Ausgabe beziehungsweise Vorschau aktualisiert wird.
4. Vergleichen Sie die Vorschau mit Ihrer Eingabe.

Die sichtbaren Namen und die konkreten Funktionen der Schaltflächen aus der Klasse `action-btn` sind im Auszug nicht enthalten. Daher kann keine eindeutige Anleitung gegeben werden, ob beispielsweise eine Schaltfläche „Generieren“, „Ausführen“, „Kopieren“, „Leeren“ oder „Speichern“ ausführt.

## 4.3 Ausgabe verwenden

1. Öffnen Sie den Ausgabebereich.
2. Prüfen Sie das erzeugte Ergebnis.
3. Markieren Sie den gewünschten Text mit der Maus.
4. Kopieren Sie ihn über das Kontextmenü oder die Tastenkombination **Strg+C** beziehungsweise **Cmd+C**.

Eine eigene Schaltfläche zum Kopieren ist im bereitgestellten Quellcode nicht eindeutig erkennbar.

## 4.4 Vorschau prüfen

1. Öffnen Sie die Karte mit der Vorschau.
2. Prüfen Sie, ob Layout, Bilder, Farben und Responsivität wie erwartet dargestellt werden.
3. Klicken Sie bei Bedarf mit der Maus in die Vorschau, um Links oder Bedienelemente des eingebetteten Inhalts zu testen.

Die Vorschau verwendet einen eingebetteten Rahmen. Ob der dargestellte Code vollständig isoliert von der Hauptseite ausgeführt wird, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 5. Dark Mode

1. Suchen Sie in der Navigationsleiste die Schaltfläche mit der Klasse `theme-btn`.
2. Betätigen Sie die Schaltfläche.
3. Prüfen Sie, ob sich Hintergrund, Karten, Text und Rahmen entsprechend dem dunklen Farbschema geändert haben.

### Mögliche Einschränkungen

- Ob die gewählte Einstellung dauerhaft gespeichert wird, ist **im Quellcode nicht eindeutig erkennbar**.
- Ob die Einstellung systemweit oder nur für diese Website gilt, ist nicht erkennbar.
- Wird die Website neu geladen, kann die Farbe daher wieder auf den Standard zurückfallen, sofern keine Speicherung vorhanden ist.

---

## 6. Kundenservice-Chat

## 6.1 Chat öffnen

1. Klicken Sie unten rechts auf die runde grüne Schaltfläche mit dem Unterstützungssymbol.
2. Das Chat-Fenster „lamacHub Kundenservice“ öffnet sich.
3. In der Kopfzeile stehen der Name des Kundenservice und die Bezeichnung „KI-gestützter Support“.

## 6.2 Nachricht senden

1. Klicken Sie in das Feld mit dem Platzhalter „Nachricht schreiben …“.
2. Geben Sie Ihre Frage ein.
3. Klicken Sie auf das Senden-Symbol, oder senden Sie das Formular mit der Eingabetaste.
4. Ihre Nachricht erscheint als grüne Nachricht in der Unterhaltung.
5. Während der Verarbeitung zeigt eine animierte Statusanzeige an, dass geantwortet wird.

Das Eingabefeld akzeptiert maximal 1.800 Zeichen. Das Attribut `required` verhindert das Absenden einer leeren Nachricht. Während laufender Anfragen wird die Sendeschaltfläche deaktiviert.

## 6.3 Chat schließen

1. Klicken Sie im Chat-Fenster oben rechts auf das Schließen-Symbol „×“.
2. Das Fenster wird ausgeblendet.
3. Über die runde Schaltfläche unten rechts können Sie es erneut öffnen.

## 6.4 Unterstützte Darstellung

Der Kundenservice kann Antworten in folgenden Formaten darstellen:

- Absätze,
- Überschriften,
- fett und kursiv gesetzter Text,
- durchgestrichener Text,
- Inline-Code,
- Codeblöcke,
- Aufzählungen und nummerierte Listen,
- Zitate,
- Links,
- Tabellen,
- horizontale Trennlinien.

Nur HTTP- und HTTPS-Links werden als klickbare Links erzeugt. Andere Linkformate werden nicht als Link übernommen. Von Antworten stammendes HTML wird vor der Darstellung maskiert, sodass die Antwort keine beliebigen HTML-Elemente direkt in den Chat einfügen kann.

---

## 7. Eingaben und Ausgaben

## 7.1 HTML-Eingabefeld

**Eingabe:** HTML-, CSS- oder sonstiger Quellcode  
**Ausgabe:** Eine Ausgabefläche und eine grafische Vorschau  
**Bestätigte Bearbeitungsfunktion:** vertikale Größenänderung des Textfelds

## 7.2 Chat-Eingabefeld

**Eingabe:** Text mit bis zu 1.800 Zeichen  
**Ausgabe:** Eine sichtbare Nutzernachricht und eine Antwort des Kundenservice

Der Quellcode enthält keine sichtbare Einstellung zum Löschen des Chatverlaufs. Ob der Verlauf beim Schließen, Neuladen oder Verlassen der Website gelöscht wird, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 8. Mobile Darstellung

Für schmale Bildschirme gelten folgende bestätigte Anpassungen:

- Die beiden Hauptkarten werden untereinander angezeigt.
- Die Hero-Überschrift wird kleiner.
- Der Kundenservice-Button bewegt sich näher an den unteren und rechten Bildschirmrand.
- Das Chat-Fenster nimmt fast die gesamte Bildschirmbreite ein.
- Der Chat passt sich an die verfügbare Bildschirmhöhe an.
- Animationen werden deaktiviert, wenn im Betriebssystem „reduzierte Bewegung“ aktiviert ist.

---

## 9. Typische Probleme und Fehlerbehebung

## 9.1 Der HTML-Builder reagiert nicht

1. Öffnen Sie die Seite in einem aktuellen Browser.
2. Laden Sie die Seite vollständig neu.
3. Deaktivieren Sie vorübergehend Erweiterungen, die Webseiteninhalte verändern.
4. Prüfen Sie die JavaScript-Konsole des Browsers auf Meldungen.
5. Falls vorhanden, verwenden Sie eine private Browsing-Fenster, um zwischengespeicherte Dateien auszuschließen.

Der vollständige JavaScript-Code des Builders ist im bereitgestellten Ausschnitt nicht enthalten. Daher kann eine konkrete Ursache für einen Ausfall der Generierung nicht bestätigt werden.

## 9.2 Die Vorschau bleibt leer

1. Prüfen Sie, ob das Eingabefeld tatsächlich HTML-Code enthält.
2. Stellen Sie sicher, dass zentrale HTML-Tags wie `<html>`, `<body>` und der Inhalt nicht durch ein Syntaxproblem beschädigt sind.
3. Schließen Sie alle Tags vollständig.
4. Klicken Sie die Aktionsschaltfläche erneut.
5. Prüfen Sie, ob JavaScript im Browser blockiert wird.

Ein leeres Ergebnis kann auch auf einen fehlerhaften Code oder eine nicht abgeschlossene HTML-Struktur zurückgehen. Das ist eine **begründete Vermutung**, da die konkrete Verarbeitungslogik nicht vollständig vorliegt.

## 9.3 Das Layout ist auf dem Smartphone gestört

1. Öffnen Sie die Website im mobilen Browser oder im Geräteemulationsmodus.
2. Prüfen Sie die horizontale Ausrichtung.
3. Entfernen Sie feste Breiten aus dem eingebetteten HTML.
4. Verwenden Sie stattdessen responsive Regeln wie `max-width: 100%`.
5. Prüfen Sie, ob eine zu breite Tabelle oder ein nicht umbrechbarer Text das Layout erweitert.

## 9.4 Der Kundenservice öffnet sich nicht

1. Klicken Sie die grüne Schaltfläche unten rechts erneut.
2. Prüfen Sie, ob JavaScript aktiviert ist.
3. Laden Sie die Seite neu.
4. Prüfen Sie die Netzwerkverbindung.
5. Öffnen Sie die Browserkonsole und prüfen Sie auf Netzwerk
