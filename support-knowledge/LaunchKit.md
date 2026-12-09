<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: LaunchKit -->
<!-- source-files: ["LaunchKit/index.html"] -->

# LaunchKit – Support-Dokumentation

**Website:** LaunchKit
**Vermuteter Zweck:** Produkt- und Distributionsplattform für digitale Produkte (Software, Spiele, Apps, Plugins, Open-Source-Projekte) mit Produktseiten, Downloads, Versionen, Changelog und Analytics – alles an einem Ort.
**Quellcode-Pfad:** `LaunchKit/index.html` (Auszug, Datei wurde gekürzt – es ist nur der Anfang analysiert worden)
**Datum der Erstellung:** heute
**Sprache der Oberfläche:** Deutsch (`<html lang="de">`)

> **Hinweis zur Quellenlage:** Die bereitgestellte Datei ist ausdrücklich gekürzt. Nachfolgend sind nur Funktionen dokumentiert, die im sichtbaren Teil des Codes tatsächlich erkennbar sind. Alles andere wird als *„Im Quellcode nicht eindeutig erkennbar"* gekennzeichnet.

---

## 1. Überblick

LaunchKit ist eine statische, clientseitig aufgebaute Website (reines HTML mit inline eingebettetem CSS). Es handelt sich um eine **Marketing- und Katalogseite**, die Produkte in einem Raster anzeigt und Detailansichten, Download-Bereiche, Versionen, Changelog und Analytics-Bereiche vorsieht.

### Technische Eckdaten (bestätigt)

| Merkmal | Wert |
|---|---|
| Seitenstruktur | Eine HTML-Datei mit inline eingebettetem Stylesheet |
| Layout | Grid- und Flexbox-basiert, responsiv (Breakpoints im CSS vorhanden, konkrete Werte teils nicht im Auszug sichtbar) |
| Schriftarten | Poppins (300–700) und Inter (400–600), geladen von `fonts.googleapis.com` |
| Icons/Favicon | PNG-Logo von einem externen GitHub-Raw-Pfad |
| Farbschema | Markenorange `#ff7a00`, Dunkelmodus über `[data-theme="dark"]` |
| Interaktivität | Theme-Umschalter, Mobile-Menü, Suche/Filter-Leiste, Produktkarten, Changelog-/Versionsbereiche (CSS vorhanden, JavaScript-Logik im Auszug nicht sichtbar) |

---

## 2. Voraussetzungen

1. Ein aktueller Browser (Chrome, Firefox, Safari, Edge) mit JavaScript aktiviert.
2. Eine Internetverbindung ist **empfehlenswert**, da Schriftarten und das Logo von externen Quellen (Google Fonts, GitHub Raw) geladen werden. Die Seite selbst ist auch offline lesbar; dann fehlen lediglich externe Schriftarten und das Logo-Bild.
3. Keine Anmeldung, kein Benutzerkonto und keine Installation sind im Quellcode erkennbar.

---

## 3. Sichtbare Bereiche der Seite

### 3.1 Kopfzeile (Header)

Die Kopfzeile ist **fest am oberen Bildschirmrand** (`position: sticky`) und nutzt einen Glaseffekt (Hintergrund wird weichgezeichnet). Sie enthält:

- **Logo und Name „LaunchKit"** – links, mit einem Bild-Logo in einem abgerundeten Quadrat.
- **Navigationslinks** – mittig, als pillenförmige Einträge. Der aktive Eintrag ist farblich hervorgehoben (`.nav-link.active`).
- **Rechter Bereich** – der **Theme-Umschalter** (Symbol-Button) und weitere Elemente (vermutlich Aktionsbuttons).
- **Mobile-Menü-Button** (drei horizontale Striche) – erscheint auf schmalen Bildschirmbreiten.

> **Im Quellcode nicht eindeutig erkennbar:** Die konkreten Beschriftungen der Navigationslinks, da der Auszug vor dem `<body>`-Inhalt abgeschnitten ist. Der Linktext „LaunchKit" ergibt sich aus Titel und Markenname.

### 3.2 Mobile-Menü

Auf schmalen Bildschirmen ersetzt der Hamburger-Button die Navigation. Das Menü fährt als eigene Ebene von oben ein (`.mobile-menu.open`), enthält große, gut antippbare Einträge (`.m-link`) sowie einen Aktionsbereich (`.m-actions`) mit zwei nebeneinanderliegenden Buttons.

### 3.3 Hero-Bereich

Zweispaltig aufgebaut: links Text, rechts eine interaktive Vorschaukarte.

- Überschrift (`.h1`) mit farbig hervorgehobenem Akzentwort.
- Einleitungstext (`.lede`).
- **Zwei Hauptbuttons** (`.cta-row`): ein primärer Button (orange Verlaufsfläche) und ein sekundärer Button.
- Eine Metazeile mit Punkten als Trennzeichen.
- **Vorschaukarte** (`.hero-card`) mit:
  - Kopfzeile mit pulsierendem orangefarbenem Statuspunkt,
  - Produkt-Miniaturzeile mit Logo-Kachel, Name und Untertitel,
  - **Drei Kennzahlen-Kacheln** (`.kpi`) mit Wert und Bezeichnung,
  - Fußzeile mit einem kleinen Balkendiagramm (`.sparkbars`).

### 3.4 Feature-Bereich

Ein Raster aus **vier gleich großen Feature-Karten** (`.feature-card`). Jede Karte enthält ein orangefarbenes Icon, eine Überschrift (`.h4`) und einen Beschreibungstext. Beim Überfahren hebt sich die Karte an und erhält einen orangefarbenen Rand.

### 3.5 Showcase-Bereich

Ein großer, abgerundeter Block mit zwei Spalten: Text mit Metadaten-Pills (`.pill`) und Überschrift auf der einen, zwei grafische „Screenshots" (`.screen`) auf der anderen Seite. Die Bildflächen sind CSS-Platzhalter mit Verlaufsfarben – **keine echten Produktbilder**.

### 3.6 Produktkatalog mit Filterleiste

- **Seitenkopf** (`.page-hero`) mit Überschrift und Einleitungstext.
- **Toolbar** (`.toolbar`): ein Suchfeld mit Lupensymbol sowie **vier Auswahlfelder** (`.toolbar select`) nebeneinander.
- **Produktraster** (`.products-grid`, 3 Spalten am Desktop). Jede Produktkarte (`.product-card`) zeigt:
  - Logo-Kachel mit Anfangsbuchstabe,
  - Produktname und Untertitel,
  - Kurzbeschreibung,
  - mehrere Schlagwörter (`.tag`, teils orange hervorgehoben),
  - Fußzeile mit Versionsangabe (`.ver`).
- **Leerzustand** (`.empty`): erscheint, wenn keine Treffer angezeigt werden – mit Icon und Hinweistext.

> **Im Quellcode nicht eindeutig erkennbar:** Die konkreten Namen der vier Filterkategorien sowie die zugehörigen Werte. Die Auswahlfelder existieren, ihre Beschriftung ist im Auszug nicht enthalten.

### 3.7 Produktdetailbereich

Der CSS-Code enthält ausdrücklich Stile für einen Produktdetailbereich (`/* Product Detail */ .produ…`, abgeschnitten). Ebenso sind im CSS-Bereich Stile für **Versionen**, **Changelog** und **Analytics** angelegt (im Titel und in der Meta-Beschreibung genannt). Der genaue Aufbau dieser Abschnitte ist im gekürzten Auszug **nicht eindeutig erkennbar**.

### 3.8 Fußbereich

Vier Spalten: eine breitere Intro-Spalte sowie drei Link-Spalten mit Überschriften (`h5`) und Linklisten. Darunter eine Fußzeile mit Copyright-Hinweis und weiteren Angaben. Alle Footer-Links sind im Quellcode als `<a>` mit `cursor: pointer` angelegt – **ob sie echte Ziele oder Platzhalter sind, ist nicht eindeutig erkennbar**.

---

## 4. Bedienung Schritt für Schritt

### 4.1 Hell/Dunkel-Modus wechseln

1. Oben rechts in der Kopfzeile das **Umschalt-Symbol** anklicken.
2. Die Seite wechselt sofort Farbschema (Hintergrund, Text, Karten, Rahmen) über das Attribut `data-theme="dark"`.
3. Beim Wechsel sind kurze Farbübergänge (ca. 280 ms) sichtbar.

**Anmerkung:** Ob die gewählte Einstellung dauerhaft gespeichert wird (z. B. im `localStorage`), ist **im Quellcode nicht eindeutig erkennbar**, da der JavaScript-Teil nicht vorliegt. Nach einem Neuladen der Seite kann der Modus daher auf die Standardeinstellung zurückfallen.

### 4.2 Mobile Navigation öffnen

1. Bei schmaler Bildschirmbreite auf den **Drei-Strich-Button** (oben rechts) klicken.
2. Das Menü fährt von oben über den Seiteninhalt ein.
3. Ein Eintrag antippen, um zum jeweiligen Bereich zu springen.
4. Zum Schließen erneut den Drei-Strich-Button antippen (das Schließen über einen Klick auf einen Menüeintrag ist **nicht eindeutig erkennbar**).

### 4.3 Produkte suchen und filtern

1. In der Filterleiste das **Suchfeld** (Lupensymbol links) anklicken.
2. Product- oder Projektnamen eingeben – die Liste passt sich bei Eingabe an.
3. Bei Bedarf zusätzlich die **vier Auswahlfelder** nutzen (Plattform, Kategorie, Lizenz o. Ä. – genaue Bedeutung nicht belegt).
4. Ergebnis: Die Produktkarten im Raster werden neu gefiltert.
5. Passen keine Produkte, erscheint der Leerzustand mit Hinweistext.
6. Zurücksetzen: Textfeld leeren bzw. Auswahlfelder auf den Standardwert setzen.

### 4.4 Produktdetails öffnen

1. Eine beliebige **Produktkarte** anklicken.
2. Die Detailansicht des Produkts wird geöffnet.

Im Quellcode sind dafür Styles für Versionsliste, Changelog und Analytics vorgesehen. **Welche Bedienelemente dort konkret verfügbar sind (z. B. Download-Button, Versionsauswahl), ist im gekürzten Quellcode nicht eindeutig erkennbar.**

### 4.5 Theme und Layout anpassen

- Alle Texte, Farben, Radien und Abstände sind als CSS-Variablen (`:root`) definiert und können zentral angepasst werden.
- Der Seiteninhalt ist auf eine maximale Containerbreite von 1200 px begrenzt.

---

## 5. Eingaben und Ausgaben

| Element | Eingabe | Ausgabe / Wirkung |
|---|---|---|
| Suchfeld | Freitext (Produktname, Stichwort) | Gefilterte Produktkarten; bei null Treffern Leerzustand |
| 4 Auswahlfelder | Auswahl eines Listeneintrags | Eingrenzung der Produktliste |
| Theme-Umschalter | Klick | Umschaltung hell ↔ dunkel |
| Mobile-Menü-Button | Klick | Ein-/Ausklappen der Navigation |
| Produktkarte | Klick | Navigation zur Produktdetailseite |
| Footer-Links | Klick | Navigation (Ziel im Auszug nicht belegt) |

**Es gibt im sichtbaren Code keine Formularfelder für E-Mail, Login, Kommentare oder Suche nach Nutzernamen.** Es sind keine Benutzerdaten-Eingaben vorgesehen.

---

## 6. Typische Probleme und Fehlerbehebung

### 6.1 Seite lädt unvollständig oder ungestaltet

- **Ursache:** Blockierte externe Ressourcen (Google Fonts, GitHub-Raw für das Logo).
- **Behebung:** Internetverbindung prüfen, VPN/Ad-Blocker/Firewall testweise deaktivieren, Seite neu laden (`Strg`/`Cmd` + `F5` für eine vollständige Neuladung).

### 6.2 Logo-Bild fehlt

- **Ursache:** Das Favicon- bzw. Logo-Bild wird von einem externen GitHub-Raw-Pfad geladen; der Pfad ist aus dem Auszug nicht vollständig nachvollziehbar.
- **Behebung:** Der Ort des Logos liegt außerhalb des gezeigten Codes. Bitte die aktuelle Logo-URL prüfen oder die Datei lokal einbinden.

### 6.3 Mobile-Menü öffnet nicht

- **Ursache:** JavaScript ist deaktiviert oder die Seite ist auf Desktop-Breite geöffnet (der Button wird per CSS nur unterhalb eines Breakpoints angezeigt).
- **Behebung:** JavaScript aktivieren; Fenster verbreitern verkleinern bzw. Gerät drehen; Seite neu laden.

### 6.4 Suche oder Filter scheinen nicht zu wirken

- **Ursache:** Die Filterlogik ist JavaScript; sie ist im vorliegenden Auszug nicht sichtbar. Zudem kann der Browser veraltete Skript-Dateien aus dem Cache laden.
- **Behebung:** Seite vollständig neu laden, alternativ im privaten Fenster testen. Wenn das Problem bleibt, ist die Filterfunktion zu prüfen (der Quellcode-Auszug endet vor dem JavaScript-Teil).

### 6.5 Dunkelmodus wird nach dem Neuladen zurückgesetzt

- **Ursache:** Eine Speicherung der Einstellung ist **nicht eindeutig erkennbar**.
- **Behebung:** Persistenz ergänzen (z. B. `localStorage` mit `data-theme`) oder die Voreinstellung per `prefers-color-scheme` an das System angleichen.

### 6.6 Darstellung auf sehr kleinen Bildschirmen

- **Ursache:** Raster (4-spaltige Features, 3-spaltige Produkte) sind per CSS auf kleinere Spalten umgebrochen; die Rasterung ist im Auszug nur teilweise sichtbar.
- **Behebung:** Seite in einem normalen Browserfenster (nicht in der Entwicklerwerkzeug-Vorschau) prüfen; Zoom auf 100 % stellen.

### 6.7 Buttons oder Links führen ins Leere

- **Ursache:** Viele Links (z. B. Footer-Einträge) sind im Code ohne eindeutig hinterlegtes Ziel angelegt.
- **Behebung:** Die `href`-Werte bzw. Klickhandler im JavaScript ergänzen; im Auszug ist nicht erkennbar, ob Ziele hinterlegt sind.

---

## 7. Datenschutz und Berechtigungen

- **Bestätigt:** Es gibt keine Anmeldung, keine Nutzerkonten, keine Sessions und keine Formulare, die personenbezogene Daten an einen Server senden. Die Seite arbeitet vollständig im Browser.
- **Bestätigt:** Es werden **keine Cookies** gesetzt (kein entsprechender Code erkennbar).
- **Bestätigt:** Externe Kontaktpunkte: Google Fonts (Schriftarten) und ein GitHub-Raw-Pfad (Logo/Favicon). Beim Aufruf dieser Ressourcen wird die übliche Verbindungsinformation an die jeweiligen Anbieter übermittelt
