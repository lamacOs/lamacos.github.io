<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-WEBcam -->
<!-- source-files: ["Live-WEBcam/index.html"] -->

# Live-WEBcam — Support-Dokumentation

**Website:** Live-WEBcam
**Vermuteter Zweck:** Webbasierte Oberfläche einer Live-Kamera (lamacOs „Live Kamera“), über die ein Live-Videostream angezeigt und eine Zugangs- bzw. Verbindungsinformation eingegeben werden kann.
**Quellcode-Pfad:** `Live-WEBcam/index.html`
**Datum der Erstellung:** 2026-06-11

> **Hinweis zur Quellenlage:** Der bereitgestellte Quellcode-Auszug enthält den vollständigen CSS-Block, den HTML-/JS-Block des lamacHub-Kundenservice-Chats sowie ansatzweise den JavaScript-Kern der Seite. Der eigentliche `<body>`-Markup-Bereich mit Überschrift, Buttons, Videoelement, Eingabefeld und Statusanzeige ist **im Quellcode-Auszug nicht enthalten**. Alle Aussagen zu diesen Bereichen sind daher als „bestätigt durch Stylesheet“ oder als „Im Quellcode nicht eindeutig erkennbar“ gekennzeichnet.

---

## 1. Überblick

Die Seite ist eine einzelne, statische HTML-Seite ohne Build-Schritt und ohne erkennbare serverseitige Logik. Sie besteht aus drei sichtbaren Bereichen:

| Bereich | Beschreibung | Status |
|---|---|---|
| Kopf-/Navigationsleiste | Logo, Seitentitel, Umschalter für hell/dunkel | Bestätigt (CSS + Klasse `.navbar`, `.theme-toggle`) |
| Hauptbereich | Videokarte mit `<video>`, Code-Anzeige, Eingabefeld, Statuszeile, Schaltflächengruppe | Layout bestätigt (CSS), Beschriftungen/Inhalte nicht eindeutig erkennbar |
| Fußbereich | Zentrierter, grauer Hinweistext | Bestätigt (CSS `footer`) |

Zusätzlich ist ein **lamacHub Kundenservice**-Chat als fest positioniertes Overlay右下 eingebunden (Button unten rechts).

---

## 2. Voraussetzungen

1. Ein moderner Browser mit Unterstützung für CSS Custom Properties, Flexbox, `backdrop-filter`, `dvh`-Einheiten und JavaScript.
2. Eine Internetverbindung, da die Schriftart „Inter“ über `fonts.googleapis.com` geladen wird. Die Seite funktioniert auch ohne diese Schrift, erscheint dann aber in einer Fallback-Schrift.
3. Für den Videostream: eine erreichbare Stream- oder Kameradatenquelle. **Welche Quelle verwendet wird, ist im Quellcode-Auszug nicht eindeutig erkennbar.**
4. Für den Kundenservice-Chat: eine Internetverbindung zu einem externen Worker-Endpunkt (Adresse im Quellcode enthalten; aus Sicherheitsgründen hier nicht wiedergegeben).

---

## 3. Bedienung Schritt für Schritt

### 3.1 Seite öffnen
1. `Live-WEBcam/index.html` in einem Browser öffnen.
2. Die Seite lädt im mittleren Bereich zunächst eine Auswahlansicht (`.section`), die per JavaScript ein- und ausgeblendet wird.

### 3.2 Verbindung herstellen
1. In der angezeigten Button-Gruppe die zentrale, orange hervorgehobene Schaltfläche (`.btn`) anklicken. **Der sichtbare Beschriftungstext ist im Quellcode-Auszug nicht enthalten.**
2. Ein optionales Eingabefeld (`.code-display` / `input`) ist für eine Kennung vorgesehen: das Feld ist zentriert, nutzt Großbuchstaben (`text-transform: uppercase`) und ist auf Zeichenbreite formatiert. **Ob es z. B. ein Gerätecode, Passwort oder Stream-Schlüssel ist, ist nicht eindeutig erkennbar.**
3. Nach dem Absenden wechselt die Statuszeile (`.status`) in eine der drei Zustandsvarianten:
   - `.status.connecting` — bernsteinfarbene Schrift („Verbindung wird hergestellt“)
   - `.status.connected` — grüne Schrift („Verbunden“)
   - `.status.error` — rote Schrift und roter linker Rand („Fehler“)
4. Im Videobereich läuft der Stream in einer Karte (`.video-card`) mit schwarzem Hintergrund und einer Mindesthöhe von 200 px.

### 3.3 Steuerung
- Unterhalb der Videokarte ist eine vertikale Schaltflächenliste (`.control-buttons`) vorgesehen. **Die Anzahl und Beschriftung der Schaltflächen sind im Quellcode-Auszug nicht eindeutig erkennbar.**

### 3.4 Darstellung umschalten
- Oben rechts in der Navigationsleiste befindet sich der Schalter `.theme-toggle`. Er aktiviert über das Attribut `data-theme="dark"` den dunklen Farbsatz:
  - Hintergrund `#0f1115`, Text weiß, Karten `#171a21`, Rahmen `#2b2f38`
  - Überschriften und Akzentfarbe: Orange `#ff7a00`
- Ob die Einstellung dauerhaft gespeichert wird (z. B. `localStorage`), ist **im Quellcode-Auszug nicht eindeutig erkennbar**.

### 3.5 Kundenservice-Chat
1. Unten rechts befindet sich der runde, grüne Button „💬“ (`#lamac-ai-open`, Beschriftung „Kundensupport öffnen“).
2. Ein Klick öffnet das Fenster „lamacHub Kundenservice“ („KI-gestützter Support“) mit einer Begrüßung: „Hallo! Wie kann ich dir weiterhelfen?“
3. Nachricht im Feld „Nachricht schreiben …“ eingeben (max. 1800 Zeichen) und über den Pfeil-Button senden.
4. Während der Antwort erscheint eine animierte Tipp-Anzeige (drei Punkte).
5. Das Fenster wird über das „×“ (`#lamac-ai-close`) geschlossen.

---

## 4. Sichtbare Bereiche im Detail

### 4.1 Navigationsleiste
- Fixiert oben (sticky), mit milchglasartigem Hintergrund und weichem Schatten.
- Links: Logobild (`.navbar-logo`, 36 × 36 px, abgerundet) und fett gesetzter Titel.
- Rechts: Theme-Schalter.

### 4.2 Code-Anzeige
- Orange abgesetztes Feld mit orangefarbenem Doppelrahmen.
- Enthält eine Zeile mit Erklärungstext und darunter eine große, in Monospace gesetzte Zeichenfolge (`.code-display h2`, 2,5 rem, weite Laufweite).
- **Wofür diese Zeichenfolge steht, ist im Quellcode-Auszug nicht eindeutig erkennbar.**

### 4.3 Videokarte
- Karte mit weißem bzw. dunkelgrauem Hintergrund, 16 px Radius und Schlagschatten.
- Eingebettetes `<video>`-Element über die volle Kartenhöhe; Hintergrund schwarz.

### 4.4 Statusanzeige
- Eigene Box mit orangefarbenem linken Rand (3 px), linksbündigem Text in gedämpfter Farbe.
- Farbwechsel je nach Zustand (siehe 3.2).

### 4.5 Fußzeile
- Kartenfarbener Hintergrund, obere Rahmenlinie, zentrierter kleiner Text in gedämpfter Farbe.
- **Der genaue Wortlaut ist im Quellcode-Auszug nicht enthalten.**

---

## 5. Eingaben und Ausgaben

| Eingabe | Wirkung | Bestätigt? |
|---|---|---|
| Button „Verbinden“ (Beschriftung unbekannt) | Startet Verbindungsaufbau, blendet Sektion um | Layout bestätigt, Beschriftung offen |
| Texteingabefeld (Großbuchstaben) | Kennung/Code für die Verbindung | Eingabeformat bestätigt, Zweck offen |
| Theme-Schalter | Hell ↔ Dunkel | Bestätigt |
| Chat-Eingabe | Sendet Support-Anfrage | Bestätigt |

**Ausgaben:** Videostream im `<video>`-Element, Statustext (connecting/connected/error), angezeigter Code.

---

## 6. Typische Probleme und Fehlerbehebung

### 6.1 Das Video bleibt schwarz
1. Statuszeile prüfen: Steht sie auf „error“, ist die Verbindung fehlgeschlagen.
2. Prüfen, ob die Kamera bzw. der Stream-Dienst erreichbar ist.
3. Browser neu laden (Seite prüft Verbindung offenbar erst nach einem Klick).
4. Andere Anwendung testen, die dieselbe Kamera nutzt — sie belegt die Kamera möglicherweise bereits.

> Wo der Stream tatsächlich herkommt und welche Fehlermeldungen erzeugt werden, ist **im Quellcode-Auszug nicht eindeutig erkennbar**.

### 6.2 Verbindung bleibt auf „connecting“ stehen
- Verbindung prüfen (Netzwerk, VPN, Firewall).
- Browser-Cache leeren und Seite neu laden.
- Prüfen, ob eine im Eingabefeld erwartete Kennung korrekt eingegeben wurde (Großbuchstaben, keine Leerzeichen).

### 6.3 Der Videostream ruckelt oder friert ein
- WLAN-Signal verbessern, andere Netzwerke ausprobieren.
- Browser neu laden; Kamera ggf. neu starten.
- Hintergrundlast im Browser reduzieren (viele Tabs).

### 6.4 Der Chat öffnet sich nicht
- Prüfen, ob JavaScript im Browser aktiviert ist.
- Konsole des Browsers öffnen: Tritt dort ein Netzwerkfehler auf, blockiert eine Firewall oder eine Erweiterung den externen Dienst.

### 6.5 Layout wirkt gebrochen (z. B. Code-Anzeige zu groß)
- Fenster verbreitern — unter 768 px greifen mobile Regeln (kleinere Schrift, engere Abstände).
- Zoom auf 100 % stellen.

### 6.6 Seite erscheint ohne Sterne/Symbol-Schrift
- „Inter“ wird extern geladen; ohne Internet wird die Fallback-Schrift verwendet. Funktional bleibt die Seite erhalten.

---

## 7. Datenschutz, Berechtigungen und Sicherheit

- **Kamerazugriff:** Ob die Seite eine Browser-Berechtigung für Kamera/Mikrofon anfragt, ist **im Quellcode-Auszug nicht eindeutig erkennbar**. Wird ein Stream über WebRTC geladen, kann der Browser einen Berechtigungsdialog für Kamera und Mikrofon anzeigen. Die Entscheidung liegt beim Browser.
- **Datenerhebung:** Der eingegebote Code bzw. die Kennung wird im Quellcode-Auszug nicht verarbeitet, gespeichert oder übertragen — **das Handling ist nicht eindeutig erkennbar**.
- **Externe Verbindungen:** Die Seite lädt Schriftarten von Google Fonts und stellt Chat-Anfragen an einen externen Worker-Endpunkt. Dabei werden üblicherweise IP-Adresse und Zeitpunkt an diese Dienste übertragen.
- **Chat-Verlauf:** Der Chat-Verlauf wird im Skript in einer lokalen Variable (`history`) gehalten, also **nicht dauerhaft gespeichert** (keine Cookies, kein `localStorage` erkennbar). Beim Neuladen der Seite beginnt der Chat erneut.
- **Eingabebegrenzung:** Chat-Eingaben sind auf 1800 Zeichen begrenzt; das Formular ist als `required` markiert und schaltet den Senden-Button während laufender Verarbeitung (`busy`) deaktiviert.
- **Sicherheitshinweis:** Im Quellcode ist eine externe Worker-Adresse hinterlegt. Es handelt sich um eine öffentliche Endpunkt-Adresse, nicht um ein Geheimnis; **ein möglicher Geheimniswert (z. B. ein eingebetteter API-Schlüssel) wurde im Auszug nicht wiedergegeben**, da er aus Sicherheitsgründen ausgelassen wird.

---

## 8. FAQ

**1. Muss ich etwas installieren?**
Nein. Die Seite ist eine einzelne HTML-Datei und benötigt nur einen aktuellen Browser.

**2. Wird die Kamera automatisch gestartet?**
Nein. Im Quellcode sind explizite Schaltflächen (`.btn`) vorgesehen; die Verbindung wird erst nach einem Klick aufgerufen.

**3. Wozu dient das Eingabefeld mit den Großbuchstaben?**
Die Eingabe ist optisch für einen Code/Kennung formatiert. Ihr konkreter Zweck ist **im Quellcode-Auszug nicht eindeutig erkennbar**.

**4. Was bedeutet die angezeigte Zeichenfolge in der orangefarbenen Box?**
Sie wird als großer Monospace-Text dargestellt. Ob es sich um einen QR-/Token-Inhalt, eine Seriennummer oder einen Stream-Schlüssel handelt, ist **nicht eindeutig erkennbar**.

**5. Funktioniert die Seite auf dem Handy?**
Ja. Unter 768 px Breite werden Abstände und Schriftgrößen reduziert, der Chatfenster passt sich an die Bildschirmhöhe an.

**6. Kann ich das Video speichern?**
Im Auszug ist keine Speicher- oder Aufnahmefunktion erkennbar. **Ob Downloads oder Aufnahmen möglich sind, ist nicht eindeutig erkennbar.**

**7. Bleibt meine Einstellung hell/dunkel erhalten?**
Im Auszug ist keine dauerhafte Speicherung erkennbar. Vermutlich gilt die Einstellung nur für die aktuelle Sitzung.

**8. Werden meine Chat-Nachrichten gespeichert?**
Im Skript werden Nachrichten nur im Arbeitsspeicher gehalten und beim Neuladen verworfen. Ob der externe Dienst zusätzlich protokolliert, ist **nicht eindeutig erkennbar**.

**9. Kann ich den Kundenservice nutzen, um die Kamera zu konfigurieren?**
Der Chat ist als allgemeiner KI-gestützter Support angelegt. Ob er konkrete Gerätebefehle ausführt, ist **im Quellcode-Auszug nicht eindeutig erkennbar**.

---

## 9. Geprüfte vs. vermutete Funktionen

**Bestätigt (im Quellcode erkennbar):**
- Light-/Dark-Theme über `data-theme`-Attribut und Schalter
- Sticky-Navigationsleiste, Footer, responsives Layout (Breakpoint 768 px, Chat 480 px)
- Videokarte mit `<video>`-Element
- Statuszeile mit drei Zuständen (connecting/connected/error)
- Orangefarbene Code-Anzeige mit Monospace-Text
- lamacHub-Chat: Öffnen/Schließen, Tipp-Animation, Markdown-Darstellung, 1800-Zeichen-Limit, Deaktivierung des Senden-Buttons bei laufender Anfrage

**Vermutet / nicht eindeutig erkennbar:**
- Exakte Beschriftungen aller Schaltflächen und der Überschriften
- Bedeutung des Eingabefelds und der angezeigten Code-Zeichenfolge
- Technik und Quelle des Videostreams
- Persistenz der Theme-Einstellung
- Kamera-/Mikrofon-Berechtigungsanfrage
- Inhalt der Fußzeile
