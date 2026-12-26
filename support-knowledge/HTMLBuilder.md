<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder

- **Website-Name:** HTMLBuilder
- **Vermuteter Zweck:** Ein browserbasierter HTML-Builder, in dem Besucher HTML-Code eingeben, die Ausgabe ansehen und eine Live-Vorschau prüfen können. Zusätzlich ist ein KI-gestützter Kundenservice-Chat integriert.
- **Quellcode-Pfad:** `HTMLBuilder`
- **Quellcode-Datei:** `HTMLBuilder/index.html`
- **Datum der Erstellung:** 8. März 2025

> **Hinweis zur Quellcodeanalyse:** Der bereitgestellte Auszug ist gekürzt. Einige sichtbare Bereiche lassen sich aus dem HTML und CSS ableiten, während Bedienlogik, Texte und weitere HTML-Elemente nicht vollständig überprüfbar sind. Nicht eindeutig erkennbare Funktionen sind entsprechend gekennzeichnet.

---

## 1. Überblick

HTMLBuilder ist eine einzelne Webanwendung, die aus folgenden Bereichen besteht:

1. Kopf- und Navigationsbereich
2. Hero-Bereich mit einer Hauptüberschrift
3. Zwei nebeneinander angeordnete Karten:
   - Eingabe- und Ausgabebereich
   - Vorschau- und Aktionsbereich
4. Footer
5. Fest positionierter Kundenservice-Chat

Die Seite ist für Besucher ohne sichtbare Anmeldung ausgelegt. Im bereitgestellten Quellcode ist kein Anmelde-, Registrierungs- oder Bezahlbereich erkennbar.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Um HTMLBuilder zu verwenden, benötigen Besucher:

- einen aktuellen Browser mit JavaScript-Unterstützung,
- eine Internetverbindung,
- für die vollständige Darstellung der Schriftart „Inter“ eine Verbindung zu Google Fonts,
- für die Nutzung des KI-Chats eine erreichbare Verbindung zum externen Support-Dienst.

Die Schriftart wird bei nicht verfügbarer externer Verbindung voraussichtlich durch eine im Browser verfügbare Ersatzschriftart dargestellt. Der HTMLBuilder selbst bleibt davon grundsätzlich nutzbar.

### 2.2 Inhaltliche Voraussetzungen

Für den Builder wird HTML-Code eingegeben. Die Unterstützung einzelner HTML-Elemente, Attribute, Stylesheets und Skripte ist von der Ausführungslogik abhängig.

**Im Quellcode nicht eindeutig erkennbar:**

- ob eine Validierung der eingegebenen HTML-Struktur stattfindet,
- ob fehlerhafter HTML-Code korrigiert wird,
- ob externe CSS-Dateien, Bilder oder Skripte unterstützt werden,
- ob Dateien importiert oder exportiert werden können.

---

## 3. Sichtbare Bereiche

## 3.1 Navigationsbereich

Im oberen Seitenbereich befindet sich eine Navigationsleiste mit:

- einem Bild und dem Text „HTML Builder“ als Markenbereich,
- mindestens einer Schaltfläche auf der rechten Seite.

Für diese Schaltfläche ist im CSS die Klasse `theme-btn` definiert. Zusammen mit dem Attribut `data-theme="dark"` liegt nahe, dass es sich um einen Schalter zwischen einem hellen und einem dunklen Erscheinungsbild handelt.

**Bestätigt:**

- Die Seite besitzt einen hellen Standardstil.
- Für den dunklen Modus sind eigene Farben definiert.
- Beim Umschalten soll sich die Darstellung weich animieren.

**Im Quellcode nicht eindeutig erkennbar:**

- die sichtbare Beschriftung der Design-Schaltfläche,
- ob die Auswahl dauerhaft gespeichert wird,
- ob die Einstellung automatisch an die Systemeinstellung angepasst wird.

---

## 3.2 Hero-Bereich

Unterhalb der Navigationsleiste ist ein zentrierter Einleitungsbereich vorgesehen. Dieser enthält:

- eine große Hauptüberschrift in orangefarbener Hervorhebung,
- einen erklärenden Untertitel.

Die konkreten Texte sind im bereitgestellten Auszug nicht vollständig enthalten.

---

## 3.3 Eingabe- und Ausgabebereich

Das zentrale Raster besteht auf breiten Bildschirmen aus zwei gleich breiten Spalten. Bei einer Bildschirmbreite von maximal 1.000 Pixeln werden die Spalten untereinander angeordnet.

Im linken Bereich ist ein mehrzeiliges Eingabefeld mit folgenden Eigenschaften vorgesehen:

- monospaced Schrift,
- Mindesthöhe von 250 Pixeln,
- vertikale Größenänderung durch Ziehen des unteren Randes,
- Anpassung an die verfügbare Breite.

Die technische Bezeichnung des Eingabefeldes ist im Auszug nicht eindeutig erkennbar. Es handelt sich nach Layout und Platzierung sehr wahrscheinlich um das Eingabefeld für HTML-Code.

**Begründete Vermutung:** Besucher können links HTML-Code eingeben und rechts die erzeugte Ausgabe beziehungsweise eine Vorschau sehen.

---

## 3.4 Aktionsbereich

Unterhalb des Eingabefeldes ist ein Bereich mit der Klasse `actions` vorgesehen. Er kann mehrere Schaltflächen nebeneinander oder – bei wenig Platz – untereinander enthalten.

Im CSS ist die Klasse `action-btn` definiert. Die Schaltflächen erscheinen orangefarben.

**Im Quellcode nicht eindeutig erkennbar:**

- die sichtbaren Bezeichnungen der Aktionsschaltflächen,
- ob Code ausgeführt, formatiert, kopiert, gespeichert oder zurückgesetzt wird,
- ob mehrere Aktionen vorhanden sind.

Die folgenden Beschreibungen sollten daher erst nach Prüfung der vollständigen Datei als konkrete Bedienanleitung verwendet werden.

---

## 3.5 Ausgabebereich

Ein Ausgabebereich mit der ID `output` ist vorgesehen. Er besitzt eine Mindesthöhe von 250 Pixeln.

Der Quellcode enthält außerdem eine Klasse `preview` für ein eingebettetes Frame mit:

- voller Breite,
- 500 Pixeln Höhe,
- keinem sichtbaren Rahmen,
- weißem Hintergrund,
- abgerundeten Ecken.

**Begründete Vermutung:** Das Frame dient zur Live-Vorschau des eingegebenen HTML-Codes.

**Im Quellcode nicht eindeutig erkennbar:**

- ob die Ausgabe als Quelltext oder gerenderte Vorschau erscheint,
- ob beide Darstellungsformen gleichzeitig sichtbar sind,
- ob Skripte innerhalb der Vorschau ausgeführt werden,
- ob externe Ressourcen in der Vorschau blockiert werden.

---

## 3.6 Footer

Am unteren Seitenende befindet sich ein zentrierter Footer. Er wird in einem zurückhaltendengrauen Text dargestellt und ist durch einen größeren Abstand vom Hauptinhalt getrennt.

Der konkrete Footer-Text ist im Auszug nicht sichtbar.

---

# 4. Bedienung des HTMLBuilders

## 4.1 HTML-Code eingeben

1. Öffnen Sie HTMLBuilder in einem aktuellen Browser.
2. Wechseln Sie in den Eingabebereich mit dem großen Textfeld.
3. Klicken Sie in das Textfeld.
4. Geben Sie den gewünschten HTML-Code ein.
5. Passen Sie bei Bedarf die Höhe des Textfeldes durch Ziehen des unteren Randes an.

Die Eingabe erfolgt in einem normalen mehrzeiligen Textfeld. Im bereitgestellten Auszug ist kein expliziter Platzhaltertext sichtbar.

---

## 4.2 Eingabe verarbeiten

Im Aktionsbereich sollten die für die Ausführung relevanten Schaltflächen angezeigt werden.

Da der zugehörige HTML- und JavaScript-Code gekürzt ist, lassen sich die sichtbaren Bezeichnungen und das genaue Verhalten nicht bestätigbar zuordnen.

**Begründete Vermutung:** Eine Aktionsschaltfläche aktualisiert die Ausgabe beziehungsweise die Vorschau.

Sofern eine solche Schaltfläche vorhanden ist, lautet der wahrscheinliche Ablauf:

1. HTML-Code in das Eingabefeld schreiben.
2. Die Aktionsschaltfläche anklicken.
3. Die Ausgabe beziehungsweise Vorschau im rechten Bereich prüfen.

**Wichtig:** Eine konkrete Bezeichnung wie „Generieren“, „Vorschau aktualisieren“ oder „Ausführen“ darf ohne Prüfung des vollständigen Codes nicht als Tatsache dargestellt werden.

---

## 4.3 Vorschau prüfen

1. Nach der Verarbeitung den Bereich mit der ID `output` beziehungsweise das Frame mit der Klasse `preview` öffnen.
2. Prüfen, ob die Darstellung dem eingegebenen HTML-Code entspricht.
3. Bei Abweichungen:
   - den HTML-Code auf fehlende schließende Tags prüfen,
   - CSS- und JavaScript-Referenzen kontrollieren,
   - den Code erneut verarbeiten,
   - falls möglich, zunächst ohne externe Ressourcen testen.

Ein automatischer Neuladen bei jeder Eingabe ist im Quellcode nicht eindeutig erkennbar.

---

## 4.4 Erscheinungsbild wechseln

Falls die Design-Schaltfläche sichtbar ist:

1. Die Schaltfläche in der rechten Seite der Navigationsleiste anklicken.
2. Prüfen, ob Hintergrund, Textfarben und Kartenfarben wechseln.
3. Die Schaltfläche erneut anklicken, um zur vorherigen Darstellung zurückzukehren.

**Im Quellcode nicht eindeutig erkennbar:** die genaue Beschriftung oder das Symbol der Schaltfläche.

---

# 5. KI-gestützter Kundenservice

## 5.1 Chat öffnen

In der rechten unteren Ecke befindet sich ein fester runder Chat-Knopf mit einem Gesichts-/Dialog-Symbol.

1. Klicken Sie auf den runden Knopf rechts unten.
2. Das Fenster „lamacHub Kundenservice“ öffnet sich.
3. Die Begrüßung „Hallo! Wie kann ich dir weiterhelfen?“ erscheint.

Der Chat ist auch auf Mobilgeräten verfügbar. Bei einer Bildschirmbreite von maximal 480 Pixeln wird er fast über die gesamte Breite des sichtbaren Bereichs geöffnet.

---

## 5.2 Nachricht senden

1. Das Eingabefeld mit dem Platzhalter „Nachricht schreiben …“ auswählen.
2. Die Frage oder Beschreibung eingeben.
3. Den Pfeil rechts neben dem Eingabefeld anklicken.
4. Ihre Nachricht wird im Chatverlauf angezeigt.
5. Während der Verarbeitung erscheint eine animierte Statusanzeige mit dem Hinweis „Kundenservice antwortet“.

Alternativ kann die Nachricht mit der Eingabetaste abgeschickt werden, sofern das Formular den üblichen Browsern Submit-Verhalten unterstützt. Diese Bedienung ist im Quellcode nicht ausdrücklich dokumentiert und daher nur eine Vermutung.

---

## 5.3 Chat schließen

1. Das „×“ in der Kopfzeile des Chatfensters anklicken.
2. Das Chatfenster wird ausgeblendet.
3. Der runde Chat-Knopf rechts unten bleibt verfügbar.

---

## 5.4 Unterstützte Darstellung im Chat

Antworten können im Chat strukturiert dargestellt werden. Im Quellcode sind folgende Formatierungen vorgesehen:

- Überschriften,
- Absätze,
- Listen,
- kursive und fette Textstellen,
- durchgestrichener Text,
- Inline-Code,
- Codeblöcke,
- Tabellen,
- Zitate,
- horizontale Linien,
- Links.

Links werden nur für HTTP- und HTTPS-Adressen erzeugt und öffnen sich in einem neuen Tab. Die Antworttexte werden vor der HTML-Ausgabe maskiert, sodass HTML aus der Antwort nicht direkt als Seiteninhalt interpretiert wird.

---

## 5.5 Eingabegrenzen

Das Chat-Eingabefeld:

- ist erforderlich,
- besitzt den Platzhalter „Nachricht schreiben …“,
- erlaubt maximal 1.800 Zeichen,
- deaktiviert die automatische Browser-Vervollständigung.

Während bereits eine Antwort verarbeitet wird, ist die Sendeschaltfläche deaktiviert. So sollen doppelte parallele Anfragen vermieden werden.

---

## 5.6 Verfügbarkeit des Chatdienstes

Der Chat sendet Anfragen an einen externen Support-Dienst. Der konkrete technische Endpunkt wird aus Sicherheits- und Konfigurationsgründen nicht wiedergegeben.

Der Chat benötigt daher:

- eine funktionierende Internetverbindung,
- einen erreichbaren externen Dienst,
- eine vom Browser akzeptierte Anfrage.

**Im Quellcode nicht eindeutig erkennbar:**

- ob Antworten gespeichert oder serverseitig protokolliert werden,
- welche personenbezogenen Daten an den Support-Dienst übertragen werden,
- wie lange der Chatverlauf gespeichert wird,
- ob eine Anmeldung für den Chat erforderlich ist,
- ob es eine Kontaktmöglichkeit zu einem Menschen gibt.

---

# 6. Datenschutz und Berechtigungen

## 6.1 Keine sichtbare Anmeldung

Im bereitgestellten Quellcode ist kein Anmeldeformular erkennbar. Der HTMLBuilder ist daher im vorliegenden Stand ohne sichtbare Anmeldung nutzbar.

Es gibt außerdem keine erkennbaren Hinweise auf:

- Benutzerkonten,
- Rollen,
- Administratorrechte,
- kostenpflichtige Funktionen,
- Lizenzschlüssel,
- Speicherung der eingegebenen Codes.

**Im Quellcode nicht eindeutig erkennbar:** ob die Website serverseitig trotzdem Zugriffs-, Speicher- oder Authentifizierungsmechanismen verwendet.

---

## 6.2 Externe Ressourcen

Die Seite lädt die Schriftart „Inter“ über Google Fonts. Dabei kann der Server von Google Fonts grundsätzlich die angeforderten Verbindungsdaten des Besuchers verarbeiten.

Außerdem verwendet der Chat einen externen KI-Support-Dienst.

Für den Datenschutz ist daher zu beachten:

- Beim Aufruf der Website wird Google Fonts kontaktiert.
- Beim Absenden einer Chatnachricht wird die Nachricht an den externen Support-Dienst übertragen.
- Es sollten keine Passwörter, Tokens, personenbezogenen Daten oder vertraulichen Geschäftsdaten in den Chat eingegeben werden.
- Auch im HTML
