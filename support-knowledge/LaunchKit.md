<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: LaunchKit -->
<!-- source-files: ["LaunchKit/index.html"] -->

# LaunchKit – Support-Dokumentation

**Website:** LaunchKit
**Vermuteter Zweck:** Produkt- und Marketing-Website für eine Plattform, die digitale Produkte (Software, Spiele, Apps, Plugins, Open-Source-Projekte) mit Produktseiten, Downloads, Versionen, Changelog und Analytics an einem Ort bündelt.
**Quellcode-Pfad:** `LaunchKit` (geprüfte Datei: `LaunchKit/index.html`)
**Dokumentationsdatum:** 2026-02-06
**Quellcode-Status:** Der Auszug ist gekürzt; Aussagen beziehen sich ausschließlich auf den sichtbaren Code. Nicht erkennbare Teile sind entsprechend markiert.

---

## 1. Überblick

LaunchKit ist eine statisch aufgebaute Website mit einem klassischen Marketing-Aufbau:

1. **Kopfzeile (Header)** mit Logo, Navigation, Theme-Umschalter und Aktionsschaltflächen
2. **Hero-Bereich** mit Hauptüberschrift, Text, zwei Call-to-Action-Schaltflächen und einer Vorschaukarte
3. **Feature-Überblick** (vier Karten)
4. **Showcase-Bereich** mit Produkt-Metadaten und Bildplatzhaltern
5. **Produktübersicht** mit Such- und Filterleiste (Toolbar) sowie Produktkarten
6. **Detailbereich Produkt** (im Auszug nur als CSS-Klasse `.produ…` angedeutet)
7. **Fußzeile (Footer)** mit vier Spalten und unterer Abschlusszeile

Der Quellcode enthält vollständiges CSS (Design-System, Hell-/Dunkelmodus, responsive Breakpoints sind angelegt). Die Inhalte werden offenbar über JavaScript bzw. weitere, im Auszug nicht enthaltene Dateien erzeugt – siehe [Abschnitt 9](#9-nicht-eindeutig-erkennbare-bereiche).

---

## 2. Voraussetzungen

| Voraussetzung | Bestätigt? |
|---|---|
| Moderner Webbrowser (Chrome, Firefox, Safari, Edge) | Vermutet (moderne CSS-Funktionen wie `backdrop-filter`, `aspect-ratio`, CSS-Variablen) |
| Internetverbindung | Ja – Schriftarten werden von Google Fonts und das Logo von GitHub Raw geladen |
| JavaScript aktiviert | Vermutet – Produktkarten, Filter und Menüverhalten sind ohne JS nicht erkennbar |
| Anmeldung / Konto | Nicht erforderlich und im Quellcode nicht vorhanden |
| Installation | Nicht erforderlich – reine Browserseite |

**Hinweis:** Wird die Seite offline genutzt, fehlen Poppins/Inter und das Logo; das Layout bleibt grundsätzlich nutzbar, die Typografie fällt auf Systemschriften zurück.

---

## 3. Sichtbare Bereiche im Detail

### 3.1 Kopfzeile / Navigation

Die Kopfzeile ist fest am oberen Bildschirmrand (`position: sticky`) und nutzt einen Milchglas-Effekt mit Weichzeichner.

**Bestätigte Elemente:**

- **Logo-Bereich:** Quadratisches Logo-Bild (aus GitHub Raw geladen) mit dem Schriftzug „LaunchKit“, gefolgt von einem Trennzeichen und einem Untertitel (im CSS als `.brand-sub` geführt). Der konkrete Untertiteltext ist im Auszug nicht lesbar.
- **Navigationslinks:** Mehrere Einträge im Container `.nav-links`. Der aktive Eintrag erhält die Klasse `.active` und orange Hervorhebung.
- **Rechte Navigationsspalte:** enthält ein Theme-Umschalter-Symbol (`.theme-toggle`) sowie weitere Elemente (vermutlich Schaltflächen).
- **Mobile:** Ein Schaltfläche `.nav-toggle` (drei horizontale Linien) öffnet das Menü `.mobile-menu`, das als eingeblendetes Overlay über dem Seiteninhalt erscheint und die Links sowie eine Aktionsleiste (`.m-actions`) enthält.

### 3.2 Theme-Umschalter (Hell/Dunkel)

- Klick auf das Symbol schaltet zwischen den Farbvariablen unter `[data-theme="dark"]` und dem Standard-Lichtmodus um.
- Der Umschalter dreht sich beim Überfahren leicht (Animation `rotate(15deg)`).
- Die Auswahl wird in einer frühen Version typischerweise im `localStorage` gespeichert – **im Quellcode-Auszug nicht eindeutig erkennbar**, da die zugehörige JavaScript-Datei fehlt.

### 3.3 Hero-Bereich

- **Eyebrow-Badge** über der Überschrift (orange Hintergrund, abgerundete Form).
- **H1-Überschrift** mit farblich hervorgehobenem Wortteil (Verlaufseffekt orange).
- **Lede-Absatz** (grau, max. 680 px Breite).
- **Zwei Schaltflächen** (`.cta-row`): eine primäre orange Schaltfläche (`.btn-primary`) und eine sekundäre (`.btn-secondary`).
- **Meta-Zeile** mit Punkten als Trennzeichen (z. B. Art von Zusagen). Der konkrete Text ist im Auszug nicht sichtbar.
- **Vorschaukarte rechts** (`.hero-card`):
  - Kopfzeile mit pulsierendem orangefarbenem Punkt (`pulse`-Animation)
  - eine Zeile mit Platzhalter-Logo (`.logo`, orange Verlauf) sowie Titel und Untertitel
  - drei Kennzahlen-Kacheln (`.kpi`) mit Wert und Beschriftung
  - Fußzeile mit einem kleinen Balkendiagramm (`.sparkbars`) und weiterem Text

### 3.4 Feature-Überblick

Ein Raster aus vier Karten (`.features-grid`, 4 Spalten auf großen Bildschirmen). Jede Karte enthält:

- ein orangefarbenes Icon-Feld (`.feature-icon`) mit eingebettetem SVG-Symbol,
- eine Überschrift (`.h4`),
- einen kurzen Beschreibungstext.

Die Icons sind per Inline-SVG eingebettet und stehen für die im Seitentitel genannten Funktionen. Die konkreten Beschriftungen der vier Karten sind im Auszug **nicht sichtbar**.

### 3.5 Showcase-Bereich

Ein großer, abgerundeter Container mit:

- **Metadaten-Pills** (`.pill`), davon eine orange hervorgehoben (`.pill.brand`),
- einer **H2-Überschrift**,
- einem **4-Feld-Bildraster** (`.screens`): zwei helle Verläufe (`.screen`) und zwei dunkle (`.screen.alt`).

Es handelt sich um gestaltete Platzhalter (reine CSS-Verläufe), nicht um echte Screenshots.

### 3.6 Toolbar (Suche und Filter)

Eine Filterleiste mit einem Suchfeld (`.search` mit Lupensymbol) und vier Auswahlfeldern (`select`) sowie einem weiteren Element rechts. Anzahl und Beschriftung der Filter sind im Auszug nicht lesbar; das Rasterformat (`1.2fr` + 4×`1fr` + `auto`) legt nahe: **ein Suchfeld, vier Filter/Auswahlfelder, eine Aktionsspalte**.

Beim Fokussieren von Eingabefeldern wechselt die Rahmenfarbe nach Orange.

### 3.7 Produktkarten-Raster

`.products-grid` (3 Spalten auf großen Bildschirmen). Jede `.product-card` zeigt:

- ein quadratisches Logo-Feld mit Initialen (weiß auf orangefarem Verlauf),
- Titel und Untertitel (`.meta`),
- eine Beschreibung,
- Tag-Chips (`.tag`, davon `.tag.brand` hervorgehoben),
- eine Fußzeile mit Versionsangabe (`.ver`) auf der linken und einer Aktion auf der rechten Seite.

Beim Überfahren hebt sich die Karte an, erhält einen orangefarbenen Rand und einen Verlaufsschimmer.

**Leerzustand:** Für den Fall ohne Treffer existiert die Klasse `.empty` mit gestricheltem Rahmen, Suchsymbol und Text.

### 3.8 Produktdetailbereich

Im Auszug ist nur der Beginn einer CSS-Regel `.produ…` sichtbar. Die vollständige Produktdetailseite (mit Versionsliste, Changelog, Download-Schaltflächen, Analytics-Ansichten) ist **im Quellcode-Auszug nicht eindeutig erkennbar**. Ihr Aufbau ergibt sich aus Seitentitel und Meta-Description, nicht aus dem vorliegenden Code.

### 3.9 Fußzeile

Vier Spalten (`.foot-grid`):

1. erste Spalte: Logo/Text (1,5 Anteile),
2. drei Spalten mit je einer Überschrift (`h5`, klein, gesperrt) und Linklisten.

Darunter eine Abschlusszeile (`.foot-bottom`) mit links einem Text und rechts weiteren Informationen (typischerweise Jahr/Urheberrechte).

---

## 4. Bedienung – Schritt für Schritt

### 4.1 Navigation auf Desktop

1. Seite im Browser öffnen.
2. In der Kopfzeile die gewünschte Navigationsposition wählen (Einträge sind Pill-Buttons).
3. Die Seite scrollt weich zum Zielbereich (`scroll-behavior: smooth`).
4. Der aktive Navigationspunkt ist orange markiert.

### 4.2 Navigation auf dem Smartphone

1. Oben rechts die Drei-Linien-Schaltfläche antippen.
2. Das eingeblendete Menü erscheint unterhalb der Kopfzeile.
3. Zielpunkt antippen – das Menü sollte sich schließen (das Schließen ist im Auszug **nicht eindeutig erkennbar**).
4. Menü durch erneutes Antippen der Schaltfläche oder Tippen außerhalb schließen.

### 4.3 Hell-/Dunkelmodus

1. Das Symbol rechts oben in der Kopfzeile antippen.
2. Die gesamte Seite wechselt zwischen hellem und dunklem Farbschema; die Auswahl bleibt für diese Sitzung sichtbar.

### 4.4 Produkt suchen und filtern

1. Im Suchfeld einen Begriff eingeben (z. B. Produktname oder Beschreibung).
2. Die Liste der Produktkarten passt sich an.
3. Zusätzlich über die vier Auswahlfelder einschränken (z. B. Kategorie, Typ, Sortierung).
4. Ergeben sich keine Treffer, erscheint der Leerzustand mit Hinweis.

### 4.5 Produktdetailseite öffnen

1. Eine beliebige Produktkarte anklicken.
2. Die Detailseite des gewählten Produkts öffnet sich.
3. Dort sind laut Seitentitel Versionsangaben, Changelog, Downloads und Analytics vorgesehen.

*Ob Download-Schaltflächen direkt auf der Detailseite oder erst nach Auswahl einer Version erscheinen, ist im Auszug nicht eindeutig erkennbar.*

### 4.6 Mobile Geräte

- Navigation, Feature-Raster (4→2→1 Spalten), Produktraster (3→2→1 Spalten), Toolbar und Hero-Layout brechen auf schmalere Spalten um – die entsprechenden `@media`-Regeln liegen im CSS vor (nachfolgende Teile des Auszugs sind gekürzt).

---

## 5. Typische Probleme und Fehlerbehebung

| Problem | Ursache | Abhilfe |
|---|---|---|
| Seite lädt ungestylt oder halbfertig | CSS/JS-Dateien oder Build-Artefakte fehlen | Prüfen, ob alle Dateien neben `index.html` deployed wurden; Seite neu laden (Strg+F5) |
| Logo erscheint nicht | `https://raw.githubusercontent.com/lamacOs/lamacos.github.io/main/logo.png` nicht erreichbar (Netzwerk/404) | Internetverbindung prüfen; alternativ lokales Logo einbinden |
| Schriftart weicht ab (Poppins/Inter fehlen) | Google Fonts blockiert oder offline | Kein Fehler – Seite nutzt automatisch Systemschriften; ggf. Schriften lokal einbinden |
| Filter/Menü reagieren nicht | JavaScript blockiert oder fehlerhaft | DevTools-Konsole öffnen, Fehler prüfen; Skripte aus dem Bundle erneut laden |
| Mobile-Menü öffnet nicht | `.nav-toggle` ist per CSS nur für kleine Viewports sichtbar | Fenster verbreitern bzw. in der Mobilansicht testen |
| Produktkarten bleiben leer | Datenquelle (JSON/API) nicht erreichbar | Netzwerkstatus prüfen; im Quellcode-Auszug ist die Datenquelle nicht eindeutig erkennbar |
| Suche liefert unerwartete Treffer | Groß-/Kleinschreibung oder Teilstringsuche | Suchbegriff anpassen; genaue Suchlogik ist im Auszug nicht dokumentiert |
| Theme-Umschalter wirkt nicht dauerhaft | `localStorage`-Speicherung fehlt oder ist blockiert | Browser-Einstellungen für Website-Daten prüfen |

---

## 6. Datenschutz, Berechtigungen und Sicherheit

- **Keine Anmeldung, keine Konten, keine Zahlungen:** Im Quellcode sind weder Login-Felder noch Checkout- oder Formulare für Nutzerdaten vorhanden.
- **Keine Cookies oder Tracker:** Im Auszug ist kein Hinweis auf Analytics-, Tracking- oder Cookie-Code erkennbar. Das im Text genannte „Analytics“ bezieht sich auf die Produktfunktion (Auswertung von Download-Zahlen), nicht auf das Tracking der Website-Besucher.
- **Externe Verbindungen:** Die Seite lädt Ressourcen von `fonts.googleapis.com`, `fonts.gstatic.com` und `raw.githubusercontent.com`. Dabei wird technisch Information an diese Drittanbieter übermittelt (IP-Adresse, User-Agent). Für eine datenschutzkonforme Veröffentlichung empfiehlt sich ein Hinweis auf diese Drittanbieter.
- **Theme-Einstellung:** Der Dunkelmodus wird mutmaßlisch lokal im Browser gespeichert – **nicht im Auszug bestätigt**.
- **Sicherheitshinweis:** Im geprüften Quellcode-Auszug wurden keine API-Schlüssel, Tokens oder Passwörter gefunden. Sollte in nicht geprüften Dateien ein solcher Wert liegen, sollte er aus Sicherheitsgründen aus der Veröffentlichung entfernt und serverseitig hinterlegt werden.
- **Backend-/Zugriffsrechte:** Ob Produktdaten, Versionen, Changelogs oder Analytics über eine geschützte Schnittstelle geladen werden, ist **im Quellcode-Auszug nicht eindeutig erkennbar**.

---

## 7. FAQ

**Was ist LaunchKit?**
Eine Plattform, die Produktseiten, Downloads, Versionen, Changelog und Analytics für digitale Produkte bündelt – gedacht für Software, Spiele, Apps, Plugins und Open-Source-Projekte.

**Kostet die Nutzung etwas?**
Im Quellcode sind keine Preise, Tarife oder Zahlungsfunktionen erkennbar. Aussagen zu Kosten sind daher nicht möglich.

**Brauche ich ein Konto?**
Nein. Es sind weder Anmelde- noch Registrierungsfelder vorhanden.

**Kann ich LaunchKit selbst nutzen / veröffentlichen?**
Ein Upload-Formular, Editor oder Onboarding ist im Auszug nicht erkennbar. Ob die Plattform als Dienst mit Registrierung existiert, ist **nicht einde
