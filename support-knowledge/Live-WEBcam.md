<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: Live-WEBcam -->
<!-- source-files: ["Live-WEBcam/index.html"] -->

# Support-Dokumentation: Live-WEBcam

---

## Website-Name

**lamacOs — Live Kamera** (intern: „lamacOs Live")

## Vermuteter Zweck

Die Website ermöglicht es Benutzern, ihre Kamera und ihr Mikrofon in Echtzeit über das Internet zu teilen (Peer-to-Peer-Verbindung via WebRTC). Ein Sender teilt seine Kamera und erhält einen 6-stelligen Code, den ein Empfänger eingibt, um den Livestream zu sehen.

## Quellcode-Pfad

`Live-WEBcam/index.html`

## Datum der Erstellung

26.06.2025

---

## 1. Überblick über die Website

Die Website ist eine einzelne HTML-Seite (Single-Page-Application) mit drei logischen Ansichten:

| Ansicht | Beschreibung |
|---------|--------------|
| **Menü** | Startseite mit zwei Auswahlmöglichkeiten |
| **Sender** | Kamera teilen, Code generieren und weitergeben |
| **Empfänger** | Code eingeben und fremden Kamerastream ansehen |

### Technologie

- **WebRTC** (Web Real-Time Communication) für die Peer-to-Peer-Videoübertragung
- **Firebase Firestore** als Signalisierungs-Dienst (Vermittlung von Verbindungsdaten)
- **Google STUN-Server** für die NAT-Traversal (Ermöglichung der P2P-Verbindung hinter Firewalls)

---

## 2. Voraussetzungen

Damit die Website ordnungsgemäß funktioniert, müssen folgende Bedingungen erfüllt sein:

1. **HTTPS-Verbindung**: Die Seite muss über HTTPS geladen werden (oder `localhost`). Ohne HTTPS wird der Zugriff auf Kamera und Mikrofon vom Browser blockiert.
2. **Moderner Browser**: Der Browser muss die `getUserMedia()`-API und WebRTC unterstützen (z. B. Chrome, Safari, Firefox in aktuellen Versionen).
3. **Kamera und/oder Mikrofon**: Am Sender-Ende muss eine funktionierende Kamera und ein Mikrofon vorhanden sein.
4. **Internetverbindung**: Beide Teilnehmer benötigen eine aktive Internetverbindung.
5. **Eingebettete Browser (z. B. in Social-Media-Apps)**: Falls die Seite in einem iframe oder In-App-Browser geöffnet wird, müssen die Berechtigungen für Kamera und Mikrofon explizit freigegeben werden.

---

## 3. Beschreibung der sichtbaren Bereiche

### 3.1 Navigationsleiste (Navbar)

- **Logo**: lamacOs-Logo (wird von einem externen GitHub-Repository geladen)
- **Titel**: „lamacOs Live"
- **Theme-Umschalter** (🌗): Schaltet zwischen Hell- und Dunkelmodus um

### 3.2 Hauptbereich – Menü

- **Überschrift**: „Live Kamera System"
- **Untertitel**: „Teile deine Kamera in Echtzeit"
- **Button „📤 Hosten (Kamera teilen)"**: Startet den Sender-Modus
- **Button „📥 Empfangen (Code eingeben)"**: Wechselt zum Empfänger-Modus

### 3.3 Hauptbereich – Sender

- **Überschrift**: „📤 Sender aktiv"
- **Videovorschau**: Lokale Kameraansicht (stumm, ohne eigene Tonwiedergabe)
- **Code-Anzeige**: Ein generierter 6-stelliger Code, den der Empfänger eingeben muss
- **Hinweis**: „Dieser Code ist 30 Minuten lang gültig."
- **Statusanzeige**: Zeigt den aktuellen Verbindungsstatus
- **Button „📋 Code kopieren"**: Kopiert den Code in die Zwischenablage
- **Button „← Zurück zum Menü"**: Beendet die Sender-Sitzung

### 3.4 Hauptbereich – Empfänger

- **Überschrift**: „📥 Empfänger"
- **Hinweistext**: „Gib den Code ein, um die Kamera zu sehen."
- **Eingabefeld**: Textfeld für den 6-stelligen Code (max. 6 Zeichen, automatisch Großbuchstaben)
- **Button „Start"**: Startet die Verbindung zum Sender
- **Statusanzeige**: Zeigt den Verbindungsstatus (initial ausgeblendet)
- **Videoanzeige**: Zeigt den empfangenen Kamerastream (initial ausgeblendet)
- **Button „← Zurück zum Menü"**: Beendet die Empfänger-Sitzung

### 3.5 Fußzeile (Footer)

- Text: „© 2026 lamacHub — Live Kamera System"

---

## 4. Bedienung – Schritt für Schritt

### 4.1 Als Sender (Kamera teilen)

1. Öffne die Website in einem modernen Browser über HTTPS.
2. Klicke auf den Button **„📤 Hosten (Kamera teilen)"**.
3. Der Browser fragt nun, ob du den Zugriff auf Kamera und Mikrofon erlauben möchtest. Klicke auf **„Erlauben"**.
4. Die lokale Kameraansicht erscheint in einem Videofenster.
5. Darunter wird ein **6-stelliger Code** angezeigt (z. B. `A3F7K2`).
6. Teile diesen Code mit dem gewünschten Empfänger (z. B. per Nachricht, Telefon oder E-Mail).
7. Du kannst den Code mit dem Button **„📋 Code kopieren"** in die Zwischenablage kopieren.
8. Die Statusanzeige zeigt den Verbindungsstatus an.
9. Um die Sitzung zu beenden, klicke auf **„← Zurück zum Menü"**.

> **Wichtig**: Der Code ist nur 30 Minuten lang gültig.

### 4.2 Als Empfänger (Kamera ansehen)

1. Öffne die Website in einem modernen Browser über HTTPS.
2. Klicke auf den Button **„📥 Empfangen (Code eingeben)"**.
3. Gib den 6-stelligen Code des Senders in das Eingabefeld ein (Großbuchstaben werden automatisch erkannt).
4. Klicke auf den Button **„Start"**.
5. Die Statusanzeige zeigt den Verbindungsstatus.
6. Sobald die Verbindung erfolgreich hergestellt ist, wird der Livestream im Videofenster angezeigt.
7. Um die Sitzung zu beenden, klicke auf **„← Zurück zum Menü"**.

### 4.3 Theme wechseln (Hell/Dunkel)

1. Klicke auf das Symbol **🌗** in der Navigationsleiste (oben rechts).
2. Das Design wechselt zwischen hellem und dunklem Erscheinungsbild.
3. Die Einstellung wird im Browser-Speicher (localStorage) gespeichert und beim nächsten Besuch beibehalten.
4. Standardmäßig wird das **dunkle Theme** verwendet.

---

## 5. Eingaben und Ausgaben

### Eingaben

| Bereich | Eingabe | Format |
|---------|---------|--------|
| Empfänger | 6-stelliger Code | Automatisch Großbuchstaben, max. 6 Zeichen |

### Ausgaben

| Bereich | Ausgabe |
|---------|---------|
| Sender | Lokale Kamera-Vorschau (Video + Audio) |
| Sender | Generierter 6-stelliger Verbindungscode |
| Empfänger | Empfangener Livestream (Video + Audio) |
| Beide | Statusmeldungen (Verbinden, Verbunden, Fehler) |

---

## 6. Statusanzeigen

Die Website verwendet farbige Statusanzeigen:

| Status | Farbe | Bedeutung |
|--------|-------|-----------|
| 🔄 Verbinden | Gelb/Orange (`#f59e0b`) | Verbindung wird aufgebaut |
| ✅ Verbunden | Grün (`#10b981`) | Verbindung erfolgreich hergestellt |
| ❌ Fehler | Rot (`#ef4444`) | Ein Fehler ist aufgetreten |
| Standard | Grau (`var(--muted)`) | Neutrale Information |

---

## 7. Typische Probleme und Fehlerbehebung

### 7.1 „❌ Diese Seite läuft nicht über HTTPS"

**Ursache**: Die Seite wurde ohne verschlüsselte Verbindung geladen.

**Lösung**: Stelle sicher, dass die URL mit `https://` beginnt. Kamera-Zugriff ist in modernen Browsern nur über HTTPS oder `localhost` möglich.

---

### 7.2 „❌ Dein Browser stellt keine MediaDevices-API bereit"

**Ursache**: Der verwendete Browser unterstützt keine Kamera-Funktionen.

**Lösung**: 
- Öffne die Seite direkt in Chrome, Safari oder Firefox.
- Vermeide eingebettete Browser (z. B. in Instagram, TikTok oder anderen Apps).
- Aktualisiere deinen Browser auf die neueste Version.

---

### 7.3 „Der Browser hat den Zugriff auf Kamera oder Mikrofon blockiert"

**Ursache**: Die Website-Berechtigung wurde verweigert oder die Seite ist in einem iframe eingebettet.

**Lösung**:
- Klicke auf das Schloss-Symbol in der Adressleiste und erlaube Kamera und Mikrofon.
- Prüfe die Browser-Einstellungen unter „Site-Einstellungen" → „Kamera"/„Mikrofon".
- Falls die Seite in einem iframe eingebettet ist, muss dieser das Attribut `allow="camera; microphone"` besitzen.

---

### 7.4 „Es wurde keine passende Kamera oder kein Mikrofon gefunden"

**Ursache**: Am Gerät ist keine Kamera oder kein Mikrofon angeschlossen bzw. erkannt worden.

**Lösung**:
- Schließe eine Kamera oder ein Mikrofon an.
- Prüfe in den Systemeinstellungen, ob die Kamera funktioniert.
- Starte den Browser neu.

---

### 7.5 „Die Kamera oder das Mikrofon wird bereits von einer anderen App verwendet"

**Ursache**: Eine andere Anwendung nutzt die Kamera oder das Mikrofon.

**Lösung**:
- Schließe andere Apps oder Tabs, die die Kamera verwenden (z. B. Zoom, Teams, Skype).
- Starte den Browser neu.

---

### 7.6 Verbindung schlägt fehl (Empfänger)

**Mögliche Ursachen**:
- Der Code ist abgelaufen (Gültigkeit: 30 Minuten).
- Der Sender hat die Sitzung bereits beendet.
- Der Code wurde falsch eingegeben.
- Netzwerkprobleme oder restriktive Firewalls blockieren die WebRTC-Verbindung.

**Lösung**:
- Bitte den Sender, einen neuen Code zu generieren.
- Überprüfe, ob der Code korrekt eingegeben wurde.
- Wechsle in ein weniger restriktives Netzwerk (z. B. von Unternehmens-WLAN auf Mobilfunkdaten).

---

### 7.7 Video wird nicht angezeigt, obwohl die Verbindung besteht

**Mögliche Ursachen**:
- Die Kamera wurde vom Sender deaktiviert.
- Browser-seitige Einschränkungen (z. B. Energiesparmodus).

**Lösung**: Lade beide Seiten neu und starte die Verbindung erneut.

---

## 8. Datenschutz- und Berechtigungshinweise

| Aspekt | Details |
|--------|---------|
| **Kamera-/Mikrofonzugriff** | Der Browser fragt vor dem Start eine explizite Erlaubnis an. Ohne Erlaubnis ist keine Übertragung möglich. |
| **Peer-to-Peer-Übertragung** | Video- und Audiodaten werden direkt zwischen den Teilnehmern ausgetauscht (WebRTC). MedienDaten werden nicht auf einem Server gespeichert. |
| **Firebase Firestore** | Dient nur als Signalisierungs-Dienst (Vermittlung von IP-Adressen und Kandidaten für die P2P-Verbindung). Es werden Firebase Cloud Functions oder ein eigener Server verwendet. |
| **STUN-Server** | Googles öffentliche STUN-Server werden verwendet, um die öffentliche IP-Adresse der Teilnehmer zu ermitteln. |
| **Lokaler Speicher** | Die Theme-Einstellung (Hell/Dunkel) wird im `localStorage` des Browsers gespeichert. Es werden keine persönlichen Daten gespeichert. |
| **Code-Gültigkeit** | Der Verbindungscode ist 30 Minuten gültig. |
| **Kein Konto erforderlich** | Die Website kann ohne Registrierung oder Anmeldung genutzt werden. |

> **Hinweis**: Ein Firebase-API-Konfigurationswert ist im Quellcode enthalten. Dieser wird aus Sicherheitsgründen in dieser Dokumentation nicht wiederholt.

---

## 9. Häufig gestellte Fragen (FAQ)

### F: Brauche ich ein Konto oder eine Anmeldung?

**A:** Nein. Die Website kann ohne Registrierung genutzt werden. Es ist kein Login erforderlich.

---

### F: Wie viele Teilnehmer können gleichzeitig zuschauen?

**A:** Im bereitgestellten Quellcode ist keine explizite Begrenzung der Teilnehmerzahl erkennbar. Die Architektur deutet auf eine 1-zu-1-Verbindung hin (ein Sender, ein Empfänger). Mehrere gleichzeitige Empfänger sind im Quellcode nicht eindeutig erkennbar.

---

### F: Wird der Video-Stream aufgezeichnet oder gespeichert?

**A:** Nein. Die Übertragung erfolgt in Echtzeit über WebRTC (Peer-to-Peer). Es gibt keine Aufzeichnungsfunktion im Quellcode.

---

### F: Funktioniert die Website auf dem Smartphone?

**A:** Ja. Die Website ist für mobile Geräte optimiert (responsives Design, `playsinline`-Attribut für iOS). Der Quellcode erwähnt explizit iPad/iPhone/Safari-Kompatibilität.

---

### F: Warum muss ich beides erlauben – Kamera UND Mikrofon?

**A:** Der Sender teilt sowohl das Kamerabild als auch den Ton. Der Quellcode fordert `video: true` und `audio: true` an.

---

### F: Was passiert, wenn der Code abläuft?

**A:** Der Code ist laut der Anzeige 30 Minuten gültig. Danach kann der Empfänger sich nicht mehr mit dem Sender verbinden. Der Sender muss eine neue Sitzung starten, um einen neuen Code zu erhalten.

---

### F: Kann ich den Ton stummschalten?

**A:** Im Quellcode sind keine Stummschalt-Buttons für den Sender erkennbar. Die lokale Videovorschau ist standardmäßig stumm (`muted`), damit sich der Sender nicht selbst hört. Ob der Empfänger den Ton stummschalten kann, ist im bereitgestellten Quellcode nicht eindeutig erkennbar.

---

### F: Funktioniert die Website auch hinter einer Firewall?

**A:** Die Website nutzt Google STUN-Server zur NAT-Traversal. In den meisten Heimnetzwerken sollte die Verbindung funktionieren. In restriktiven Unternehmensnetzwerken oder mit symmetrischer NAT kann die Verbindung jedoch scheitern, da kein TURN-Server konfiguriert ist.

---

### F: Was ist der Unterschied zwischen Hell- und Dunkelmodus?

**A:** Es handelt sich rein um die visuelle Darstellung. Der Dunkelmodus (Standard) verwendet einen dunklen Hintergrund mit heller Schrift, der Hellmodus einen weißen Hintergrund mit dunkler Schrift. Die Funktion der Website ist davon nicht betroffen.

---

## 10. Bekannte Einschränkungen

| Einschränkung | Details |
|---------------|---------|
| **Kein TURN-Server** | Ohne TURN-Server kann die P2P-Verbindung in restriktiven Netzwerken (z. B. symmetrische NAT, strikte Firewalls) scheitern. |
| **Keine Mehrpersonensitzungen** | Die Architektur ist auf eine Sender-Empfänger-Beziehung ausgelegt. |
| **Keine Aufzeichnung** | Der Stream kann nicht aufgezeichnet werden. |
| **Keine Chat-Funktion** | Es gibt keine Möglichkeit, während der Verbindung zu chatten. |
| **Code nur 30 Minuten gültig** | Nach Ablauf muss eine neue Sitzung gestartet werden. |
| **Logo extern geladen** | Das Logo wird von GitHub geladen; bei Netzwerkproblemen wird kein Logo angezeigt. |

---

*Diese Dokumentation wurde auf Basis des bereitgestellten Quellcodes erstellt
