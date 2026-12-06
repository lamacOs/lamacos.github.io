<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: LaunchKit -->
<!-- source-files: ["LaunchKit/index.html"] -->

# LaunchKit – Support-Dokumentation

**Website:** LaunchKit
**Vermuteter Zweck:** LaunchKit ist laut Seitentitel und Meta-Description eine „professionelle Plattform für dein digitales Produkt“ – also eine Produkt- und Distributionsseite für Software, Spiele, Apps, Plugins und Open-Source-Projekte. Sichtbar sind: eine Marketing-Startseite, eine Produktübersicht mit Suche und Filtern, Produktdetail-Ansichten sowie Analytics-/Changelog-Bereiche (letztere sind im vorliegenden Quellcode-Auszug nur teilweise belegt).
**Quellcode-Pfad:** `LaunchKit/index.html` (Einzeldatei-Seite mit inline eingebettetem CSS und – laut Strukturhinweisen – weiteren Assets/Skripten)
**Datum der Erstellung:** *bitte bei Veröffentlichung mit dem tatsächlichen Datum befüllen* (Quellcode-Auszug trägt kein Erstellungsdatum)

> **Hinweis zur Quellcode-Basis:** Der bereitgestellte Auszug ist gekürzt („Datei gekürzt; nur Anfang analysiert“). Die Dokumentation beschreibt daher ausschließlich, was im sichtbaren Code tatsächlich nachweisbar ist. Alle nicht belegbaren Funktionen sind als **„Im Quellcode nicht eindeutig erkennbar“** gekennzeichnet.

---

## 1. Überblick

LaunchKit ist eine statisch wirkende Web-Präsenz mit folgenden im Quellcode belegbaren Bereichen:

| Bereich | Status |
|---|---|
| Kopfzeile mit Navigation | Bestätigt |
| Hell/Dunkel-Umschalter (Theme-Toggle) | Bestätigt |
| Mobile-Menü (Burger-Menü) | Bestätigt |
| Hero-Bereich mit Call-to-Action und Vorschaukarte | Bestätigt |
| Feature-Übersicht (4 Karten) | Bestätigt |
| Showcase-Bereich mit Mockup-Flächen | Bestätigt |
| Produktübersicht mit Suchfeld und Filterleiste | Bestätigt |
| Produktkarten-Grid | Bestätigt |
| Leerzustand („empty“) bei keinen Treffern | Bestätigt |
| Produktdetail-Bereich | Im Quellcode nur angeschnitten |
| Changelog-/Analytics-Bereiche | Im Quellcode nicht eindeutig erkennbar |
| Footer mit vier Spalten | Bestätigt |

---

## 2. Voraussetzungen

* Ein aktueller Browser (Chrome, Firefox, Safari, Edge) mit JavaScript-Funktionen.
* JavaScript ist **nicht zwingend** für das bloße Lesen der Seite erforderlich; für Theme-Umschaltung, mobile Menü und Filterfunktion wird JavaScript benötigt. Die konkrete Implementierung ist im Auszug nicht enthalten.
* Internetverbindung wird benötigt, da Schriftarten (Poppins/Inter) und das Logo über externe Quellen (Google Fonts, GitHub-Raw-Link) geladen werden. Ohne Internet erscheint die Seite mit Ersatzschriften und ggf. fehlendem Logo.
* Die Seite ist responsiv gestaltet (`viewport`-Meta-Tag, Media-Query-nahe Layouts für Grid und Mobilmenü).

---

## 3. Seite für Besucher erklärt – sichtbare Bereiche

### 3.1 Kopfzeile (Header)

* **Links:** Logo in einem abgerundeten Quadrat, daneben der Name „LaunchKit“, ein Trennzeichen und ein grauer Zusatztext (im Code als `.brand-sub` geführt; der konkrete Wortlaut ist im Auszug nicht sichtbar).
* **Mitte:** Navigationslinks als pillenförmige Schaltflächen. Der aktive Eintrag ist farblich hervorgehoben (Klasse `.active`). Welche Beschriftungen die Links tragen, ist im Auszug nicht vollständig sichtbar – belegt sind Anker/Zielbereiche wie Produkte (`#products`), Pricing und Changelog über `.mobile-menu .m-link` und die Nav-Struktur.
* **Rechts:** Theme-Umschalter (Quadrat mit Icon) sowie weitere Schaltflächen (`.btn-secondary` / `.btn-primary`).
* Die Kopfzeile bleibt beim Scrollen oben stehen (`position: sticky`) und nutzt einen Milchglas-Effekt (Blur + halbtransparenter Hintergrund).

### 3.2 Hero-Bereich

* Große Überschrift mit farbig hervorgehobenem Wort (Verlauf von Orange zu Rot-orange).
* Einleitender Text (`.lede`).
* Zwei Schaltflächen in einer Reihe (`.cta-row`), typischerweise „Hauptaktion“ (orange, `.btn-primary`) und „Sekundäraktion“ (`.btn-secondary`).
* Eine Metazeile mit Punkten (z. B. Version, Lizenz, Kategorie).
* Rechts eine Vorschaukarte (`.hero-card`) mit:
  * pulsierendem Statuspunkt,
  * einer Produktzeile (Logo-Kachel, Titel, Untertitel),
  * drei Kennzahlen (`.kpi`: Wert + Beschriftung),
  * einer Fußzeile mit einem kleinen Balkendiagramm (`.sparkbars`).
  * Wichtig: Die Werte in dieser Karte sind **statische Platzhalter/Zahlen ohne erkennbare Datenquelle** – im Quellcode nicht eindeutig erkennbar, ob live aus einem Analytics-Backend.

### 3.3 Feature-Übersicht

Vier gleich breite Karten mit orangefarbenem Icon, Überschrift und Kurzbeschreibung. Die Karten heben sich beim Darüberfahren hervor (leichtes Anheben, orangefarbener Rand). Die konkreten Feature-Texte sind im Auszug nicht lesbar; der Rasteraufbau (4 Spalten) ist bestätigt.

### 3.4 Showcase-Bereich

Zweispaltig aufgebaut: links Text mit Überschrift und einer Reihe von „Pills“ (Metadaten-Chips), rechts vier Flächen (`.screen`), die Mockups von Ansichten darstellen (orange bzw. dunkel). Die Flächen sind rein dekorative Platzhalter – im Quellcode sind keine echten Inhalte hinterlegt.

### 3.5 Produktübersicht / Toolbar

Eine Filterleiste (`.toolbar`) mit:

1. einem Suchfeld (Lupensymbol + Eingabefeld) – links, breiter als die übrigen Felder,
2. vier Auswahlfeldern (`select`) daneben,
3. einem weiteren Element am rechten Ende (im Auszug nicht eindeutig erkennbar, vermutlich eine Zähleranzeige oder Sortierfeld).

> **Nicht eindeutig erkennbar:** Die konkreten Filterkategorien (z. B. Kategorie, Plattform, Lizenz, Sortierung) und ihre Beschriftungen. Der Code enthält nur vier leere Auswahlfelder ohne sichtbare Optionen bzw. Labels im Auszug.

### 3.6 Produktkarten

Jede Karte zeigt:

* eine quadratische Logokachel mit Initialen,
* Titel und Untertitel (z. B. Typ/Version),
* eine Kurzbeschreibung,
* Schlagworte als Tags,
* eine Fußzeile mit Versionsangabe (`.ver`) und einer Aktion (Schaltfläche/Link).

Die Karten sind anklickbar (`.product-card` mit `cursor: pointer`), reagieren auf Hover und öffnen laut Code-Struktur die Produktdetailseite.

### 3.7 Leerzustand

Erscheint, wenn keine Produkte den Filtern entsprechen: gestrichelter Rahmen, Such-Icon, Hinweistext. Der genaue Wortlaut ist im Auszug nicht lesbar.

### 3.8 Produktdetail (teilweise belegt)

Im Quellcode ist der Abschnitt `.produ…` (Produktdetail) nur im CSS-/Markup-Anfang vorhanden. Bestätigt sind dort typische Bestandteile wie Produkt-Metadaten, Versions-/Changelog-Liste und Download-Bereich – die konkreten Bedienelemente sind im gekürzten Auszug **nicht eindeutig erkennbar**.

### 3.9 Footer

Vier Spalten: eine breitere Einführungsspalte sowie drei Link-Spalten mit Überschriften (im Code als `h5`, klein gesetzt, Versalien). Darunter eine Trennlinie mit Copyright-/Hinweistext links und einem Text rechts. Die genauen Linkziele sind im Auszug nicht sichtbar.

---

## 4. Bedienung Schritt für Schritt

### 4.1 Navigation

1. Seite öffnen.
2. In der Kopfzeile die gewünschte Navigation auswählen. Die Links führen zu den相应enden Seitenbereichen (Scrollziel per Anker).
3. Beim Scrollen bleibt die Kopfzeile sichtbar; der aktuell relevante Link ist orange markiert.

### 4.2 Hell-/Dunkelmodus umschalten

1. In der Kopfzeile rechts auf das Quadrat mit dem Symbol klicken (`.theme-toggle`).
2. Die Seite wechselt zwischen hellem und dunklem Farbschema (Variablen `data-theme="dark"`). Hintergrund, Text, Rahmen und Schatten wechseln gemeinsam.
3. Die Umschaltung erfolgt per CSS-Variablen; **ob die Einstellung dauerhaft gespeichert wird**, ist im Quellcode-Auszug nicht eindeutig erkennbar (kein sichtbarer `localStorage`-Zugriff im gezeigten Abschnitt).

### 4.3 Mobile Navigation

1. Auf schmalen Bildschirmen erscheint rechts in der Kopfzeile die Hamburger-Schaltfläche (`.nav-toggle`, drei horizontale Striche).
2. Tippen Sie darauf: Das mobile Menü (`.mobile-menu`) fährt von oben ein NCTI (`translateY(-110%)` → `translateY(0)`).
3. Wählen Sie einen Eintrag (`.m-link`) oder eine der Aktionsschaltflächen unten (`.m-actions`).
4. Zum Schließen erneut auf das Hamburger-Symbol tippen.

### 4.4 Produkte suchen und filtern

1. Scrollen Sie zur Produktübersicht.
2. Tippen Sie in das Suchfeld (Lupensymbol) und geben Sie einen Suchbegriff ein (z. B. Produktname).
3. Wählen Sie in den Auswahlfeldern gewünschte Einschränkungen aus.
4. Die Liste der Produktkarten passt sich an; passende Karten bleiben sichtbar.
5. Passt kein Produkt, erscheint der Leerzustand.

> Die genaue Filterlogik (Suchfeld live oder erst beim Verlassen, kombinierte Filter, Zähler) ist im Quellcode-Auszug **nicht eindeutig erkennbar** und sollte bei Bedarf in der Oberfläche geprüft werden.

### 4.5 Produktdetails öffnen

1. Klicken Sie auf eine Produktkarte.
2. Sie gelangen auf die Produktdetailseite mit Produktinformationen, Versionen, Download-Hinweisen und (laut Seitentitel/Description) Changelog-Angaben.
3. Die konkreten Schaltflächen dort sind im Auszug nicht eindeutig erkennbar; sichtbar ist lediglich, dass Versionsangaben und ein „Changelog“-Bereich vorgesehen sind.

---

## 5. Eingaben und Ausgaben

| Eingabe | Ort | Ergebnis |
|---|---|---|
| Suchbegriff | Suchfeld der Toolbar | Gefilterte Liste der Produktkarten |
| Auswahl in 4 Dropdowns | Toolbar | Zusätzliche Einschränkung der Liste |
| Klick auf Theme-Umschalter | Kopfzeile | Wechsel hell ↔ dunkel |
| Klick auf Hamburger-Symbol | Kopfzeile (mobil) | Ein-/Ausblenden des mobilen Menüs |
| Klick auf Produktkarte | Produktübersicht | Öffnen der Produktdetailseite |
| Klick auf Footer-Link | Footer | Navigation/Zielseite (Ziele im Auszug nicht sichtbar) |

Es gibt im sichtbaren Code **keine Formularfelder** (keine Registrierung, kein Login, kein Kontaktformular, keine Suche mit Datenübermittlung an einen Server).

---

## 6. Typische Probleme und Fehlerbehebung

| Beobachtung | Mögliche Ursache | Behebung |
|---|---|---|
| Seite wirkt unformatiert oder Texte sehen anders aus | Google Fonts nicht geladen | Internetverbindung prüfen, Seite neu laden; die Seite verwendet Ersatzschriften, funktioniert aber weiter |
| Logo fehlt in der Kopfzeile | Das Logo wird von einem externen GitHub-Raw-Link geladen | Internetverbindung und Abrufbarkeit der Logo-Datei prüfen |
| Dunkelmodus bleibt nach dem Neuladen hell | Persistenz ist nicht implementiert (nicht im Auszug belegt) | Modus nach jedem Neuladen erneut umschalten |
| Menü auf dem Handy öffnet sich nicht | JavaScript nicht ausgeführt oder alter Browser | Seite neu laden, JavaScript aktivieren, Browser aktualisieren |
| Filter zeigen keine Ergebnisse | Kombination aus Suchbegriff und Dropdowns zu eng | Filter zurücksetzen bzw. nur ein Kriterium wählen |
| Karte lässt sich nicht öffnen | Noch kein Ziel hinterlegt bzw. JavaScript fehlt | Andere Karte testen; Fehler bitte melden |
| Layout auf sehr kleinen Bildschirmen eng | Sehr schmale Viewports | Seite zoomen oder Gerät wechseln |

---

## 7. Datenschutz, Berechtigungen und Sicherheit

* **Bestätigt:** Es sind keine Tracking-Skripte, Cookies, Analytics-Tags, Formulare oder Login-Bereiche im sichtbaren Quellcode-Auszug vorhanden.
* **Bestätigt:** Der Theme-Umschalter betrifft ausschließlich die
