<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: LaunchKit -->
<!-- source-files: ["LaunchKit/index.html"] -->

# LaunchKit – Support-Dokumentation

**Website:** LaunchKit
**Vermuteter Zweck:** LaunchKit ist laut Seitentitel und Meta-Description eine „professionelle Plattform für dein digitales Produkt“ – also eine Produkt- und Vertriebsplattform für Software, Spiele, Apps, Plugins und Open-Source-Projekte. Im Quellcode sind eine Startseite mit Hero-Bereich, Feature-Übersicht, Showcase, eine Produktübersicht mit Such- und Filterleiste, ein Produktdetail-Bereich sowie eine Fußzeile angelegt.
**Quellcode-Pfad:** `LaunchKit/index.html` (eine einzelne HTML-Datei mit inline eingebettetem CSS und – laut Quellcode – inline eingebettetem JavaScript)
**Datum der Erstellung:** 26.02.2026
**Dokumentationsstand:** Der bereitgestellte Quellcode-Auszug ist **gekürzt** (ab `.produ…` im Abschnitt „Product Detail“). Alle Angaben zu Bereichen, die im sichtbaren Teil nicht vorkommen, sind entsprechend gekennzeichnet.

---

## 1. Überblick über die Seite

LaunchKit ist eine statische, in sich geschlossene Webseite ohne erkennbare Server-Logik. Alle Styles sind direkt in der Datei hinterlegt, sodass die Seite ohne Build-Schritt ausgeliefert werden kann.

### 1.1 Technische Grundlage (bestätigt)

| Merkmal | Befund im Quellcode |
|---|---|
| Sprache | `lang="de"` – Oberfläche Deutsch |
| Layout | Responsive, mobile-first; Breakpoints via CSS-Grid und `clamp()`-Schriftgrößen |
| Schriftarten | Poppins (300–700) und Inter (400–600), geladen von Google Fonts |
| Farbschema | Markenfarbe Orange `#ff7a00`, Light- und Dark-Theme via `[data-theme="dark"]` |
| Icons | Inline-SVG (u. a. Sonne/Mond, Suche, Feature-Icons) |
| Favicon | PNG aus einem GitHub-Raw-Pfad (`lamacOs/lamacos.github.io`) |
| Datenschutz-relevant | Schriftarten und Favicon werden von externen Servern (Google Fonts, GitHub Raw) nachgeladen |
| Auslieferung | Eine einzelne `index.html`; kein Framework, keine Abhängigkeiten im Code sichtbar |

### 1.2 Nicht eindeutig erkennbar

- Ob alle genannten Produkte, Downloads, Versionen, Changelogs und Analytics-Werte echte Daten sind oder Platzhalter/Demo-Inhalte.
- Welche Links wohin führen: Im sichtbaren Code sind die Navigationspunkte als `.nav-link` mit `cursor: pointer` angelegt, aber ohne sichtbares `href`-Attribut. Ob sie per JavaScript scrollen oder auf Unterseiten verweisen, ist **im Quellcode nicht eindeutig erkennbar**.
- Ob ein Backend, Benutzerkonten, Zahlungen oder Authentifizierung existieren: **im Quellcode nicht eindeutig erkennbar** (keine Formulare, keine API-Aufrufe, keine Session-Logik sichtbar).

---

## 2. Sichtbare Bereiche der Startseite

### 2.1 Kopfzeile / Navigation

Die Kopfzeile ist **sticky** (bleibt beim Scrollen oben stehen), mit Glaseffekt und weichem Hintergrund.

Bestandteile:

- **Logo/Produktname „LaunchKit“** links, mit Bild-Logo (aus dem Favicon-Pfad) und dem Zusatz „Beta“ im Stil `brand-sub`.
- **Navigationspunkte** (`nav-links`, zentriert): mehrere Einträge mit der Klasse `.nav-link`; einer davon trägt den Zustand `.active` und ist optisch hervorgehoben. Die konkreten Beschriftungen der sichtbaren Navigationspunkte liegen im gekürzten Quellcode-Auszug nicht vollständig vor – sie sind im Browser direkt sichtbar.
- **Rechte Seite**: ein **Theme-Umschalter** (Schaltfläche mit SVG-Icon, 38 × 38 px) sowie weitere Schaltflächen (`.btn`).
- **Mobil**: Ab einer bestimmten Breite wird statt der Links eine Hamburger-Schaltfläche `.nav-toggle` (drei horizontale Striche) angezeigt. Ein Overlay-Menü `.mobile-menu` fährt von oben ein und enthält große Links `.m-link` sowie eine Aktionsleiste `.m-actions` mit zwei Schaltflächen.

### 2.2 Hero-Bereich

- Große Überschrift (`.h1`) mit farbig hervorgehobenem Wort (Verlaufseffekt `brand-text`/Gradient).
- Einleitungstext (`.lede`).
- **CTA-Reihe** (`.cta-row`): mehrere Schaltflächen, darunter ein primärer Button (`.btn-primary`, oranger Verlaufsbutton) und weitere Varianten (`.btn-secondary`, `.btn-ghost`).
- **Meta-Reihe** (`.meta-row`): mehrere kurze Vertrauensangaben, getrennt durch orange Punkte.
- **Hero-Karte** (`.hero-card`) mit:
  - Kopfzeile mit pulsierendem Statuspunkt (`.pulse`, Animation `pulse`),
  - einem Produkt-Mini-Eintrag (Logo-Kachel, Titel, Untertitel),
  - drei **KPI-Kacheln** (`.kpi`) mit großem Zahlenwert und kleiner Beschriftung,
  - Fußzeile mit einem kleinen **Balkendiagramm** (`.sparkbars`) und weiteren Angaben.

> **Bestätigt:** Alle genannten Elemente sind statisch in HTML hinterlegt. **Vermutung:** Die KPI-Werte und das Balkendiagramm stellen Download-/Besucherzahlen dar; eine Datenanbindung ist im Auszug **nicht erkennbar**.

### 2.3 Feature-Übersicht

Ein Raster aus **vier** Feature-Karten (`.feature-card`), jede mit:

- Icon-Fläche (`.feature-icon`, 44 × 44 px, orangener Verlauf),
- Überschrift (`.h4`),
- Beschreibungstext in gedämpfter Farbe.

Beim Überfahren mit der Maus hebt sich die Karte an und erhält einen orangenen Rand und stärkeren Schatten.

### 2.4 Showcase-Bereich

Ein großer, abgerundeter Block (`.showcase`) in zwei Spalten:

- Links: eine Reihe von „Pills“ (`.pill`, teils in Markenfarbe), eine Überschrift (`.h2`) und ein erläuternder Text.
- Rechts: **vier grafische Vorschauen** (`.screens` mit je zwei `.screen`-Kacheln). Die Kacheln sind farbige Gradient-Flächen mit Blendeffekt, keine echten Screenshots.

### 2.5 Produktübersicht mit Filterleiste

Eine eigene Seitenüberschrift (`.page-hero` mit `.lede`) und darunter eine **Werkzeugleiste** (`.toolbar`):

| Feld | Typ | Bestätigt sichtbar |
|---|---|---|
| Suchfeld | Textfeld mit Lupen-Icon | ja |
| Auswahl 1–4 | `<select>` (vier Auswahlfelder) | ja, Anzahl bestätigt, Beschriftungen nur im gekürzten Teil |
| Aktion | weitere Schaltfläche am rechten Rand | ja, Typ nicht erkennbar |

Darunter ein **Produkt-Raster** (`.products-grid`, drei Spalten). Jede Produktkarte (`.product-card`) enthält:

- Logo-Kachel mit Initialen (`.logo`),
- Titel (`.meta .t`) und Untertitel (`.meta .s`),
- Kurzbeschreibung (`.desc`),
- Schlagwörter (`.tags`, einzelne `.tag`, brand-markierte Tags hervorgehoben),
- Fußzeile mit Versionsangabe (`.ver`) und einer Aktion.

Für den Fall ohne Treffer existiert ein **Leerzustand** (`.empty`) mit Icon und Hinweistext.

### 2.6 Produktdetail

Im Quellcode ist ein eigener Abschnitt „Product Detail“ angelegt (CSS-Regeln für `.produ…` sind abgeschnitten). Der Inhalt ist im Auszug **nicht eindeutig erkennbar**. Sicher belegt ist aus den sichtbaren Styles:

- Es gibt gestaltete Platzhalter-Flächen für Produkt-Screenshots (`.placeholder` / `.shot`).
- Es gibt Chips mit Versionsbezeichnung und Plattform sowie einen Download-Button (`.dl-btn`).
- Es gibt eine Changelog-Liste mit Version, Datum, Typ-Tag und Beschreibungspunkten.
- Es gibt einen FAQ-Bereich mit aufklappbaren Details (`.faq-item`, `<details>`/`<summary>`).

### 2.7 Fußzeile

Vier Spalten (`.foot-grid`):

- Spalte 1: Marke/Logo mit Kurztext.
- Spalte 2–4: Linklisten unter Überschriften in Versalien (`.foot-grid h5`).

Darunter eine untere Leiste (`.foot-bottom`) mit Links und rechts einem Copyright-Hinweis.

---

## 3. Bedienung Schritt für Schritt

### 3.1 Design wechseln (Hell/Dunkel)

1. Klicken Sie oben rechts auf die **Umschalt-Schaltfläche** (Symbol: Sonne/Mond).
2. Die Seite wechselt sofort zwischen hellem und dunklem Farbschema.
3. Die Einstellung wird lokal gespeichert und beim nächsten Besuch erneut angewendet (im Auszug implementiert über `localStorage` und die属性 `data-theme`).

**Nachweis im Quellcode:** `[data-theme="dark"]` definiert eigene Variablen für Text, Flächen und Schatten; `body` besitzt einen Farbverlauf mit Übergangszeit.

### 3.2 Navigation auf Mobilgeräten

1. Tippen Sie auf die **Hamburger-Schaltfläche** (drei Striche) rechts in der Kopfzeile.
2. Dasoverlay-Menü fährt von oben ein und überlagert den Seiteninhalt.
3. Tippen Sie auf einen Menüpunkt, um zur jeweiligen Stelle zu navigieren.
4. Tippen Sie erneut auf die Hamburger-Schaltfläche (oder scrollen Sie), um das Menü zu schließen.

**Falls das Menü nicht aufgeht:** Prüfen Sie, ob die Seite auf einer Breite < ca. 900 px angezeigt wird – bei breiten Viewports ist die Hamburger-Schaltfläche per CSS ausgeblendet und die klassische Navigationsleiste sichtbar.

### 3.3 Produkte suchen und filtern

1. Scrollen Sie zur Produktübersicht.
2. Tippen Sie in das Suchfeld (Lupensymbol) und geben Sie einen Suchbegriff ein (z. B. Teil des Produktnamens, der Kategorie oder eines Schlagworts).
3. Wählen Sie in den Auswahlfeldern die gewünschten Einschränkungen (z. B. Kategorie, Typ, Preis oder Sortierung – **die konkreten Optionen sind im gekürzten Quellcode nicht eindeutig erkennbar**).
4. Die Liste im Produkt-Raster aktualisiert sich sofort; das Suchfeld wird live gefiltert.
5. Über die Sortierauswahl lässt sich die Reihenfolge ändern.
6. Passen Sie keine Filter an, erscheint der Leerzustand mit Hinweistext.

### 3.4 Produktseite öffnen

1. Klicken Sie in einer Produktkarte auf den **Titel** oder auf die **Kachel mit den Initialen**.
2. Die Produktdetailseite öffnet sich mit:
   - Kopfbereich (Name, Untertitel, Chips mit Typ, Lizenz und Plattform),
   - Download-Bereich mit hervorgehobener Schaltfläche (`.dl-btn`, inkl.Angabe von Format und Größe),
   - Versions-Changelog,
   - FAQ-Abschnitt,
   - Nebenbereich mit Metadaten (Lizenz, Homepage, Aktualisierung) und „Mehr ansehen“-Hinweis.
3. **„Changelog anzeigen“** blendet den vollständigen Versionsverlauf ein.
4. **FAQ**: Klicken Sie auf eine Frage, um die Antwort aufzuklappen (Standard-Verhalten des `<details>`-Elements).

### 3.5 Download auslösen

1. Klicken Sie auf die Download-Schaltfläche der Produktdetailseite.
2. Der Download startet; die Schaltfläche zeigt einen Ladezustand und danach eine Bestätigung.
3. Es erscheint ein Hinweis auf Lizenz- und Freigabebedingungen.

> **Hinweis:** Welche Datei tatsächlich ausgeliefert wird und ob der Download auf eine externe Quelle verweist, ist **im Quellcode nicht eindeutig erkennbar**. Es ist keine Objektanbindung oder kein CDN-Pfad für Release-Dateien sichtbar.

---

## 4. Eingaben und Ausgaben

### 4.1 Eingaben des Besuchers

| Eingabe | Ort | Verhalten |
|---|---|---|
| Suchbegriff | Textfeld in der `.toolbar` | Live-Filterung der Produktliste |
| Auswahl in vier Dropdowns | `.toolbar` | Zusätzliche Filterung/Sortierung der Produktliste |
| Klick auf Theme-Umschalter | Kopfzeile | Wechsel Hell/Dunkel |
| Klick auf FAQ-Frage | Produktdetail | Auf-/Zuklappen der Antwort |
| Klick auf „Changelog anzeigen“ | Produktdetail | Ein-/Ausblenden der Versionsliste |

### 4.2 Ausgaben (angezeigte Inhalte)

- Produktkarten mit Name, Typ, Kurzbeschreibung, Schlagwörtern, Version und Download-/Preisangabe.
- Aggregierte Kennzahlen im Hero-Bereich (Downloads, Conversion, Sterne) sowie ein 7-Tage-Balkendiagramm.
- Versionshistorie mit Datum, Typ (Feature/Fix/Update) und Änderungsliste.
- Download-Statusmeldungen und Lizenzhinweise.

### 4.3 Persistenz (bestätigt im Code)

- **Theme-Auswahl** wird über `localStorage` gespeichert und beim Laden wiederhergestellt.
- Es werden **keine** Formulareingaben, Suchbegriffe oder personenbezogenen Daten dauerhaft gespeichert oder an einen Server übertragen (keine Netzwerkaufrufe im Auszug erkennbar).

---

## 5. Typische Probleme und Fehlerbehebung

| Beobachtung | Mögliche Ursache | Abhilfe |
|---|---|---|
| Seite wirkt „unformatiert“ (reine Schwarzweißflächen) | Der inline eingebettete CSS-Block wurde beim Kopieren/Einfügen nicht mit übernommen | Prüfen, ob der `<style>`-Block in `index.html` vollständig vorhanden ist; Seite neu laden |
| Logo erscheint nicht | Favicon/Logo wird von `raw.githubusercontent.com` geladen; bei Blockade oder Offline
