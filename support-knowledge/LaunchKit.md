<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: LaunchKit -->
<!-- source-files: ["LaunchKit/index.html"] -->

# LaunchKit – Support-Dokumentation

**Website:** LaunchKit
**Vermuteter Zweck:** Eine einzelne, zentral gestaltete Website („LaunchKit – Die professionelle Plattform für dein digitales Produkt"), die als Produkt- und Vertriebsseite für digitale Güter wie Software, Spiele, Apps, Plugins und Open-Source-Projekte dient. Laut Seitenbeschreibung sollen Produktseite, Downloads, Versionen, Changelog und Analytics an einem Ort gebündelt sein.
**Quellcode-Pfad:** `LaunchKit/index.html`
**Datum der Erstellung:** 04.02.2026

> **Hinweis zur Quellcode-Lage:** Der bereitgestellte Auszug ist gekürzt; analysiert wurde die vollständige `<head>`-Zone (Meta-Angaben, Design-System als inline CSS) sowie der Beginn des CSS-Blocks. Der eigentliche HTML-Body mit den sichtbaren Texten, Links und Skripten liegt im Auszug **nicht vollständig vor**. Alle unten genannten Inhalte sind daher entweder direkt aus dem Quellcode belegt oder aus CSS-Klassennamen abgeleitet und ausdrücklich als Vermutung bzw. „Im Quellcode nicht eindeutig erkennbar" gekennzeichnet.

---

## 1. Worum es geht

LaunchKit ist eine **statische Weboberfläche** ohne erkennbare serverseitige Logik. Im Auszug findet sich:

- eine vollständige Meta-Beschreibung: *„LaunchKit ist die professionelle Plattform für Software, Spiele, Apps, Plugins und Open-Source-Projekte. Produktseite, Downloads, Versionen, Changelog und Analytics – an einem Ort."* (belegt)
- ein `viewport`-Meta-Tag mit `width=device-width, initial-scale=1` (belegt)
- ein Favicon, das von einem externen GitHub-Raw-Link geladen wird (belegt)
- Google Fonts „Poppins" und „Inter" (belegt)

Es handelt sich um eine **Marketing- und Produktpräsentationsseite**. Ein Warenkorb, ein Login, ein Bezahlvorgang oder ein Adminbereich sind im vorliegenden Auszug **nicht erkennbar**.

---

## 2. Voraussetzungen

| Anforderung | Status |
|---|---|
| Aktueller Browser (Chrome, Edge, Firefox, Safari) | Voraussetzung für Standard-CSS und `backdrop-filter` |
| Internetzugang | Empfohlen – Fonts und Favicon werden extern von `fonts.googleapis.com` bzw. GitHub geladen |
| JavaScript | Im Quellcode-Auszug **kein `<script>`-Block sichtbar**; die Seite funktioniert laut CSS auch ohne JavaScript. Ob Skripte im gekürzten Teil existieren, ist **im Quellcode nicht eindeutig erkennbar** |
| Konto / Anmeldung | **Im Quellcode nicht eindeutig erkennbar** – es sind keine Formulare für Login oder Registrierung sichtbar |
| Lokale Installation | Nicht nötig – eine einzelne HTML-Datei genügt |

---

## 3. Aufbau der Seite

### 3.1 Kopfbereich (Header / Navigation) — belegt

Der Header ist **sticky** (bleibt beim Scrollen oben) und nutzt einen halbtransparenten „Glas"-Effekt (`backdrop-filter: blur(18px)`), der im Dunkelmodus entsprechend angepasst wird.

Bestandteile (aus dem CSS ableitbar):

- **Logo / Marke:** `.brand` mit `.brand-logo` (Bild mit 30 × 30 px, weißer Hintergrund) und `.brand-name`. Zusätzlich sind `.brand-sub` und `.brand-sep` definiert – eine Schreibweise wie „LaunchKit **–** Untertitel" ist also vorgesehen.
- **Navigationslinks:** `.nav-links` mit `.nav-link`-Elementen. Der aktive Eintrag erhält über die Klasse `.active` eine orange Hervorhebung. Die konkreten Linktexte sind im Auszug **nicht sichtbar**.
- **Rechter Bereich:** `.nav-right` mit der **Themenumschaltung** (`.theme-toggle`, 38 × 38 px, Icon-SVG) und weiteren Elementen.
- **Mobile Navigation:** `.nav-toggle` (Burger-Symbol aus drei Balken) und `.mobile-menu`, das per `.open` von oben eingefahren wird. Sie enthält `.m-link`-Einträge sowie `.m-actions` (zwei Schaltflächen nebeneinander).

**Bekannte Probleme und Abhilfe**

| Problem | Abhilfe |
|---|---|
| Auf schmalen Displays sind die Desktop-Links nicht sichtbar | Das Burger-Symbol `.nav-toggle` öffnet das Menü; alternativ Browserfenster verbreitern |
| Menü bleibt nach Auswahl offen | Seite neu laden bzw. `Esc`/Klick außerhalb – ob ein Outside-Click-Handler existiert, ist **nicht eindeutig erkennbar** |
| Sticky-Header überdeckt Inhalte beim Sprung zu Ankern | Abschnitt manuell etwas nach oben scrollen; ein Offset für Sprungmarken ist im CSS nicht definiert |

### 3.2 Hero-Bereich — Struktur belegt, Texte nur teilweise

- `.hero` mit `.hero-grid` (zweispaltig: links Text, rechts `.hero-card`).
- Überschrift `.h1` mit einem farbig hervorgehobenen Textanteil (`.accent`, Farbverlauf Orange).
- `.lede` als Einleitungstext.
- `.cta-row` mit **zwei Schaltflächen nebeneinander** (`.btn-primary` = orange Hauptaktion, `.btn-secondary` = helle Fläche). Die Beschriftungen sind im Auszug nicht sichtbar.
- `.meta-row` mit mehreren kurzen Angaben, getrennt durch orange Punkte (`.dot`) – typisch für Vertrauenshinweise.
- **Vorschaukarte** `.hero-card`:
  - Kopfzeile `.hc-top` mit pulsierendem Statuspunkt `.pulse` (Dauer-Animation, kein Ladeindikator im Sinn einer Datenabfrage).
  - `.hc-body` mit `.mini-row` (Logo-Kachel, Titel `.t` und Untertitel `.s`) sowie drei Kennzahlen-Kacheln `.kpi` (Wert `.v`, Beschriftung `.l`).
  - Fußzeile `.hc-foot` mit `.sparkbars` (statische Balkengrafik) – die Werte sind **nicht** angebundene Platzhalter, da kein Datenzugriff erkennbar ist.

### 3.3 Feature-Bereich — Struktur belegt

`.features-grid` mit **vier gleich breiten Karten** (`grid-template-columns: repeat(4, 1fr)`). Jede `.feature-card` enthält:

- ein `.feature-icon` mit eingebettetem SVG (44 × 44 px, orangefarbene Fläche),
- eine Überschrift `.h4`,
- einen Beschreibungstext in `.muted`.

Beim Zeigen der Karte wird sie angehoben und erhält einen orangefarbenen Rand.

### 3.4 Showcase-Bereich — Struktur belegt

`.showcase` als große Karte mit zwei Spalten:

- links: `.meta-strip` mit mehreren `.pill`-Badges (`.pill.brand` = hervorgehoben), Überschrift `.h2`,
- rechts: `.screens` – **vier quadratisch angelegte Bildflächen** im 16:10-Verhältnis, davon eine als `.screen.alt` in dunkler Variante.

Die Bildflächen sind CSS-Verläufe (kein echtes Foto). Sie dienen der Illustration, nicht der Informationsvermittlung.

### 3.5 Seiten-„Hero" für Unterseiten — Struktur belegt

`.page-hero` mit `.lede` dient als Einstiegsbereich einer Unterseite (z. B. Produktverzeichnis oder Detailseite).

### 3.6 Produktverzeichnis mit Filterleiste — Struktur belegt

`.toolbar` ist ein Filterbereich in einem Raster (`1.2fr` für die Suche, danach vier gleiche Spalten, dann eine Aktionsspalte):

1. **Suchfeld** `.search` mit Lupensymbol und transparentem Eingabefeld,
2. bis zu **vier weitere Felder** (im CSS als `select` gestaltet – also Auswahlfelder),
3. eine Schaltfläche am rechten Rand.

- `.products-grid`: **drei Spalten**, Karten mit `.logo` ( quadratische Kachel mit Anfangsbuchstabe), Titel `.t`, Untertitel `.s`, Beschreibung `.desc`, Tag-Liste `.tags` (`.tag.brand` hervorgehoben) sowie Fußzeile mit Version `.ver`.
- `.empty`: gestrichelter Platzhalter für den Fall „keine Treffer", mit Icon und Text.

Die konkreten Feldbezeichnungen (z. B. „Kategorie", „Plattform", „Lizenz") sind im Auszug **nicht sichtbar**.

### 3.7 Produktdetail — nur angedeutet

Im CSS beginnt ein Block mit dem Kommentar `/* Product Detail */` (`.produ…`), der abgeschnitten ist. Es ist daher **nicht eindeutig erkennbar**, welche Elemente die Detailseite tatsächlich zeigt.

### 3.8 Fußbereich — Struktur belegt

- `.foot-grid`: vier Spalten (1,5fr + 3 × 1fr). Jede Spalte hat eine Überschrift (`h5`, klein, gesperrt) und eine Linkliste.
- `.foot-bottom`: Trennlinie, links und rechts je ein Text (typisch: Copyright links, Datenschutz-/Impressum-Angaben rechts). Die konkreten Texte sind im Auszug nicht sichtbar.

---

## 4. Bedienung Schritt für Schritt

### 4.1 Erste Orientierung

1. Seite im Browser öffnen. Der Header bleibt beim Scrollen sichtbar.
2. Lesen Sie die Hero-Überschrift und die darunterliegende Einleitung (`.lede`).
3. Über die beiden Schaltflächen in `.cta-row` starten Sie die wichtigste Aktion (orange) bzw. eine Alternative (hell).

### 4.2 Produkte finden und filtern

1. Scrollen Sie zur Verzeichnisseite (Seiten-„Hero" + `.toolbar`).
2. Tippen Sie einen Suchbegriff in das Suchfeld links. Die `.toolbar`-Regeln zeigen ein eigenes Rahmen-Design für Eingabe und Auswahlfelder; bei Fokus wechselt der Rand in die Markenfarbe Orange.
3. Nutzen Sie die bis zu vier Auswahlfelder, um die Liste weiter einzugrenzen.
4. Klicken Sie auf eine `.product-card`. Sie öffnet die Detailansicht (URL des Ziels **im Auszug nicht sichtbar**).
5. Falls nichts erscheint, greift `.empty` mit einem Hinweis, dass keine Treffer vorliegen.

> Die tatsächliche Filterlogik (Suchalgorithmus, welche Felder welche Optionen enthalten) ist **im Quellcode nicht eindeutig erkennbar**, da kein JavaScript-Auszug vorliegt.

### 4.3 Helles/dunkles Design wechseln

1. Klicken Sie im Kopfbereich auf das Symbol rechts (`.theme-toggle`, 38 × 38 px, beim Überfahren dreht es sich um 15°).
2. Die Seite wechselt zwischen dem hellen Farbschema (`--bg: #f7f7f8`, `--ink: #0d0f12`) und dem dunklen Schema (`--bg: #0b0c0e`, `--ink: #f3f4f6`).
3. Der Wechsel ist weich animiert (280 ms) und betrifft Hintergrund, Text, Karten, Schatten und Linien.

Ob die Einstellung dauerhaft gespeichert wird (z. B. `localStorage`), ist **im Quellcode nicht eindeutig erkennbar**.

### 4.4 Mobile Navigation

1. Klicken Sie auf das Drei-Balken-Symbol (`.nav-toggle`), das nur auf schmalen Bildschirmen sichtbar ist.
2. Das `.mobile-menu` fährt von oben über den Seiteninhalt ein (`.open`).
3. Tippen Sie einen Eintrag (`.m-link`) an; unten stehen zwei Aktionsschaltflächen (`.m-actions`).

---

## 5. Gestaltung und Technik

### 5.1 Farb- und Gestaltungswerte (belegt)

- **Markenfarbe:** `#ff7a00` (Orange), `--brand-deep: #d96300`, `--brand-soft: #ffb86b`, `--accent-warm: #ff5a1f`.
- **Hintergrund hell:** `#f7f7f8`, Karten `#ffffff`; **dunkel:** `#0b0c0e` / `#111317`.
- **Schriften:** Poppins (300–700) und Inter (400–600), Rückfall auf Systemschriften.
- **Radien:** 10 px (klein) bis 28 px (sehr groß).
- **Maximale Inhaltsbreite:** 1200 px mit 24 px Innenabstand.

### 5.2 Bewegung

- Kurze Übergänge: 160 ms (Hover), 280 ms (Farbwechsel), 520 ms (langsam).
- `scroll-behavior: smooth` – Sprungmarken scrollen weich.
- `prefers-reduced-motion` wird **nicht** ausdrücklich berücksichtigt; bei Empfindlichkeit gegenüber Animationen ggf. in den Browser-Einstellungen reduzieren.

### 5.3 Responsives Verhalten

- Hero: 2 Spalten → 1 Spalte bei schmalen Viewports.
- Feature-Raster: 4 → fewer Spalten; Produkt-Raster: 3 → fewer Spalten.
- Footer: 4 Spalten → gestapelt.
- Ab 900 px Breite ist die Desktop-Navigation aktiv, darunter das Burger-Menü.

---

## 6. Datenschutz, Berechtigungen und Rechtehinweise

- **Keine Formulare für personenbezogene Daten sind im Auszug sichtbar.** Es gibt keine Felder für Namen, E-Mail oder Zahlungsdaten.
- **Externe Ressourcen:** Beim Laden der Seite werden Anfragen an `fonts.googleapis.com`/`fonts.gstatic.com` (Schriften) und an `raw.githubusercontent.com` (Favicon) gesendet. Damit ist eine Verbindung zu Google bzw. GitHub erforderlich.
- **Externe Schriftarten** können technisch Rückschlüsse auf den Browser zulassen; die Weitergabe von IP-Adressen an Dritte kann nicht ausgeschlossen werden. Für Nutzer in der EU ist ein Hinweis auf eine datenschutzfreundliche Einbindung (z. B. lokales Hosting der Schriften) sinnvoll.
- **Keine Analytics-Funktion im Browser ist belegt.** Der Text „Analytics" im Meta-Tag ist Marketingtext; eine Zählung oder ein Tracking-Skript ist im Auszug **nicht erkennbar**.
- **Keine Berechtigungen, Rollen oder Benutzerkonten** sind im Quellcode angelegt.
-
