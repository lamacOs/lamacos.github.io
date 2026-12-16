<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: LaunchKit -->
<!-- source-files: ["LaunchKit/index.html"] -->

# LaunchKit – Support-Dokumentation

**Website:** LaunchKit
**Vermuteter Zweck:** LaunchKit ist laut Seitentitel und Meta-Description eine „professionelle Plattform für dein digitales Produkt“ – also eine Produkt- bzw. Projekt-Präsentations- und Verwaltungsseite für Software, Spiele, Apps, Plugins und Open-Source-Projekte. Angeboten werden Produktseiten, Downloads, Versionen, Changelog und Analytics.
**Quellcode-Pfad:** `LaunchKit` (Auszug aus `LaunchKit/index.html`)
**Datum der Erstellung:** [bitte beim Erstellen der Datei eintragen]

> **Hinweis zur Quellcode-Basis:** Der bereitgestellte Auszug von `LaunchKit/index.html` ist gekürzt; CSS und ein Teil des Markups sind sichtbar, das Verhalten steuerndes JavaScript sowie die Inhalte hinter den Links sind **nicht** vollständig einsehbar. Alle Angaben unten sind entsprechend gekennzeichnet: **bestätigt** = direkt im Quellcode vorhanden, **Vermutung** = aus dem Code plausibel ableitbar, **nicht erkennbar** = im Auszug nicht nachweisbar.

---

## 1. Was LaunchKit ist

| Angabe | Inhalt | Status |
|---|---|---|
| Name | LaunchKit | bestätigt (`<title>`, Markenlogo im Header) |
| Zweck | Plattform für digitale Produkte: Produktseite, Downloads, Versionen, Changelog, Analytics | bestätigt (Meta-Description, sichtbarer Text) |
| Technische Basis | Statische HTML-Seite mit eingebettetem CSS in `<style>`, Schriftarten von Google Fonts, Logo als PNG über `raw.githubusercontent.com` | bestätigt |
| Seitenstruktur | Eine einzelne HTML-Datei mit mehreren Abschnitten (Hero, Features, Showcase, Produktliste, Footer) | bestätigt |
| Backend / Datenbank | – | nicht erkennbar (keine Serverlogik im Auszug) |

### Zielgruppe

Besucherinnen und Besucher, die ein digitales Produkt (Software, Spiel, App, Plugin, Open-Source-Projekt) ansehen, herunterladen oder veröffentlichen wollen. Ob Registrierung, Login oder ein Veröffentlichungsformular existieren, ist **im Quellcode nicht eindeutig erkennbar**.

---

## 2. Voraussetzungen

1. Ein aktueller Browser (Desktop, Tablet oder Smartphone). Die Seite verwendet CSS Grid, `clamp()`, `backdrop-filter` und Media-Query-nahe Layouts.
2. Internetverbindung für Schriftarten (`fonts.googleapis.com`) und das Logo (`raw.githubusercontent.com`). Fehlen diese Ressourcen, wird die Seite Ersatzschrift bzw. ein leeres Logo-Feld verwenden.
3. Keine Registrierung, keine Installation und keine Konfiguration erforderlich – **sofern keine Unterseiten oder Formulare existieren**, was im Auszug nicht nachweisbar ist.

---

## 3. Aufbau und sichtbare Bereiche der Seite

### 3.1 Kopfzeile / Navigation (`.site-header`)

- **Logo und Name:** links „LaunchKit“ mit Logobild; daneben sind im Code ein Namens- und ein Trennelement (`brand-name`, `brand-sub`, `brand-sep`) vorgesehen. Der sichtbare Textinhalt dieser Elemente ist im Auszug **nicht eindeutig erkennbar**.
- **Hauptnavigation (`.nav-links`):** mittig angeordnete Einträge mit der CSS-Klasse `nav-link`. Die konkreten Beschriftungen der Links sowie ihre Ziel-URLs sind **im Quellcode nicht eindeutig erkennbar** (der Auszug endet vor dem Markup der Navigationsliste).
- **Rechter Bereich (`.nav-right`):**
  - **Theme-Schalter (`.theme-toggle`):** quadratische Schaltfläche mit einem SVG-Symbol; beim Anklicken wird das Symbol um 15° gedreht. Es existiert ein Dark-Theme unter `[data-theme="dark"]`, das Farben, Schatten und Glas-Effekte umschaltet.
  - Weitere Elemente (z. B. Anmelde- oder Aktionsschaltflächen) sind im Auszug **nicht eindeutig erkennbar**.
- **Mobile Menü:** Unterhalb von 64 px Breite wird ein Hamburger-Symbol (`.nav-toggle`) eingeblendet. Ein Klick schaltet `.mobile-menu` zwischen `translateY(-110%)` (geschlossen) und `translateY(0)` (offen). Das Menü enthält links (`.m-link`) und einen Aktionsbereich (`.m-actions`).

### 3.2 Hero-Bereich (`.hero`)

- Begrüßungs-Chip (`.eyebrow`) – der Textinhalt ist im Auszug nicht vollständig sichtbar.
- **H1-Überschrift:** „LaunchKit“ + farblich hervorgehobener Anteil (`.accent`, orange Verlauf).
- **Einleitungstext** (`.lede`).
- **Schaltflächenreihe (`.cta-row`)** mit primärer und sekundärer Schaltfläche (`.btn-primary`, `.btn-secondary`); die Beschriftungen sind im Auszug **nicht eindeutig erkennbar**.
- **Meta-Zeile (`.meta-row`):** mehrere Kurzangaben, getrennt durch orange Punkte.
- **Vorschaukarte (`.hero-card`):** simuliertes Dashboard mit
  - Kopfzeile und pulsierendem Statuspunkt (`.pulse`, Animation `pulse`),
  - Produktzeile mit Logo-Kachel, Titel und Untertitel,
  - drei KPI-Kacheln (`.kpi`) mit Wert (`.v`) und Bezeichnung (`.l`),
  - Fußzeile mit einer Diagrammleiste (`.sparkbars`) – reines CSS, keine echten Daten.

> Die KPI- und Diagrammwerte sind **statische Platzhalter**. Ob sie aus echten Daten stammen, ist **nicht erkennbar**.

### 3.3 Features-Bereich

Ein Raster aus vier gleich breiten Karten (`.feature-card` im Grid `repeat(4, 1fr)`). Jede Karte enthält ein Icon (`.feature-icon` mit SVG), eine Überschrift (`.h4`) und einen kurzen Text. Die konkreten Texte sind im Auszug **nicht eindeutig erkennbar**. Beim Überfahren hebt sich die Karte an und erhält einen orangefarbenen Rand.

### 3.4 Showcase-Bereich (`.showcase`)

Zweispaltige Sektion: links Überschrift, `.lede` und eine Leiste von „Pills“ (`.pill`, davon eine orange hervorgehoben), rechts vier visuelle „Screenshots“ (`.screen`, eine Variante `.alt` in dunkler Optik). Es handelt sich um gestaltete Platzhalterflächen, nicht um echte Abbildungen.

### 3.5 Produktübersicht / Katalog

- **Seitenkopf (`.page-hero`)** mit Eyebrow, Überschrift und Einleitungstext.
- **Such- und Filterleiste (`.toolbar`):**
  - Suchfeld mit Lupensymbol (`.search`),
  - vier Auswahlfelder (`select`) – die Kategorien bzw. Optionen sind im Auszug **nicht eindeutig erkennbar**,
  - Layout: `1.2fr repeat(4, 1fr) auto`.
- **Produktkarten-Raster (`.products-grid`, 3 Spalten):** jede Karte (`.product-card`) zeigt
  - Logo-Kachel mit Anfangsbuchstabe,
  - Titel und Untertitel,
  - Kurzbeschreibung,
  - Schlagwörter (`.tag`, teils orange als `.tag.brand`),
  - Fußzeile mit Versionsangabe (`.ver`) und einem weiteren Element auf der rechten Seite.
- **Leerzustand (`.empty`):** gestrichelte Box mit Icon und Text – erscheint, wenn die Liste keine Treffer enthält.

### 3.6 Produktdetail-Ansicht

Im Auszug ist nur der CSS-Block `.produ…` (abgeschnitten) sichtbar. Es existiert also mindestens eine eigene Stilgruppe für eine Produktdetailseite. **Welche Elemente, Schaltflächen (z. B. „Download“) oder Anzeigen (Changelog, Versionen, Analytics) tatsächlich dargestellt werden, ist im Quellcode-Auszug nicht eindeutig erkennbar.** Diese Bereiche werden in der Navigation und in der Meta-Description versprochen, aber im vorliegenden Auszug nicht im Detail belegt.

### 3.7 Fußzeile (`.site-footer`)

- Vier Spalten (`1.5fr repeat(3, 1fr)`): erste Spalte mit Markenbereich, drei weitere Spalten mit Überschriften (`h5`) und Linklisten.
- **Fußzeile unten (`.foot-bottom`):** links und rechts je ein Textelement (z. B. Copyright und Rechtshinweis) – die Inhalte sind **nicht eindeutig erkennbar**.
- Die Footer-Links besitzen im CSS `cursor: pointer`, sind aber im Auszug ohne `href` sichtbar – ob sie zu echten Seiten führen, ist **nicht erkennbar**.

---

## 4. Bedienung Schritt für Schritt

### 4.1 Navigation auf dem Desktop

1. Seite öffnen – die Kopfzeile bleibt beim Scrollen oben stehen (`position: sticky`).
2. Einen Eintrag in der Hauptnavigation anklicken – er wird in der Markenfarbe hervorgehoben (`.nav-link.active`).
3. Rechts oben den **Theme-Schalter** anklicken – die Seite wechselt zwischen hellem und dunklem Design. Da keine Persistenz-Logik sichtbar ist, wird die Auswahl beim Neuladen **vermutlich** zurückgesetzt.

### 4.2 Navigation auf dem Smartphone

1. Oben rechts das **Hamburger-Symbol** (`.nav-toggle`) antippen.
2. Das Menü fährt von oben ein; darunter liegen die Links als große Zeilen (`.m-link`).
3. Ein Link antippen oder weiter unten scrollen.
4. Zum Schließen erneut das Symbol antippen (bzw. das Menü verlassen) – ein Overlay zum Schließen ist **im Auszug nicht eindeutig erkennbar**.

### 4.3 Produkte suchen und filtern

1. Zur Produktübersicht blättern (Seitenabschnitt mit der Toolbar).
2. Text in das Suchfeld eingeben – der Filter wirkt bei Eingabe (`input`-Feld).
3. Optional die vier Auswahlfelder (Dropdowns) nutzen.
4. Die Treffer erscheinen als Karten im Raster; wird der Filter angepasst, aktualisiert sich das Raster (**Vermutung**, da die Logik im JavaScript nicht einsehbar ist).
5. Bei null Treffern erscheint die `.empty`-Box.

### 4.4 Produktseite öffnen

1. Eine Produktkarte anklicken (die Karte ist als Verweis mit `text-decoration: none` angelegt).
2. Auf der Detailseite stehen Produktname, Beschreibung, Version sowie laut Seitenversprechen Download, Versionen, Changelog und Analytics zur Verfügung.
   **Nicht erkennbar:** konkrete Schaltflächenbezeichnungen und Download-Abläufe.

---

## 5. Eingaben und Ausgaben

| Element | Eingabe | Ausgabe / Wirkung |
|---|---|---|
| Suchfeld (`.search input`) | Freitext | Filterung der Produktliste |
| 4 Auswahlfelder (`.toolbar select`) | Auswahl eines Listeneintrags | Zusätzliche Eingrenzung der Liste |
| Theme-Schalter | Klick | Wechsel hell ↔ dunkel |
| Mobile-Menü-Symbol | Klick | Menü ein-/ausgeklappt |
| Navigations- und Produktlinks | Klick | Seitenwechsel (Ziel im Auszug nicht erkennbar) |

Es gibt **keine sichtbaren Formularfelder für Kontakt, Registrierung, Login oder Veröffentlichung** – im Auszug ist keine Eingabeabgabe dieser Art vorhanden.

---

## 6. Darstellung und Gestaltung

- **Farben:** Marke Orange (`#ff7a00`), dunkle Töne als Text, helle bzw. dunkle Flächen je nach Thema.
- **Schriften:** „Poppins“ (Überschriften) und „Inter“ (Fließtext), Fallback auf Systemschriften.
- **Layout:** Inhalte in einem Container mit maximal 1200 px Breite.
- **Effekte:** Milchglas-Header mit Weichzeichner, weiche Schatten, orange Verlaufshintergründe, Hover-Anhebung der Karten, pulsierender Statuspunkt in der Hero-Karte.
- **Bewegungen:** Animationen sind auf wenige Millisekunden ausgelegt; `prefers-reduced-motion` wird **nicht** berücksichtigt (im Auszug nicht erkennbar).

---

## 7. Typische Probleme und Fehlerbehebung

| Beobachtung | Mögliche Ursache | Abhilfe |
|---|---|---|
| Logo bleibt leer | Logo wird von `raw.githubusercontent.com` geladen; Netzwerk oder Rate-Limit blockiert den Abruf | Seite neu laden, Verbindung prüfen, Inhaltsblocker/Adblocker für diese Domain temporär deaktivieren |
| Schriftart lädt nicht | Google Fonts nicht erreichbar (Firestore, Proxy, Offline) | Seite funktioniert weiterhin mit Systemschrift; ggf. VPN/Firewall-Regeln prüfen |
| Hamburger-Menü öffnet nicht | JavaScript nicht ausgeführt oder Blockiert | Skripting im Browser erlauben, Werbeblocker/Custom-Script-Blocker prüfen, Seite neu laden |
| Suchfeld filtert nichts | Filterlogik nicht geladen (JS-Fehler) oder keine Übereinstimmung | Schreibweise prüfen, Filter zurücksetzen, Konsole des Browsers auf Fehler prüfen |
| Dropdown zeigt leere Liste | Optionen werden dynamisch befüllt | Neu laden; im Auszug ist nicht erkennbar, woher die Optionen stammen |
| Dunkelmodus bleibt nach Neuladen hell | Keine Speicherung der Auswahl im Code erkenn
