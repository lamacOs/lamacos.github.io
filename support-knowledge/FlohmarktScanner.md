<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: FlohmarktScanner -->
<!-- source-files: ["FlohmarktScanner/index.html"] -->

# FlohmarktScanner – Support-Dokumentation

**Website:** FlohmarktScanner  
**Vermuteter Zweck:** Der Name lässt vermuten, dass die Website bei der Suche nach Flohmarktangeboten oder der Organisation von Flohmarktbesuchen unterstützt. Der vorliegende Quellcode-Auszug enthält jedoch überwiegend den eingebetteten Kundenservice-Chat; die eigentlichen Funktionen der Website sind **im Quellcode nicht eindeutig erkennbar**.  
**Quellcode-Pfad:** `FlohmarktScanner/index.html`  
**Datum der Erstellung:** 18.03.2025

> **Hinweis zur Quellcodelage:** Der bereitgestellte Auszug ist gekürzt. Die nachfolgende Dokumentation beschreibt die sichtbaren und im gezeigten Code eindeutig erkennbaren Funktionen des Kundenservice-Chats. Aussagen über weitere Bereiche von FlohmarktScanner, eine Anmeldung, Suchfunktionen, Kontoverwaltung oder Preise sind nicht belegbar und werden daher nicht behauptet.

---

## 1. Überblick

In `FlohmarktScanner/index.html` ist ein Kundenservice-Widget mit der Bezeichnung **„lamacHub Kundenservice“** und dem Untertitel **„KI-gestützter Support“** eingebunden.

Der Support-Chat befindet sich standardmäßig geschlossen in der rechten unteren Ecke der Seite. Er kann über eine runde Schaltfläche mit einem Smiley-Symbol geöffnet werden.

### Bestätigte sichtbare Bestandteile

- runde Schaltfläche **„💬“** zum Öffnen des Chats;
- Chat-Fenster mit der Überschrift **„lamacHub Kundenservice“**;
- Untertitel **„KI-gestützter Support“**;
- Schaltfläche **„×“** zum Schließen;
- begrenzter Nachrichtenverlauf mit scrollbarem Bereich;
- Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“**;
- Pfeil-Schaltfläche zum Absenden der Nachricht;
- Hinweis **„Hallo! Wie kann ich dir weiterhelfen?“**;
- animierte Statusanzeige **„Kundenservice antwortet“** während eine Antwort verarbeitet wird.

---

## 2. Voraussetzungen

Für die Nutzung des eingebetteten Chats benötigen Besucher:

1. einen aktuellen Browser mit JavaScript-Unterstützung;
2. eine Internetverbindung, sofern der Support tatsächlich über den im Code vorgesehenen externen Dienst antwortet;
3. eine Bildschirmfläche, auf der das Chat-Fenster sinnvoll dargestellt werden kann.

Die Einbettung verwendet eine für alle Seiten bestimmte externe Worker-Adresse. Der konkrete Konfigurationswert wird aus Sicherheitsgründen nicht wiedergegeben.

Ob der Dienst ohne Konto, Anmeldung oder andere Berechtigung nutzbar ist, ist **im Quellcode nicht eindeutig erkennbar**. Im sichtbaren Bereich gibt es jedoch weder ein Anmeldefeld noch eine Anforderung, sich auszuweisen.

---

## 3. Sichtbare Bereiche der Website

## 3.1 Hauptbereich von FlohmarktScanner

Der bereitgestellte Auszug zeigt keinen eindeutig lesbaren normalen Seiteninhalt von FlohmarktScanner. Daher sind folgende Informationen nicht belegbar:

- Art der Startseite;
- Navigationseinträge;
- Suchfunktion;
- Filter oder Kategorien;
- Angebotsdarstellung;
- Konto- oder Profilbereich;
- Favoriten oder Merkliste;
- Kontaktmöglichkeiten;
- Footer oder Datenschutzerklärung.

Diese Bereiche sollten nicht als Bestandteil der Website vorausgesetzt werden.

## 3.2 Öffnungsschaltfläche

In der rechten unteren Ecke befindet sich eine feste runde grüne Schaltfläche mit dem Smiley-Symbol **„💬“**.

Sie dient zum Öffnen des Kundenservice-Fensters. Der HTML-Zugriffsname lautet `lamac-ai-open`; die sichtbare Bezeichnung der Schaltfläche ist das Smiley-Symbol.

## 3.3 Chat-Fenster

Beim Öffnen erscheint ein Fenster mit der Überschrift **„lamacHub Kundenservice“** und dem Untertitel **„KI-gestützter Support“**.

Das Fenster enthält:

- einen Kopfbereich;
- eine Schaltfläche **„×“** zum Schließen;
- einen Nachrichtenbereich;
- ein Eingabeformular mit Textfeld und Sendeschaltfläche.

Die Größe wird an die verfügbare Bildschirmbreite angepasst. Auf kleinen Bildschirmen wird das Fenster fast über die gesamte Breite dargestellt.

## 3.4 Nachrichtenbereich

Der Nachrichtenbereich zeigt:

- die Begrüßung **„Hallo! Wie kann ich dir weiterhelfen?“**;
- spätere Nachrichten des Besuchers;
- Antworten des Kundenservice;
- während der Verarbeitung eine animierte Statusanzeige.

Der Bereich ist scrollbar. Nach dem Hinzufügen einer Nachricht wird automatisch zum unteren Ende gescrollt.

Die Statusanzeige ist mit **„Kundenservice antwortet“** ausgezeichnet und zeigt drei animierte Punkte. Sie signalisiert, dass der Kundenservice gerade eine Antwort verarbeitet.

## 3.5 Eingabe- und Sendebereich

Am unteren Rand des Chat-Fensters befindet sich ein Eingabefeld mit dem Platzhalter **„Nachricht schreiben …“**.

Zusätzliche Eigenschaften:

- Das Feld ist erforderlich.
- Die maximale Länge beträgt 1800 Zeichen.
- Eine automatische Vervollständigung ist deaktiviert.
- Rechts befindet sich eine runde grüne Pfeil-Schaltfläche zum Absenden.
- Während einer laufenden Anfrage wird die Sendeschaltfläche deaktiviert.
- Beim Absenden wird die Nachricht als Nutzer Nachricht dargestellt und an den Kundenservice übermittelt.

---

## 4. Bedienung des Kundenservice-Chats

## 4.1 Support-Chat öffnen

1. Rufen Sie FlohmarktScanner auf.
2. Suchen Sie die runde grüne Schaltfläche **„💬“** in der rechten unteren Bildschirmecke.
3. Klicken Sie auf die Schaltfläche.
4. Das Fenster **„lamacHub Kundenservice“** wird geöffnet.

## 4.2 Eine Frage stellen

1. Tippen Sie Ihre Frage in das Feld **„Nachricht schreiben …“**.
2. Senden Sie die Nachricht mit der Pfeil-Schaltfläche oder über die Eingabetaste im Eingabefeld.
3. Ihre Nachricht erscheint im Chatverlauf.
4. Während der Verarbeitung wird **„Kundenservice antwortet“** angezeigt.
5. Die Antwort erscheint anschließend als Bot-Nachricht.

Wenn die Pfeil-Schaltfläche während der Verarbeitung ausgegraut ist, wartet der Chat bereits auf eine Serverantwort. Senden Sie in diesem Zustand keine weitere Nachricht.

## 4.3 Antworten lesen

- Neue Nachrichten erscheinen am unteren Ende des Chatverlaufs.
- Der Verlauf kann mit dem Mausrad, dem Finger oder einer Bildlaufleiste gelesen werden.
- Unterbrochende Codeblöcke und breite Tabellen sind innerhalb einer Antwort horizontal beziehungsweise vertikal scrollbar.

## 4.4 Chat schließen

1. Klicken Sie oben rechts im Chat-Fenster auf **„×“**.
2. Das Chat-Fenster wird ausgeblendet.
3. Die Schaltfläche **„💬“** bleibt in der rechten unteren Ecke sichtbar.
4. Ein erneuter Klick auf **„💬“** öffnet den Support erneut.

Ob beim Schließen der Chatverlauf vollständig gelöscht oder für einen späteren Besuch zwischengespeichert wird, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 5. Eingaben und Ausgaben

## 5.1 Zulässige Eingaben

Besucher können im Eingabefeld freitext eingeben.

Bestätigte Einschränkungen:

- maximal 1800 Zeichen pro Nachricht;
- das Eingabefeld darf nicht leer sein;
- automatische Browserergänzung ist deaktiviert.

Ob Anhänge, Bilder, Sprachnachrichten, Dateien oder strukturierte Formulare unterstützt werden, ist **im Quellcode nicht eindeutig erkennbar**.

## 5.2 Darstellung der Nutzer Nachricht

Eingereichte Nachrichten erscheinen rechtsbündig in einem hellgrünen Feld. Der Inhalt wird als normaler Text dargestellt und nicht als HTML interpretiert.

Mehrzeilige Eingaben bleiben mit Zeilenumbrüchen erhalten.

## 5.3 Darstellung der Antworten

Antworten des Kundenservice erscheinen linksbündig in einem weißen Feld. Sie können folgende Markdown-Elemente enthalten:

- Überschriften der Ebenen 1 bis 4;
- fett, kursiv, fett-kursiv und durchgestrichen;
- Inline-Code;
- Codeblöcke;
- nummerierte und unnummerierte Listen;
- Blockzitate;
- Tabellen;
- Links;
- Linien.

Der Inhalt einer Antwort wird vor der Darstellung maskiert. Dadurch kann HTML aus einer Antwort nicht unmittelbar als frei formatierter HTML-Code eingefügt werden.

## 5.4 Links in Antworten

Links dürfen nur mit den Protokollen `http://` oder `https://` erzeugt werden. Sie öffnen sich in einem neuen Tab und verwenden den Zusatz `noopener noreferrer`, um den verlinkten Inhalt nicht direkt auf die Herkunftsseite zugreifen zu lassen.

---

## 6. Typische Probleme und Fehlerbehebung

## 6.1 Die Schaltfläche **„💬“** ist nicht sichtbar

1. Scrollen Sie zum rechten unteren Seitenrand.
2. Prüfen Sie, ob eine andere Anwendung, ein Browserfenster oder ein mobiles Bedienelement den Bereich überdeckt.
3. Verkleinern Sie gegebenenfalls den Zoomfaktor.
4. Laden Sie die Seite neu.

Sollte das Widget danach weiterhin fehlen, ist **im Quellcode nicht eindeutig erkennbar**, ob es sich um ein Problem mit der Seiteneinbettung, dem Browser oder einem fehlenden Server-Asset handelt.

## 6.2 Das Chat-Fenster öffnet sich nicht

1. Klicken Sie direkt auf das Smiley-Symbol **„💬“**.
2. Laden Sie die Seite vollständig neu.
3. Deaktivieren Sie vorübergehend Browser-Erweiterungen, die Seiteninhalte verändern.
4. Prüfen Sie, ob JavaScript im Browser aktiviert ist.
5. Testen Sie die Seite in einem aktuellen Browser.

Der Quellcode initialisiert das Widget automatisch, sofern das erforderliche Wurzelelement vorhanden ist. Eine doppelte Initialisierung auf derselben Seite wird verhindert.

## 6.3 Eine Nachricht wird nicht gesendet

1. Prüfen Sie, ob das Eingabefeld leer ist. Leere Nachrichten sind nicht zulässig.
2. Prüfen Sie, ob die maximale Länge von 1800 Zeichen erreicht wurde.
3. Warten Sie, falls die Statusanzeige **„Kundenservice antwortet“** sichtbar ist.
4. Klicken Sie anschließend erneut auf die Pfeil-Schaltfläche.
5. Prüfen Sie Ihre Internetverbindung und laden Sie die Seite bei Bedarf neu.

Ob beim Erreichen von 1800 Zeichen eine sichtbare Zähleranzeige erscheint, ist **im Quellcode nicht eindeutig erkennbar**. Die Browser-Oberfläche kann die Zeichenbegrenzung je nach Eingabefeld zusätzlich anzeigen.

## 6.4 Es erscheint keine Antwort

1. Warten Sie, solange die animierte Statusanzeige sichtbar ist.
2. Prüfen Sie die Internetverbindung.
3. Scrollen Sie im Nachrichtenbereich nach unten.
4. Laden Sie die Seite neu, falls die Antwort ausbleibt.
5. Prüfen Sie, ob der externe Supportdienst erreichbar ist.

Ein Fehlertext für eine fehlgeschlagene Serververbindung ist im gezeigten Auszug **nicht eindeutig erkennbar**.

## 6.5 Eine Antwort sieht unvollständig oder unformatiert aus

1. Scrollen Sie innerhalb des Antwortfelds nach unten.
2. Prüfen Sie, ob die Antwort einen eigenen scrollbaren Codeblock oder eine breite Tabelle enthält.
3. Öffnen Sie bei Bedarf einen Link in einem neuen Tab.
4. Laden Sie die Seite neu und stellen Sie dieselbe Frage erneut.

Markdown wird automatisch verarbeitet. Ein manueller Bearbeitungsmodus ist nicht vorhanden.

## 6.6 Das Chat-Fenster ist auf dem Mobilgerät zu groß

Das Fenster passt sich der verfügbaren Bildschirmhöhe an. Wenn Inhalte verdeckt erscheinen:

1. drehen Sie das Gerät bei Bedarf in eine andere Ausrichtung;
2. reduzieren Sie den Zoomfaktor;
3. scrollen Sie im Nachrichtenbereich;
4. schließen und öffnen Sie das Fenster erneut.

---

## 7. Datenschutz und Berechtigungen

## 7.1 Übermittlung von Nachrichten

Der Chatcode ist für die Übermittlung von Supportanfragen an einen externen KI-gestützten Dienst vorgesehen. Dabei werden die im Chat eingegebenen Nachrichten verarbeitet.

Ob zusätzlich technische Informationen wie IP-Adresse, Gerätinformationen, Cookies oder Sitzungsdaten verarbeitet werden, ist **im Quellcode-Auszug nicht eindeutig erkennbar**.

## 7.2 Keine automatische Kontrolle auf personenbezogene Daten

Der Code enthält keine erkennbare Filterung, die folgende Angaben vor dem Absenden blockiert:

- Namen;
- Adressen;
- Telefonnummern;
- E-Mail-Adressen;
- Bestell- oder Kontodaten;
- Ausweisdaten;
- Zahlungsdaten.

Es ist daher empfehlenshaft, keine unnötigen persönlichen oder vertraulichen Informationen in den Support-Chat zu schreiben.

## 7.3 Sichtbarkeit für andere Personen

Der Support-Chat ist Bestandteil der öffentlichen Website. Auf einem gemeinsam genutzten oder öffentlich zugänglichen Gerät kann die gesamte Unterhaltung sichtbar bleiben.

Vor dem Verlassen eines Geräts sollten Sie daher:

1. offene Chats schließen;
2. den Browserverlauf bei Bedarf löschen;
3. das verwendete Gerät sicher sperren.

Ob
