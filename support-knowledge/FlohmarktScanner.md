<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: FlohmarktScanner -->
<!-- source-files: ["FlohmarktScanner/index.html"] -->

# Support-Dokumentation: FlohmarktScanner

| | |
|---|---|
| **Website-Name** | FlohmarktScanner |
| **Vermuteter Zweck** | Flohmarkt-Preise per Kamera fotografieren, speichern und später per Farbanalyse wiedererkennen |
| **Quellcode-Pfad** | `FlohmarktScanner/index.html` |
| **Datum der Erstellung** | 6. Juli 2025 |

---

## 1. Überblick

**FlohmarktScanner** ist eine einzelne, rein clientseitige HTML-Seite (Single-Page-Anwendung ohne Backend). Der Nutzer kann per Kamera Fotos von Gegenständen aufnehmen, einen Preis zuordnen und lokal im Browser speichern. Beim sogenannten **Scan-Modus** wird ein neues Foto per Farbanalyse mit bereits gespeicherten Objekten verglichen, um den zugehörigen Preis anzuzeigen.

### Voraussetzungen

- Moderner Browser mit Unterstützung für `navigator.mediaDevices.getUserMedia` (Chrome, Firefox, Edge, Safari ab bestimmten Versionen).
- **Kamerazugriff** – der Browser fragt beim ersten Aufruf der Kamera-Funktion eine Berechtigung an.
- **JavaScript aktiviert** – die gesamte Logik ist in JavaScript implementiert.
- **LocalStorage** muss im Browser erlaubt sein, da Daten ausschließlich dort gespeichert werden.

---

## 2. Benutzeroberfläche – Bereiche im Überblick

### 2.1 Navigationsleiste (Navbar)

| Element | Beschreibung |
|---|---|
| **Logo** | Wird von einem externen GitHub-Repository geladen (`lamacos/lamacos.github.io`). |
| **Titel „FlohmarktScanner"** | Statische Beschriftung neben dem Logo. |
| **🌗 Button (Toggle)** | Schaltet zwischen **Hell- und Dunkelmodus** um. |

### 2.2 Hero-Bereich

- **Überschrift:** „FlohmarktScanner" (orange hervorgehoben).
- **Untertitel:** *„Scanne Gegenstände und speichere Preise smarter 🔍"*

### 2.3 Hauptkartenbereich (Card)

Enthält je nach Modus unterschiedliche Elemente:

| Element | Sichtbarkeit |
|---|---|
| **📦 Neues Objekt hinzufügen** (Button) | Standardmäßig sichtbar |
| **🔍 Objekt scannen** (Button) | Standardmäßig sichtbar |
| **Kamerabereich** (Video + Canvas) | Unsichtbar bis Kamera aktiviert wird |
| **📸 Foto / 🔄 Kamera / ✖ Abbrechen** (Steuerbuttons) | Unsichtbar bis Kamera aktiviert wird |
| **Preiseingabefeld + Speichern-Button** | Unsichtbar bis ein Foto im Hinzufüge-Modus gemacht wurde |

### 2.4 „Zurück"-Button (nur bei Einbindung von lamachub.de)

Wenn die Seite über `https://www.lamachub.de` aufgerufen wird (Referrer-Prüfung), wird oben links ein orangefarbener **„← Zurück"-Button** eingeblendet, der zum Hauptportal `lamachub.de` navigiert. Dieser Button ist in einem Shadow-DOM-Container gekapselt und wird bei direktem Aufruf der Seite **nicht** angezeigt.

---

## 3. Bedienung – Schritt für Schritt

### 3.1 Hell-/Dunkelmodus wechseln

1. Klicke oben rechts auf den **🌗**-Button.
2. Die Farbpalette wechselt sofort zwischen hellem und dunklem Design.

> **Hinweis:** Der Modus wird **nicht** gespeichert – nach einem Seitenreload ist wieder der Hellmodus aktiv.

---

### 3.2 Neues Objekt hinzufügen (Preis speichern)

1. Klicke auf **„📦 Neues Objekt hinzufügen"**.
2. Die Start-Buttons verschwinden, die **Kamera** wird aktiviert.
   - Der Browser fragt ggf. Kameraberechtigung an – bitte erlauben.
3. Richte die Kamera auf den Gegenstand.
4. Klicke auf **„📸 Foto"**.
   - Das Video wird durch ein **Vorschaubild** (Canvas, 200 × 200 Pixel) ersetzt.
5. Unter dem Vorschaubild erscheint ein **Eingabefeld** mit dem Platzhalter *„z.B. 3.50"*.
6. Gib den Preis ein (z. B. `3.50` oder `3,50` – Komma wird automatisch zu Punkt).
7. Klicke auf **„Speichern"**.
   - Das Objekt (Foto + Preis) wird im **LocalStorage** des Browsers gespeichert.
   - Eine Meldung *„Gespeichert!"* erscheint.
   - Die Ansicht kehrt zur Startseite zurück.

---

### 3.3 Objekt scannen (Preis wiedererkennen)

1. Klicke auf **„🔍 Objekt scannen"**.
2. Die Kamera wird aktiviert.
3. Richte die Kamera auf den Gegenstand, den du vergleichen möchtest.
4. Klicke auf **„📸 Foto"**.
5. Das Foto wird automatisch analysiert:
   - Die **Durchschnittsfarbe** des Fotos wird berechnet.
   - Alle gespeicherten Objekte werden auf ihre Durchschnittsfarbe hin verglichen.
   - Bei einer **Farbabweichung unter 40** (Euklidische Distanz im RGB-Raum) wird der zugehörige Preis in einem Popup angezeigt: *„Preis: X,XX €"*.
   - Ist kein passendes Objekt gefunden, erscheint: *„Kein Treffer"*.
6. Die Ansicht kehrt automatisch zur Startseite zurück.

---

### 3.4 Kamera wechseln (Front-/Rückkamera)

1. Während der Kameraansicht auf **„🔄 Kamera"** klicken.
2. Die Kamera wechselt zwischen **Rückkamera** (`environment`) und **Frontkamera** (`user`).
   - Auf Geräten mit nur einer Kamera kann dies keinen sichtbaren Effekt haben.

---

### 3.5 Vorgang abbrechen

1. Klicke jederzeit während der Kameraansicht auf **„✖ Abbrechen"**.
2. Die Kamera wird gestoppt, die Ansicht kehrt zur Startseite zurück.
3. Es werden **keine Daten gespeichert**.

---

## 4. Eingaben und Ausgaben

### Eingaben

| Eingabe | Format | Bemerkung |
|---|---|---|
| Kamerafoto | Automatisch (JPEG, 200 × 200 px, Qualität 60 %) | Wird per Canvas erzeugt |
| Preis | Texteingabe, z. B. `3.50` oder `3,50` | Komma wird intern zu Punkt konvertiert |

### Ausgaben

| Ausgabe | Beschreibung |
|---|---|
| Vorschaubild | 200 × 200 px Canvas-Darstellung des aufgenommenen Fotos |
| Bestätigung *„Gespeichert!"* | Alert-Popup nach erfolgreichem Speichern |
| Preisanzeige *„Preis: X,XX €"* | Alert-Popup beim erfolgreichen Scan |
| *„Kein Treffer"* | Alert-Popup, wenn kein passendes Objekt gefunden wurde |
| *„Ungültig"* | Alert-Popup, wenn kein Foto oder kein gültiger Preis eingegeben wurde |
| *„Kamera Fehler: …"* | Alert-Popup, wenn der Kamerazugriff fehlschlägt |

---

## 5. Datenaufbewahrung und Datenschutz

| Aspekt | Details |
|---|---|
| **Speicherort** | Ausschließlich **LocalStorage** des Browsers (Schlüssel: `objects`). |
| **Gespeicherte Daten** | JPEG-farbiges Vorschaubild (als Data-URL) und Preis (als String). |
| **Serverübertragung** | **Keine.** Alle Daten verbleiben im Browser. Es gibt keine API-Aufrufe oder Backend-Kommunikation. |
| **Externe Ressourcen** | Google Fonts (Inter-Schriftart) und ein Logo von GitHub werden geladen. Dabei kann eine IP-Adresse an Dritte (Google bzw. GitHub) übertragen werden. |
| **Löschung** | Gespeicherte Objekte können **nicht über die Benutzeroberfläche gelöscht** werden. Lösche sie manuell über die Browser-Einstellungen (LocalStorage leeren) oder über die Entwicklerkonsole (`localStorage.removeItem('objects')`). |
| **Keine Cookies, kein Tracking** | Im Quellcode sind keine Cookie- oder Tracking-Mechanismen erkennbar. |

---

## 6. Häufige Probleme und Fehlerbehebung

### 6.1 Kamera wird nicht gestartet / *„Kamera Fehler: …"*

| Mögliche Ursache | Lösung |
|---|---|
| Kameraberechtigung wurde verweigert | In den Browser-Einstellungen die Kamera-Berechtigung für die Seite erlauben. |
| Seite wird über `http://` aufgerufen | Die Seite muss über **HTTPS** oder `localhost` aufgerufen werden, sonst blockiert der Browser den Kamerazugriff. |
| Kein kamerafähiges Gerät vorhanden | Ein Gerät mit Kamera anschließen oder die Seite auf einem Smartphone/Tablet öffnen. |
| Another Tab/App nutzt die Kamera | Andere Anwendungen schließen, die möglicherweise die Kamera belegen. |

### 6.2 *„Ungültig"* beim Speichern

- **Ursache:** Entweder wurde kein Foto aufgenommen oder der Preiseingabewert ist keine gültige Zahl.
- **Lösung:** Stelle sicher, dass ein Foto aufgenommen wurde und im Eingabefeld eine Zahl steht (z. B. `2.50` oder `2,50`).

### 6.3 *„Kein Treffer"* beim Scannen

- **Ursache:** Die Durchschnittsfarbe des gescannten Objekts weicht von allen gespeicherten Objekten um **40 oder mehr** (RGB-Distanz) ab.
- **Lösung:** Das Objekt unter besserem Licht oder aus ähnlichem Winkel fotografieren. Die Scan-Funktion vergleicht nur die Durchschnittsfarbe – detailliertes Objekterkennung findet **nicht** statt.

### 6.4 Gespeicherte Objekte verschwinden

- **Ursache:** LocalStorage kann beim Löschen von Browserdaten, Nutzung des Privaten Modus oder beim Leeren des Browserspeichers gelöscht werden.
- **Lösung:** Daten regelmäßig exportieren (im Quellcode ist jedoch **keine Export-Funktion** vorhanden) oder die Seite im normalen Browsermodus nutzen.

### 6.5 Logo wird nicht angezeigt

- **Ursache:** Das Logo wird von `raw.githubusercontent.com` geladen. Bei Netzwerkproblemen oder Blockern (Ad-Blocker) kann das Laden fehlschlagen.
- **Lösung:** Netzwerkverbindung prüfen, Ad-Blocker für diese Domain deaktivieren.

---

## 7. Bekannte Einschränkungen

| Einschränkung | Beschreibung |
|---|---|
| **Keine Objektlöschung** | Es gibt keine UI-Funktion, um gespeicherte Objekte einzeln oder gesammelt zu löschen. |
| **Keine Objektliste** | Gespeicherte Objekte werden nirgends in einer Liste angezeigt. |
| **Kein Export/Import** | Daten können nicht exportiert oder auf ein anderes Gerät übertragen werden. |
| **Einfacher Scan-Algorithmus** | Der Scan vergleicht nur die Durchschnittsfarbe – keine KI-gestützte Objekterkennung. |
| **Kein Dark-Mode-Persistenz** | Der Hell-/Dunkelmodus wird nicht gespeichert. |
| **HTML-Struktur** | Der Quellcode enthält mehrfach geschlossene `<body>`- und `<head>`-Tags sowie ein `<script>`-Tag vor dem `<body>`. Browser korrigieren dies automatisch, aber es ist nicht valides HTML. |

---

## 8. FAQ

### F: Brauche ich ein Konto oder eine Registrierung?
**A:** Nein. Die Seite funktioniert ohne Anmeldung. Alle Daten werden lokal im Browser gespeichert.

### F: Funktioniert die Seite offline?
**A:** Nach dem ersten Laden könnte die Seite theoretisch offline funktionieren, sofern die Schriftart und das Logo gecacht wurden. Da kein Service Worker implementiert ist, ist eine zuverlässige Offline-Nutzung im Quellcode **nicht eindeutig erkennbar**.

### F: Kann ich die Daten auf einem anderen Gerät weiterverwenden?
**A:** Nein. Die Daten sind an den jeweiligen Browser und das Gerät gebunden. Ein Export ist im Quellcode **nicht vorgesehen**.

### F: Wie genau ist der Scan-Vergleich?
**A:** Der Vergleich basiert ausschließlich auf der **Durchschnittsfarbe** des 200 × 200 px Fotos. Zwei Objekte mit ähnlicher Grundfarbe können als Treffer erkannt werden, auch wenn es unterschiedliche Gegenstände sind. Umgekehrt können gleichfarbige Objekte unter schlechtem Licht nicht erkannt werden.

### F: Was passiert, wenn ich die Seite in einem Privaten/F Inkognito-Fenster öffne?
**A:** Die Funktion steht zur Verfügung, aber alle gespeicherten Daten werden beim Schließen des Fensters **automatisch gelöscht**.

### F: Wird der „Zurück"-Button immer angezeigt?
**A:** Nein. Der Button wird nur eingeblendet, wenn die Seite über `https://www.lamachub.de` aufgerufen wurde (Referrer-Prüfung). Bei direktem Aufruf der URL ist er nicht sichtbar.

### F: Kann ich die gespeicherten Objekte über die Developer-Konsole löschen?
**A:** Ja. Mit folgendem Befehl in der Browser-Konsole werden alle gespeicherten Objekte entfernt:
```javascript
localStorage.removeItem('objects');
```

---

*Diese Dokumentation wurde ausschließlich auf Basis des bereitgestellten Quellcodes erstellt. Nicht erkannte oder nicht implementierte Funktionen wurden als solche gekennzeichnet.*
