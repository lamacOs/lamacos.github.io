<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder

**Vermuteter Zweck:** Der Quellcode deutet auf einen browserbasierten HTML-Editor hin. Besucherinnen und Besucher können offenbar HTML eingeben, HTML-Code als Ausgabe anzeigen lassen und die gerenderte Vorschau in einem eingebetteten Rahmen betrachten. Zusätzlich ist ein KI-gestützter Kundenservice-Chat integriert.

**Repository-Pfad:** `HTMLBuilder`

**Quellcode:** `HTMLBuilder/index.html`

**Datum der Erstellung:** 16.03.2025

> **Hinweis zur Quellcode-Analyse:** Der bereitgestellte Auszug ist unvollständig und enthält außerdem einen auffälligen RTF-Block innerhalb der HTML-Datei. Aus dem eingebetteten RTF-Text wird außerdem JavaScript für den Kundenservice sichtbar. Die tatsächliche Verarbeitung der HTML-Eingabe, die konkreten Schaltflächenbeschriftungen und die vollständige Chat-Implementierung konnten deshalb nicht abschließend geprüft werden. Nicht eindeutig erkennbare Funktionen sind entsprechend gekennzeichnet.

---

## 1. Überblick

HTMLBuilder ist eine einzelne HTML-Seite mit einem responsiven Layout. Der Quellcode enthält die folgenden bestätigten Bereiche:

1. Kopfbereich mit Markenbereich
2. Hero-Bereich mit großer Überschrift und Beschreibung
3. Zwei nebeneinander angeordnete Kartenbereiche
4. Eingabebereich mit einem mehrzeiligen Textfeld
5. Ausgabe- und Vorschaubereich
6. Fußbereich
7. Fest positionierter lamacHub-Kundenservice-Chat

Die Seite unterstützt zwei Darstellungsmodi:

- **Heller Modus**
- **Darker Modus**

Ein entsprechendes `data-theme="dark"` ist im CSS definiert. Ob und durch welche sichtbare Bedienung das Theme umgeschaltet wird, ist im bereitgestellten Auszug nicht eindeutig erkennbar.

---

## 2. Voraussetzungen

### 2.1 Technische Voraussetzungen

Für die Nutzung werden ein aktueller Browser und eine Internetverbindung benötigt:

- Ein moderner Browser mit Unterstützung für HTML5 und CSS
- JavaScript für den Kundenservice-Chat
- Internetverbindung, damit die eingebundene Schrift und der externe Kundenservice erreicht werden können
- Für die Vorschau: Browserunterstützung für eingebettete HTML-Dokumente beziehungsweise `iframe`

Die Schrift „Inter“ wird über Google Fonts geladen. Die Chat-Antworten werden über einen externen Dienst bezogen.

### 2.2 Inhaltliche Voraussetzungen

Ein Benutzerkonto, eine Anmeldung oder eine Registrierung ist im vorliegenden Quellcode nicht erkennbar.

Es ist keine Berechtigungsprüfung für die HTML-Eingabe, die Ausgabe oder die Vorschau sichtbar. Ob serverseitig zusätzliche Einschränkungen bestehen, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 3. Sichtbare Bereiche der Website

## 3.1 Kopfbereich

Im Kopfbereich ist ein Markenelement vorgesehen:

- Ein Bild mit einer maximalen Größe von 44 × 44 Pixeln
- Daneben ein Textbereich für den Namen beziehungsweise die Marke

Der sichtbare Markenname kann aus dem vorliegenden Auszug nicht sicher abgeleitet werden. Der Seitentitel lautet:

```text
HTML Builder
```

Ein GitHub-Symbol ist im CSS vorhanden, aber die zugehörige Navigation beziehungsweise das verlinkte Ziel ist im Auszug nicht sichtbar. Daher wird kein solcher Menüpunkt als bestätigte Funktion dokumentiert.

## 3.2 Hero-Bereich

Unterhalb des Kopfbereichs befindet sich ein zentral ausgerichteter Hero-Bereich. Er enthält:

- Eine große Hauptüberschrift
- Eine kürzere Beschreibung beziehungsweise einen Untertitel

Die tatsächlichen Texte sind im bereitgestellten Ausschnitt nicht enthalten. Das Styling bestätigt außerdem:

- Orange Akzentfarbe für die Hauptüberschrift
- Graue oder hellblaue Sekundärfarbe für den Beschreibungstext
- Anpassung der Überschriftenschriftgröße auf kleineren Bildschirmen

## 3.3 Arbeitsbereich

Der Arbeitsbereich besteht aus einem Raster mit zwei gleich breiten Spalten. Jede Spalte enthält eine Karte.

Auf Bildschirmen mit einer Breite von mehr als 1.000 Pixeln stehen die Karten nebeneinander. Bei einer Breite von höchstens 1.000 Pixeln werden sie untereinander angezeigt.

### Linke Karte: Eingabe

In der linken Karte ist ein mehrzeiliges Textfeld vorgesehen. Es ist anhand des CSS und der Element-ID `output` teilweise erkennbar, dass es sich um einen Eingabebereich für HTML-Code handelt.

Bestätigte Eigenschaften:

- Mehrzeiliges Eingabefeld
- Mindesthöhe von 250 Pixeln
- Vertikale Größenänderung durch den Besucher möglich
- Monospace-Schrift
- Helles oder transparentes Hintergrundformat entsprechend dem Theme
- Beschriftung: Im Auszug nicht eindeutig erkennbar
- Ausgabe des eingegebenen Textes: Im Auszug nicht eindeutig erkennbar

### Rechte Karte: Ausgabe und Vorschau

Für die Ausgabe ist ein eigener Bereich mit der Element-ID `output` vorgesehen. Die CSS-Regeln bestätigen:

- Mindestens 250 Pixel Höhe
- Eigener Abstand von 20 Pixeln zu den übrigen Inhalten
- Ausgabe innerhalb der rechten Karte

Außerdem ist ein eingebetteter Vorschau-Container mit der Klasse `preview` vorhanden:

- Breite: 100 %
- Höhe: 500 Pixel
- Eigener Rahmen
- Weißer Hintergrund
- Abgerundete Ecken

Ob der HTML-Code direkt in der Vorschau gerendert, in einen `iframe` geschrieben oder auf andere Weise dargestellt wird, ist im gekürzten Quellcode nicht eindeutig erkennbar.

## 3.4 Aktionsbereich

Unterhalb des Textfeldes ist ein Aktionsbereich mit mehreren Schaltflächen vorgesehen.

Bestätigt sind:

- Mindestens zwei orangefarbene Schaltflächen
- Anordnung nebeneinander
- Automatischer Umbruch auf neue Zeilen, wenn der Platz nicht ausreicht
- Sichtbare Beschriftungen sind im Auszug nicht enthalten

Mögliche Funktionen wie „Generieren“, „Kopieren“, „Zurücksetzen“ oder „Download“ lassen sich aus dem vorliegenden Ausschnitt **nicht eindeutig bestätigen** und werden daher nicht als tatsächliche Funktionen beschrieben.

## 3.5 Fußbereich

Am Ende der Seite ist ein zentrierter Fußbereich vorgesehen. Er besitzt:

- Grauen beziehungsweise sekundären Text
- Größeren Abstand zum vorherigen Inhalt
- Innenabstände von 30 Pixeln

Der konkrete Fußzeilentext ist im Auszug nicht enthalten.

---

## 4. HTML-Code eingeben und bearbeiten

### 4.1 Grundbedienung

1. HTMLBuilder im Browser öffnen.
2. Das mehrzeilige Textfeld in der linken Karte auswählen.
3. Den gewünschten HTML-Code eingeben.
4. Den Code bei Bedarf über die untere rechte Ecke des Textfelds vergrößern oder verkleinern.
5. Die gewünschte Aktion in der darunterliegenden Schaltflächenleiste auswählen.

Die genaue Bezeichnung der Eingabe und der Schaltflächen ist im vorliegenden Quellcode-Auszug nicht sichtbar. Für die Orientierung innerhalb der Oberfläche kann daher nur auf den mehrzeiligen Eingabebereich und die Schaltflächen unmittelbar darunter verwiesen werden.

### 4.2 Mögliche Ausgabe

Der Quellcode enthält zwei getrennte Darstellungsarten:

1. **Codeausgabe** im Bereich mit der Element-ID `output`
2. **Gerenderte Vorschau** im Container mit der Klasse `preview`

Die konkrete Bedienung, also welches Ereignis die Ausgabe erzeugt und ob Code und Vorschau gleichzeitig aktualisiert werden, ist im gekürzten JavaScript nicht eindeutig erkennbar.

---

## 5. Darstellung auf verschiedenen Bildschirmen

## 5.1 Desktop

- Die beiden Karten stehen nebeneinander.
- Der Kopfbereich verwendet die gesamte verfügbare Breite bis zu einer maximalen Breite von 1.400 Pixeln.
- Die Vorschau ist 500 Pixel hoch.

## 5.2 Tablet und Mobilgeräte

Bei einer Bildschirmbreite von höchstens 1.000 Pixeln:

- Die Karten werden einspaltig dargestellt.
- Die Hero-Überschrift wird kleiner.
- Aktionsschaltflächen wechseln bei Platzmangel automatisch in mehrere Zeilen.

Der Kundenservice-Chat passt seine Größe zusätzlich an die Bildschirmbreite an:

- Bis zu 390 Pixel Breite auf größeren Bildschirmen
- Fast die vollständige Displaybreite auf kleinen Bildschirmen
- Anpassung der Höhe an die verfügbare Bildschirmhöhe

---

## 6. Kundenservice-Chat

## 6.1 Zweck

Der feste Button unten rechts öffnet den „lamacHub Kundenservice“. Der Chat ist als „KI-gestützter Support“ gekennzeichnet.

## 6.2 Chat öffnen

1. Die Seite nach unten scrollen, falls der Button nicht sichtbar ist.
2. Den grünen runden Button unten rechts mit dem Chat-Symbol anklicken.
3. Das Fenster „lamacHub Kundenservice“ öffnet sich oberhalb des Buttons.

## 6.3 Nachricht senden

1. Das Eingabefeld mit dem Platzhalter „Nachricht schreiben …“ auswählen.
2. Die Supportanfrage eingeben.
3. Die grüne runde Senden-Schaltfläche anklicken oder die Eingabetaste verwenden, sofern das Eingabefeld den Formularversand auslöst.
4. Die eigene Nachricht erscheint rechts im Chat.
5. Während die Antwort vorbereitet wird, erscheint eine animierte Statusanzeige.
6. Die Antwort des Kundenservice wird im Chat dargestellt.

Das Eingabefeld:

- Ist erforderlich
- Deaktiviert das automatische Ausfüllen des Browsers
- Akzeptiert maximal 1.800 Zeichen
- Verhindert das Absenden leerer Nachrichten

## 6.4 Chat schließen

- Die Schaltfläche „×“ oben rechts im Chatfenster schließen.
- Alternativ den grünen runden Button unten rechts erneut anklicken, sofern dieser das Fenster auch schließt.

Der Quellcode enthält eindeutig eine Schließen-Schaltfläche. Das genaue Umschaltverhalten des Öffnen-Buttons ist im vollständigen JavaScript nicht vollständig überprüfbar; die Schließen-Schaltfläche ist der eindeutig dokumentierte Weg.

## 6.5 Unterstützte Antwortformatierungen

Der Chat kann Antworten in verschiedenen Formaten darstellen:

- Absätze
- Überschriften der Ebenen 1 bis 4
- Aufzählungen und nummerierte Listen
- Zitate
- Fett-, Kursiv- und Durchgestrichen-Formatierung
- Inline-Code
- Codeblöcke
- Tabellen
- Trennlinien
- HTTP- und HTTPS-Links

Antwortinhalte werden vor der Darstellung in HTML maskiert. Links werden nur mit HTTP- oder HTTPS-Protokoll zugelassen und öffnen sich in einem neuen Tab.

---

## 7. Datenschutz- und Sicherheitshinweise

## 7.1 Übermittlung von Chat-Nachrichten

Der Chat sendet eingegebene Nachrichten an einen externen Worker-Dienst. Eine mögliche Dienstadresse ist im Quellcode enthalten; sie wird aus Sicherheitsgründen hier nicht wiedergegeben.

Daher gilt:

- Chat-Nachrichten verlassen den Browser und werden an einen externen Dienst übertragen.
- Es ist im Quellcode nicht eindeutig erkennbar, welche Daten der Dienst protokolliert oder wie lange er diese speichert.
- Es ist im Quellcode nicht eindeutig erkennbar, ob Nachrichten zur Verbesserung eines Modells verwendet werden.
- Vor der Eingabe sollten keine Passwörter, API-Schlüssel, Tokens, personenbezogenen Daten oder vertraulichen Informationen verwendet werden.

## 7.2 Kein sichtbarer Speicherschutz

Im sichtbaren Chat-Code wird ein Verlauf für die laufende Unterhaltung im Arbeitsspeicher gehalten. Eine dauerhafte Speicherung in `localStorage`, Cookies oder einer Datenbank ist im vorliegenden Ausschnitt nicht erkennbar.

Das bedeutet nicht automatisch, dass der externe Dienst keine Daten speichert. Eine solche Speicherung ist nur für den Client-Code nicht bestätigt.

## 7.3 HTML-Eingabe und Vorschau

Die Eingabe eines eigenen HTML-Codes kann grundsätzlich riskante Inhalte enthalten, beispielsweise:

- Externe Skripte
- Verlinkungen auf fremde Ressourcen
- Formulare
- Eingebefehle
- Nachverfolgung durch externe Ressourcen

Ob der Builder die Eingabe vor der Ausgabe filtert, sanitisiert oder isoliert ausführt, ist im gekürzten Quellcode **nicht eindeutig erkennbar**. Es sollten daher nur HTML-Codes aus vertrauenswürdigen Quellen eingegeben und nicht ungeprüft auf fremden Systemen ausgeführt werden.

## 7.4 Externe Ressourcen

Die Seite lädt die Schrift „Inter“ über Google Fonts. Dadurch wird beim Laden der Seite eine Verbindung zu Google Fonts hergestellt.

Der Kundenservice-Chat verwendet ebenfalls einen externen Dienst.

## 7.5 Möglicher Geheimniswert

Im Quellcode wurde kein direkt erkennbarer API-Schlüssel oder Token dokumentiert. Sollten im vollständigen Repository solche Werte vorhanden sein, dürfen sie nicht in Supportdokumentation, Logs oder Supportanfragen offengelegt werden.

---

## 8. Typische Probleme und Fehlerbehebung

## 8.1 Der Chat öffnet sich nicht

### Mögliche Prüfung

1. Prüfen, ob die Seite vollständig geladen
