<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: LaunchKit -->
<!-- source-files: ["LaunchKit/index.html"] -->

# LaunchKit – Support-Dokumentation

**Website:** LaunchKit
**Vermuteter Zweck:** Produkt- und Marketing-Website für eine („vermutete“)-Plattform, über die digitale Produkte wie Software, Spiele, Apps, Plugins und Open-Source-Projekte veröffentlicht, heruntergeladen und versioniert werden können. Die Seite selbst wirkt wie eine **statische Marketing- und Produkt-Katalogseite** (Startseite, Produktübersicht, Produktdetail, Changelog, Analytics-Zugang).
**Quellcode-Pfad:** `LaunchKit` (Single-Page-Datei `LaunchKit/index.html`, inlinedes CSS/CSS-Designsystem)
**Datum der Erstellung dieser Dokumentation:** 01.02.2025

> **Hinweis zur Quellcode-Basis:** Der Auszug der Datei `LaunchKit/index.html` ist gekürzt und endet mitten im Abschnitt „Produkt Detail“. Alle Aussagen unten beziehen sich ausschließlich auf den tatsächlich sichtbaren Code. Funktionen, die im Quellcode nicht eindeutig erkennbar sind, sind ausdrücklich als solche gekennzeichnet.

---

## 1. Was ist LaunchKit?

Laut `<title>` und `<meta name="description">` ist LaunchKit **„Die professionelle Plattform für dein digitales Produkt“** und wird beschrieben als Ort für:

- Produktseite
- Downloads
- Versionen
- Changelog
- Analytics

Die Seitenbeschreibung nennt als Zielgruppen-Kategorien: **Software, Spiele, Apps, Plugins und Open-Source-Projekte**.

Der sichtbare Code ist eine **rein statische Seite ohne erkennbare Server-Anbindung**: Es gibt keine Formulare, keine Login-Maske, keine Backend-Aufrufe und keine sichtbaren Eingabefelder, die Daten an einen Server senden. Die einzige Eingabe, die tatsächlich sichtbar ist, ist ein **Suchfeld in einer Toolbar** (siehe Abschnitt 5).

### Bestätigt vs. vermutet

| Aussage | Status |
|---|---|
| Single-Page-Website mit Anchors/Navigation | bestätigt (Sections, `.nav-link`, `.mobile-menu`) |
| Hell/Dunkel-Umschalter vorhanden | **Schalter sichtbar**, Logik nicht im Auszug enthalten → im Quellcode nicht eindeutig erkennbar |
| Produktkatalog mit Filterleiste | bestätigt (`.toolbar`, `.products-grid`, `.product-card`, `.empty`) |
| „Changelog“- und „Analytics“-Bereich | **im gekürzten Auszug nicht sichtbar** – nur aus der Meta-Description bekannt |
| Login, Konto, Nutzerverwaltung | im Quellcode nicht eindeutig erkennbar |
| Serverseitige Speicherung von Produktdaten | im Quellcode nicht eindeutig erkennbar |
| Preise, Tarife, Abo-Modelle | im Quellcode nicht eindeutig erkennbar |

---

## 2. Voraussetzungen

1. **Ein moderner Webbrowser** mit Unterstützung für CSS Custom Properties, Grid, Flexbox, `backdrop-filter` und `position: sticky` (Chrome, Edge, Firefox, Safari in aktuellen Versionen).
2. **JavaScript im Browser aktiviert** – die Seite enthält mehrere UI-Elemente, deren Verhalten über JavaScript gesteuert wird (z. B. Mobilmenü, Light/Dark-Umschalter). Ohne JavaScript bleiben diese Elemente sichtbar, aber funktionslos.
3. **Internetverbindung** für die extern eingebundenen Ressourcen:
   - Google Fonts (`Poppins`, `Inter`)
   - Das Seiten-Icon wird von `raw.githubusercontent.com` geladen (Favicon)
   - Sollte die Schrift nicht geladen werden, wird ersatzweise die Systemschrift verwendet; das Layout bleibt nutzbar.
4. **Keine Anmeldung erforderlich** – im sichtbaren Code gibt es keine Login-, Registrierungs- oder Bezahlansicht.

---

## 3. Aufbau der Seite und sichtbare Bereiche

Die Seite ist vertikal in Sections aufgebaut (`.section`), die über die obere Navigation per Sprungmarken (`#…`) erreicht werden.

### 3.1 Kopfzeile (Header)

- **Logo/Name:** links, mit Logo-Bild in einem abgerundeten Quadrat und dem Text „LaunchKit“ (mit additionalem Zusatz, im Auszug als `.brand-sub` geführt).
- **Hauptnavigation (`.nav-links`):** mittig angeordnete Navigationspunkte. Die sichtbaren Klassennamen zeigen, dass es sich um Sprungmarken zu Seitenabschnitten handelt (`active`-Zustand wird per CSS hervorgehoben). **Die konkreten Beschriftungen der Navigationspunkte sind im gekürzten Auszug nicht sichtbar.**
- **Rechter Bereich (`.nav-right`):**
  - **Theme-Umschalter** (`.theme-toggle`, 38 × 38 px, mit SVG-Icon) – hell/dunkel.
  - Weitere Elemente (`.btn` in `.nav-right`) sind im Auszug vorhanden, ihre Beschriftung ist nicht sichtbar.
- **Mobile Navigation:** Unterhalb der Desktop-Breite wird die Navigation durch den **Hamburger-Button** (`.nav-toggle`) ersetzt. Ein Klick öffnet das `.mobile-menu` (vollflächige Overlay-Fläche unterhalb des Headers) mit `.m-link`-Einträgen und einem Aktionsbereich (`.m-actions`).

### 3.2 Hero-Bereich (Startseite)

Zweispaltig aufgebaut (`.hero-grid`, links Text, rechts Vorschau-Karte `.hero-card`).

**Linke Spalte:**
- Kleine Plakette (`.eyebrow`)
- Große Überschrift `.h1` mit farbig hervorgehobenem Wort (`<span class="accent">`, Verlauf in Orange)
- Einleitungstext `.lede`
- **CTA-Zeile (`.cta-row`):** mehrere Schaltflächen (`.btn-primary` / `.btn-secondary` / `.btn-ghost`), darunter eine große Variante `.btn-lg`. *Die genauen Texte der Schaltflächen sind im Auszug nicht sichtbar.*
- **Meta-Zeile (`.meta-row`):** mehrere kurze Hinweise, getrennt durch orange Punkte (`.dot`), z. B. Formulierungen wie „Kostenlos“, „Keine Anmeldung“. *Die konkreten Texte sind im Auszug nicht sichtbar.*

**Rechte Spalte – Vorschaukarte `.hero-card`:**
- Kopfzeile mit pulsierendem orangen Punkt (`.pulse`, Animation `pulse`, 2 s)
- „Produkt“-Miniatur: Logo-Kachel (`.logo`), Titel (`.meta .t`) und Untertitel (`.meta .s`)
- **Kennzahlenzeile `.kpi-row`:** drei Kacheln (`.kpi`) mit großem Wert (`.v`) und kleiner Beschriftung (`.l`)
- Fußzeile mit einem kleinen Balkendiagramm (`.sparkbars`) und Text

*Wichtig: Diese Karte ist eine statische Vorschau (Mock-up). Sie enthält keine echten Messwerte und keine Bedienelemente.*

### 3.3 Feature-Bereich

- Überschrift `.h2` mit optionalem `.eyebrow` und `.lede`
- Raster aus **vier** gleich breiten Karten (`.features-grid`, `grid-template-columns: repeat(4, 1fr)`)
- Jede Karte (`.feature-card`) enthält: Icon-Kachel (`.feature-icon` mit SVG), Überschrift `.h4` und Beschreibungstext
- Beim Überfahren mit der Maus hebt sich die Karte an und erhält einen orangen Rand

*Die konkreten Feature-Texte sind im Auszug nicht sichtbar.*

### 3.4 Showcase-Bereich

- Große Karte (`.showcase`) mit zwei Spalten
- **Paketleiste (`.meta-strip`):** runde „Pillen“ (`.pill`), davon mindestens eine in Markenfarbe (`.pill.brand`)
- Überschrift `.h2`
- **Screens-Bereich (`.screens`):** 2 × 2 Raster mit vier Bildflächen (`.screen`), die als farbige Verlaufsflächen (`.screen.alt` in dunklen Tönen) dargestellt sind. Sie sind reine Platzhalter – **keine klickbaren Screenshots** im erkennbaren Code.

### 3.5 Seiten-Überschrift (`page-hero`)

Kompakter Bereich, der auf Unterseiten (z. B. Produktübersicht) eine Überschrift (`.h2`) und einen Einleitungstext (`.lede`) zeigt.

### 3.6 Toolbar (Filter- und Suchleiste)

Waagerechte Leiste mit fünf Feldern:
1. **Suchfeld** (`.search` mit Lupensymbol) – Freitextsuche
2. **Auswahlfeld 1**
3. **Auswahlfeld 2**
4. **Auswahlfeld 3**
5. **Auswahlfeld 4**
6. **Aktionsfeld** ganz rechts (vermutlich Sortierung oder „Zurücksetzen“; im Auszug nicht mit Text sichtbar)

Die Felder sind leer bzw. ohne sichtbare Standardauswahl; sie werden per CSS gestaltet, der Fokusrahmen wird orange.

### 3.7 Produktgrid

- Raster aus **drei** Spalten (`.products-grid`)
- Jede `.product-card` zeigt:
  - Logo-Kachel (`.logo`, orange Verlauf, mit Anfangsbuchstabe)
  - Titel (`.meta .t`) und Untertitel (`.meta .s`)
  - Kurzbeschreibung (`.desc`)
  - **Tags** (`.tag`, einer in Markenfarbe `.tag.brand`)
  - Fußzeile mit Version (`.ver`) auf der einen und einer Aktionsangabe auf der anderen Seite
- Beim Überfahren: Anhebung, orangefarbener Rand, orange Verlaufsüberlagerung
- **Leerzustand (`.empty`):** erscheint anstelle des Grids, wenn keine Treffer vorliegen – mit Icon und Text, zentriert

### 3.8 Produkt-Detailbereich

Im Auszug ist nur die CSS-Klasse `.produ…` (abgeschnitten) erkennbar. Es ist daher **nicht eindeutig feststellbar**, welche Detailbereiche (Download-Buttons, Versionsliste, Changelog, Analytics) tatsächlich umgesetzt sind. Die Meta-Description nennt diese Themen, der Codeausschnitt belegt sie jedoch nicht.

### 3.9 Fußzeile

- Vier Spalten (`.foot-grid`): eine breitere Textspalte (`.brand`-Spalte) plus drei Link-Spalten mit Überschriften (`.h5`) und Linklisten (`.foot-grid ul`)
- **Fußzeile unten (`.foot-bottom`):** links Copyright-/Rechtstext, rechts ein weiterer Hinweis, getrennt durch eine Linie
- *Die sichtbaren Linktexte und das Copyright-Jahr sind im Auszug nicht sichtbar.*

---

## 4. Bedienung Schritt für Schritt

### 4.1 Navigation auf dem Desktop

1. Seite öffnen – die Startseite erscheint im Hero-Bereich.
2. Einen Eintrag in der **Hauptnavigation** anklicken → die Seite springt zum passenden Abschnitt (glattes Scrollen, da `scroll-behavior: smooth` gesetzt ist).
3. Der aktuell relevante Navigationspunkt ist orange markiert (`.nav-link.active`).
4. Mit der **Bildlaufleiste** oder den Tasten **Bild auf/Ab**, **Pos1** und **Ende** navigieren.

### 4.2 Navigation auf dem Smartphone

1. Seite aufrufen und nach oben scrollen (die Kopfzeile bleibt sichtbar).
2. Auf den **Hamburger-Button** (drei horizontale Striche) tippen.
3. Das **Mobilmenü** öffnet sich über den Seiteninhalt.
4. Einen Eintrag antippen → Sprung zum Abschnitt; das Menü schließt sich (das Schließen ist im Auszug nicht explizit implementiert – **im Quellcode nicht eindeutig erkennbar**; alternativ über den Browser-Zurück-Button oder Neuladen).
5. Bei Bedarf auf „Abbrechen“/Seitenbereich tippen – **eine sichtbare Schließen-Schaltfläche ist im Auszug nicht erkennbar**.

### 4.3 Hell-/Dunkelmodus

1. Den runden **Umschalter rechts in der Kopfzeile** anklicken.
2. Das Design wechselt zwischen hellem und dunklem Farbschema (`[data-theme="dark"]` setzt alle Farbvariablen um: helle Schrift auf dunklem Grund).
3. **Hinweis:** Ob die Auswahl dauerhaft gespeichert und beim nächsten Besuch wiederhergestellt wird, ist **im Quellcode nicht eindeutig erkennbar** (kein sichtbarer Code für `localStorage` im Auszug).

### 4.4 Produkte suchen und filtern

1. Zum Abschnitt mit der **Toolbar** scrollen.
2. Einen Begriff in das **Suchfeld mit dem Lupensymbol** eingeben.
3. Die vier **Auswahlfelder** nach Bedarf setzen (z. B. Kategorie, Lizenz, Sortierung).
4. Das Ergebnisraster passt sich an; passt kein Produkt, erscheint der **Leerzustand**.

> **Einschränkung:** Ob die Filter direkt im Browser (clientseitig) oder über einen Server laufen, ist **im Quellcode nicht eindeutig erkennbar**. Es ist keine sichtbare Ladeanzeige und keine sichtbare Fehlermeldung vorhanden.

### 4.5 Ein Produkt öffnen

1. Auf eine **Produktkarte** klicken → die Produktdetailseite bzw. der Detailbereich wird geöffnet.
2. Die Karte ist als klickbarer Link aus
