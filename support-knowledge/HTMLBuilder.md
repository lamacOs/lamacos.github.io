<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: HTMLBuilder -->
<!-- source-files: ["HTMLBuilder/index.html"] -->

# HTMLBuilder – Support-Dokumentation

**Vermuteter Zweck:** HTMLBuilder ist ein browserbasierter HTML-Editor mit Eingabefeld, Ausgabebereich und Live-Vorschau. Ergänzt ist ein KI-gestützter Kundenservice-Chat von lamacHub.

**Quellcode-Pfad:** `HTMLBuilder`

**Datum der Erstellung:** 18.02.2025

> **Hinweis zur Quellcode-Analyse:** Der bereitgestellte Auszug ist unvollständig. Insbesondere fehlt der größere Teil des HTML-Body und ein Teil des JavaScripts. Aussagen zu Bereichen, Schaltflächen und Abläufen sind daher entsprechend gekennzeichnet. Zudem enthält die Datei anstelle regulären HTML einen RTF-Textblock. Dadurch kann die Seite in der vorliegenden Form fehlerhaft oder unvollständig dargestellt werden.

---

## 1. Überblick

HTMLBuilder ist als moderne, responsive Weboberfläche gestaltet. Der Quellcode enthält die Gestaltung für:

- eine obere Navigationsleiste mit Branding,
- einen einleitenden Hero-Bereich,
- ein zweispaltiges Arbeitsbereich-Layout,
- ein mehrzeiliges Eingabefeld,
- einen Ausgabebereich,
- eine HTML-Vorschau in einem eingebetteten Frame,
- einen dunklen Farbmodus,
- einen lamacHub-Kundenservice-Chat.

### Bestätigte und wahrscheinliche Bestandteile

| Bereich | Status |
|---|---|
| Navigationsleiste mit Branding | Im Quellcode vorgesehen |
| Hero-Bereich mit Überschrift und Beschreibung | Im Quellcode vorgesehen |
| Eingabebereich für HTML | Im Quellcode vorgesehen |
| Ausgabebereich | Im Quellcode vorgesehen |
| Live-Vorschau im iframe | Im Quellcode vorgesehen |
| Umschaltung zwischen hellem und dunklem Design | Im Quellcode vorgesehen |
| KI-gestützter Kundenservice | Im Quellcode vorgesehen |
| Konkrete sichtbare Beschriftungen der HTMLBuilder-Schaltflächen | Im vorliegenden Auszug nicht eindeutig erkennbar |
| Speichern, Laden, Importieren oder Exportieren | Im Quellcode nicht eindeutig erkennbar |

---

## 2. Voraussetzungen

### Für die Verwendung

- Ein aktueller Browser mit JavaScript-Unterstützung.
- Eine Internetverbindung, wenn die extern geladene Schrift „Inter“ verwendet werden soll. Die Hauptfunktionen sind nicht grundsätzlich an diese Schrift gebunden.
- Für den Kundenservice-Chat ist eine erreichbare Verbindung zu dem externen Support-Dienst erforderlich.

### Für die korrekte Anzeige der Website

Die Datei `HTMLBuilder/index.html` sollte gültiges HTML enthalten. Im bereitgestellten Auszug ist jedoch ein RTF-Block direkt in das Dokument eingefügt worden. Dieser Block gehört nicht zu einer regulären HTML-Struktur.

Falls die Seite ungewöhnlich dargestellt wird, sollten Sie zunächst prüfen, ob der RTF-Block in der veröffentlichten Datei noch vorhanden ist.

---

## 3. Sichtbare Bereiche der Website

## 3.1 Navigationsleiste

Im oberen Seitenbereich ist eine Navigationsleiste vorgesehen.

### Inhalt

- Ein Logo oder Bild mit einer maximalen Größe von 44 × 44 Pixeln.
- Eine Textmarke mit fettem Schriftbild.
- Rechtsseitig ist mindestens eine Schaltfläche vorgesehen.

Die CSS-Klasse `theme-btn` weist auf eine Schaltfläche zum Wechsel des Farbschemas hin. Der zugehörige sichtbare Text oder eine eindeutige Beschriftung ist im vorliegenden Auszug jedoch nicht sichtbar.

### Bedienung

1. Öffnen Sie die Website.
2. Suchen Sie oben rechts nach der Designschaltfläche.
3. Klicken Sie darauf, um zwischen dem hellen und dem dunklen Farbschema zu wechseln.

**Bestätigt:** Der Quellcode enthält unterschiedliche Farbvariablen für `[data-theme="dark"]` und setzt voraus, dass das Attribut `data-theme` am Dokument gesetzt wird.

**Im Quellcode nicht eindeutig erkennbar:** Die konkrete Beschriftung, das Symbol und die genaue Position der Designs-Schaltfläche.

---

## 3.2 Hero-Bereich

Unterhalb der Navigationsleiste ist ein zentrierter Einleitungsbereich vorgesehen.

Er enthält:

- eine große orangefarbene Hauptüberschrift,
- einen erklärenden Text in einer zurückhaltenden Farbe,
- ausreichend Abstand zum nachfolgenden Arbeitsbereich.

Die tatsächlichen Texte sind im vorliegenden Auszug nicht enthalten.

---

## 3.3 Arbeitsbereich

Der zentrale Arbeitsbereich ist als Raster mit zwei Spalten angelegt.

### Desktop-Ansicht

- Links: vermutlich der HTML-Eingabebereich.
- Rechts: vermutlich Ausgabe und Vorschau.

### Mobile und schmale Fenster

Ab einer Bildschirmbreite von maximal 1000 Pixeln werden die Spalten untereinander angeordnet. Dadurch können Nutzer den Eingabebereich und die Ausgabe auch auf kleinen Displays nacheinander verwenden.

---

## 3.4 Eingabebereich

Für die HTML-Eingabe ist ein großes Textfeld vorgesehen.

### Eigenschaften

- Es nimmt die verfügbare Breite ein.
- Die Mindesthöhe beträgt 250 Pixel.
- Die Höhe kann durch Ziehen des unteren Randes verändert werden.
- Der Text wird in einer Monospace-Schrift dargestellt.
- Beim dunklen Farbschema passen Hintergrund und Textfarbe automatisch an.
- Das Feld besitzt abgerundete Ecken und eine sichtbare Rahmenlinie.

### Eingabe

Geben Sie HTML-Markup in das Textfeld ein. Beispiel:

```html
<h2>Willkommen</h2>
<p>Dies ist eine Beispielseite.</p>
```

### Ausgabe

Es ist nicht eindeutig erkennbar, ob bereits während der Eingabe automatisch eine Vorschau erzeugt wird oder ob dies erst durch eine Schaltfläche ausgelöst wird. Im CSS ist jedoch ein Vorschaufenster mit der Klasse `preview` vorgesehen.

---

## 3.5 Ausgabebereich

Ein separater Bereich mit der ID `output` ist vorgesehen.

- Der Ausgabebereich besitzt eine Mindesthöhe von 250 Pixeln.
- Er befindet sich unterhalb des Eingabebereichs.
- Im Quellcode ist keine eindeutige sichtbare Beschriftung enthalten.

**Im Quellcode nicht eindeutig erkennbar:** Ob der Bereich:

- den erzeugten HTML-Code,
- eine formatierte Ausgabe,
- Fehlermeldungen
- oder lediglich den Inhalt der Vorschau

anzeigt.

---

## 3.6 HTML-Vorschau

Für die Vorschau ist ein eingebetteter Frame mit der Klasse `preview` vorgesehen.

### Eigenschaften

- Breite: 100 Prozent.
- Höhe: 500 Pixel.
- Kein sichtbarer Rahmen.
- Abgerundete Ecken.
- Weißer Hintergrund, unabhängig vom dunklen Farbschema der Hauptseite.

### Zweck

Die Vorschau soll offenbar darstellen, wie der eingegebene HTML-Code in einem Browser dargestellt wird.

**Im Quellcode nicht eindeutig erkennbar:**

- Welche Schaltfläche die Vorschau aktualisiert.
- Ob die Vorschau automatisch aktualisiert wird.
- Ob fehlerhafter HTML-Code eine Fehlermeldung erzeugt.
- Ob Skripte innerhalb der eingegebenen Vorschau ausgeführt werden.

---

## 3.7 Aktionen

Für Aktionen ist ein flexibler Bereich mit der Klasse `actions` vorgesehen.

Mehrere orangefarbene Schaltflächen können dort nebeneinander oder – auf schmalen Bildschirmen – untereinander dargestellt werden.

Im vorliegenden Auszug fehlen die zugehörigen HTML-Schaltflächen und ihre Texte. Daher ist nicht eindeutig feststellbar, welche Aktionen tatsächlich angeboten werden.

Mögliche, aber **nicht bestätigte** Zwecke wären „Generieren“, „Vorschau aktualisieren“, „Kopieren“ oder „Leeren“. Diese Aktionen dürfen nicht als vorhanden vorausgesetzt werden.

---

## 3.8 Footer

Am Ende der Seite ist ein zentrierter Footer vorgesehen.

Er verwendet die zurückhaltende Textfarbe und erhält durch Rand und Innenabstand Abstand zum Arbeitsbereich. Der konkrete Inhalt ist im Auszug nicht sichtbar.

---

# 4. lamacHub Kundenservice

Zusätzlich zum HTMLBuilder ist ein KI-gestützter Support-Chat integriert.

## 4.1 Chat öffnen

In der rechten unteren Ecke befindet sich ein runder, grüner Knopf mit einem Unicode-Symbol.

1. Klicken Sie auf den runden Knopf rechts unten.
2. Der Support-Dialog „lamacHub Kundenservice“ öffnet sich.
3. Die Begrüßung „Hallo! Wie kann ich dir weiterhelfen?“ erscheint im Nachrichtenbereich.

Die Position und Größe des Knopfes werden für kleinere Bildschirme angepasst.

---

## 4.2 Nachricht senden

1. Tippen Sie Ihre Frage in das Eingabefeld mit dem Platzhalter „Nachricht schreiben“.
2. Die maximale Länge beträgt 1800 Zeichen.
3. Klicken Sie auf das Senden-Symbol rechts neben dem Eingabefeld.
4. Ihre Nachricht erscheint grün hinterlegt in der Chat-Historie.
5. Während der Verarbeitung wird eine animierte Statusanzeige „Kundenservice antwortet“ eingeblendet.
6. Die Antwort wird anschließend als Support-Nachricht dargestellt.

Leere Nachrichten werden nicht versendet, da das Eingabefeld als Pflichtfeld gekennzeichnet ist.

---

## 4.3 Chat schließen

Klicken Sie oben rechts im Chat-Fenster auf das Schließen-Symbol „×“.

Der Chat wird ausgeblendet. Die bisherige Chat-Historie kann über die im Quellcode sichtbare Variable `history` erhalten bleiben; das genaue Wiederöffnen und die Lebensdauer der Historie sind im gekürzten Auszug jedoch nicht vollständig nachvollziehbar.

---

## 4.4 Unterstützte Antwortformatierungen

Der Chat-Renderer kann verschiedene Markdown-ähnliche Formatierungen verarbeiten:

- Überschriften,
- Absätze,
- Aufzählungen und nummerierte Listen,
- fett, kursiv, kursiv-fett und durchgestrichen,
- Inline-Code,
- Codeblöcke,
- Zitate,
- Tabellen,
- horizontale Linien,
- HTTP- und HTTPS-Links.

Antwortinhalte werden vor der Darstellung in kontrollierte HTML-Elemente umgewandelt. URLs in der KI-Antwort werden geprüft; zulässig sind nur `http://` und `https://`.

---

# 5. Schritt-für-Schritt: HTML erstellen und prüfen

Die folgende Anleitung verwendet nur die im Quellcode erkennbaren Bereiche. Wo eine auslösende Schaltfläche nicht eindeutig benannt werden kann, wird dies ausdrücklich vermerkt.

1. **HTMLBuilder öffnen.**  
   Laden Sie `HTMLBuilder/index.html` in einem aktuellen Browser.

2. **Ggf. das Farbschema wechseln.**  
   Verwenden Sie die oben rechts vorgesehene Designs-Schaltfläche. Der genaue sichtbare Name ist im Auszug nicht erkennbar.

3. **HTML-Code eingeben.**  
   Klicken Sie in das große Textfeld auf der linken Seite und geben Sie Ihr HTML ein.

4. **Eingabe prüfen.**  
   Achten Sie auf passende öffnende und schließende Tags, beispielsweise:

   ```html
   <section>
     <h1>Beispiel</h1>
     <p>Text</p>
   </section>
   ```

5. **Vorschau aktualisieren.**  
   Im Quellcode ist eine Vorschau vorgesehen. Ob und wie sie aktualisiert wird, ist im Auszug nicht eindeutig erkennbar. Verwenden Sie daher die in der veröffentlichten Oberfläche sichtbare Aktionsschaltfläche, falls eine solche vorhanden ist.

6. **Ergebnis prüfen.**  
   Kontrollieren Sie den Ausgabebereich und den Frame mit der HTML-Vorschau. Fehlerhafte Tags können dazu führen, dass nur ein Teil des Codes dargestellt wird.

7. **Bei einem Problem den Support nutzen.**  
   Öffnen Sie den grünen Chat-Knopf rechts unten und senden Sie eine genaue Beschreibung des Problems.

---

# 6. Typische Probleme und Fehlerbehebung

## 6.1 Die Seite wird vollständig oder teilweise falsch dargestellt

### Ursache

Im Quellcode ist ein RTF-Block in die HTML-Datei eingefügt. Ein solcher Block gehört nicht in eine HTML-Datei. Browser können ihn als Text darstellen oder beim Parsen der restlichen Datei Probleme verursachen.

### Abhilfe

1. Öffnen Sie `HTMLBuilder/index.html` in einem Text- oder Code-Editor.
2. Suchen Sie nach dem Beginn des RTF-Blocks, erkennbar am Text:

   ```text
   {\rtf1...
   ```

3. Entfernen Sie den gesamten RTF-Block einschließlich seiner Rückgabemarkierungen.
4. Stellen Sie sicher, dass danach gültiges HTML folgt.
5. Speichern Sie die Datei und laden Sie die Seite neu.

---

## 6.2 Die Vorschau bleibt leer

### Mögliche Ursachen

- Der Eingabebereich enthält noch keinen HTML-Code.
- Das HTML ist unvollständig.
- Die Vorschau wurde nach einer Änderung nicht neu erzeugt.
- Ein nicht sichtbarer JavaScript- oder Ladefehler verhindert die Aktualisierung.

### Abhilfe

1. Geben Sie zunächst einen
