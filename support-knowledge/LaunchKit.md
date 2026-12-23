<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: LaunchKit -->
<!-- source-files: ["LaunchKit/index.html"] -->

# LaunchKit – Support-Dokumentation

**Website:** LaunchKit
**Vermuteter Zweck:** LaunchKit ist laut Seitentitel und Meta-Beschreibung eine „professionelle Plattform für dein digitales Produkt“ – also eine Produkt- und Distributionsseite für Software, Spiele, Apps, Plugins und Open-Source-Projekte. Sie bündelt Produktseite, Downloads, Versionen, Changelog und Analytics an einem Ort.
**Quellcode-Pfad:** `LaunchKit/index.html` (nur der Anfang der Datei wurde für diese Dokumentation ausgewertet)
**Datum der Erstellung:** 21.01.2026

> **Hinweis zur Quelllage:** Der bereitgestellte Auszug ist gekürzt (u. a. endet er mitten im Abschnitt „Produkt Detail“). Alle Aussagen zu späteren Seitenabschnitten sind daher entsprechend markiert. Aussagen ohne Marker stammen aus dem sichtbaren Quellcode.

---

## 1. Aufbau und Zielgruppe

LaunchKit ist eine reine Präsentations- und Katalogseite. Aus dem Quellcode geht hervor, dass sie:

- eine **Produktübersicht** mit Suche und Filtern bietet,
- **Detailseiten zu einzelnen Produkten** mit Versionen, Changelog und Kennzahlen vorsieht,
- einen **Dark-/Light-Mode-Umschalter** anbietet,
- und über eine **Startseite (Hero)** mit Call-to-Actions, Vorschau und Funktionsübersicht verfügt.

Es handelt sich **nicht** um einen Shop mit Warenkorb, Bezahlvorgang oder Kontoverwaltung. Im sichtbaren Quellcode gibt es **keine** Anmeldefunktion, kein Benutzerkonto, keine Preise, keine Zahlungsabwicklung und keine Formulare zur Datenerhebung.

### Voraussetzungen für den Besuch

- Ein aktueller Browser (Desktop oder Mobil).
- Internetzugang für Schriftarten (Google Fonts), das Logo und ggf. nachgeladene Inhalte.
- **Keine** Anmeldung, Registrierung oder Installation erforderlich.

---

## 2. Sichtbare Bereiche der Seite

### 2.1 Kopfzeile (fixiert beim Scrollen)

- **Logo** links: quadratisches Bild mit dem Namen „LaunchKit“ und einem Trennzeichen zu einem zweiteiligen Zusatz (im Quellcode als `brand-sub` geführt; der sichtbare Wortlaut ist aus dem Auszug nicht eindeutig lesbar).
- **Hauptnavigation** in der Mitte: mehrere Einträge, deren sichtbare Beschriftungen aus dem Auszug nicht vollständig hervorgehen (im Quellcode als `nav-link` geführt). Ein Eintrag erhält über die Klasse `active` eine Hervorhebung in Marke-Orange.
- **Rechts**:
  - ein **Themen-Umschalter** (Symbolschaltfläche, 38 × 38 px, Icon als Inline-SVG),
  - weitere Schaltflächen der Navigationsleiste.

Die Kopfzeile bleibt beim Scrollen sichtbar (`position: sticky`) und verwendet einen Glaseffekt mit Unschärfe.

### 2.2 Mobile Menü

- Ein Schaltfläche-Element (`nav-toggle`) blendet auf schmalen Bildschirmen eine **Mobile-Menü-Ebene** ein.
- Diese Ebene liegt als eigenes, scrollbares Panel über dem Seiteninhalt und enthält große Links (`m-link`) sowie einen Aktionsbereich (`m-actions`) mit zwei Schaltflächen.
- **Im Quellcode nicht eindeutig erkennbar:** ob das Menü per Klick oder per Tastaturbedienung geöffnet wird und ob es beim Navigieren automatisch schließt.

### 2.3 Hero-Bereich (Startseite)

- **Eyebrow-Badge** (kleine orange Pille über der Überschrift).
- **H1-Überschrift** mit farblich hervorgehobenem Textanteil (Verlauf in Orange).
- **Einleitungstext** (`lede`).
- **Zwei Call-to-Action-Schaltflächen** (`cta-row`), unterschiedlich stilisiert (primär = orange Verlauf, sekundär = weiß mit Rahmen).
- **Meta-Zeile** mit mehreren Punkten, getrennt durch orange Punkte.
- **Vorschaukarte** (`hero-card`) rechts:
  - Kopfzeile mit pulsierendem orangefarbenem Punkt,
  - eine Zeile mit Produkt-Logo, Titel und Untertitel,
  - **drei Kennzahl-Kacheln** (`kpi-row`) mit Zahlenwert und Bezeichnung,
  - Fußzeile mit einem kleinen Balkendiagramm (`sparkbars`).

### 2.4 Funktionsübersicht

- Raster aus **Feature-Karten** (`feature-card`), jede mit Icon in einem orangefarbenen Quadrat, Überschrift (Ebene 4) und Beschreibungstext.
- Beim Überfahren wird die Karte leicht angehoben und erhält einen orangefarbenen Rand.
- **Im Quellcode nicht eindeutig erkennbar:** die konkreten Texte und die Anzahl der Karten, da der Auszug vor diesem Abschnitt endet.

### 2.5 Showcase-Bereich

- Große Karte mit zweispaltigem Aufbau.
- Oben: mehrere „Pills“ (Metadaten-Angaben), eine davon in Marken-Orange hervorgehoben.
- Eine **H2-Überschrift**.
- Rechts: ein Raster aus **vier Bild-/Vorschauflächen** (`screens`), von denen zwei abwechselnd gestaltet sind (hell bzw. dunkel). Die Flächen enthalten aktuell nur CSS-Verläufe, keine echten Screenshots.

### 2.6 Produktkatalog (Bestand)

- **Seitenkopf** (`page-hero`) mit Überschrift und Einleitungstext.
- **Filterleiste** (`toolbar`) mit fünf Feldern:
  1. Suchfeld mit Lupensymbol,
  2. vier Auswahlfelder (`select`),
  3. eine weitere Schaltfläche am rechten Rand.
  - Alle Eingabefelder bekommen bei Fokus einen orangefarbenen Rand.
- **Produkt-Raster** (`products-grid`, dreispaltig), jede Karte zeigt:
  - quadratisches Logo mit Anfangsbuchstabe,
  - Produktname und Unterzeile,
  - Kurzbeschreibung,
  - mehrere „Tags“ (mindestens eines in Marken-Orange),
  - Fußzeile mit Versionsangabe (`ver`) und einem Aktionsbereich.
- **Leerzustand** (`empty`): gestrichelter Rahmen, Icon und Hinweistext – wird angezeigt, wenn keine Produkte den Filtern entsprechen.

### 2.7 Produktdetail

Im Quellcode ist der Abschnitt `produ…` angelegt (CSS-Klassen `.produ…`). Im Auszug ist nur der CSS-Teil sichtbar, nicht der HTML-Aufbau.

- **Im Quellcode nicht eindeutig erkennbar:** welche Detailbereiche (Downloads, Versionen, Changelog, Analytics) tatsächlich gerendert werden und welche Bedienelemente dort vorhanden sind.
- Aus der Seitenbeschreibung im Meta-Tag lässt sich lediglich **vermuten**, dass Downloads, Versionen, Changelog und Analytics zum Funktionsumfang gehören. Diese Vermutung ist durch den sichtbaren Code **nicht** bestätigt.

### 2.8 Fußzeile

- Vier Spalten: ein größerer Intro-Block sowie drei Linklisten mit Überschriften (`h5`).
- Alle Links sind mit `cursor: pointer` versehen, es fehlt im Auszug aber ein sichtbarer `href`-Zielwert.
- Untere Zeile (`foot-bottom`) mit links- und rechtsbündigen Angaben.

---

## 3. Bedienung Schritt für Schritt

### 3.1 Theme wechseln

1. Oben rechts in der Kopfzeile die **Symbolschaltfläche** anklicken (Umschalter-Icon).
2. Die Seite wechselt zwischen hellem und dunklem Farbschema. Erkennbar an Hintergrund, Textfarbe und Rahmenfarben.
3. Das aktive Schema wird über das Attribut `data-theme="dark"` am Wurzelelement gespeichert (die CSS-Regel `[data-theme="dark"]` ist im Quellcode vorhanden).
4. **Im Quellcode nicht eindeutig erkennbar:** ob die Auswahl dauerhaft gespeichert wird (z. B. via `localStorage`), da der zugehörige JavaScript-Code nicht vorliegt. Nach einem Neuladen kann die Einstellung daher auf den Standardwert zurückfallen.

### 3.2 Navigation

1. Einen Eintrag in der Hauptnavigation anklicken – die Seite springt zum jeweiligen Bereich (Smooth-Scroll ist über `scroll-behavior: smooth` aktiviert).
2. Auf Mobilgeräten: die Drei-Strich-Schaltfläche rechts in der Kopfzeile anklicken; das Menü fährt von oben ein. Ein Eintrag antippen, um zum Abschnitt zu springen.
3. **Im Quellcode nicht eindeutig erkennbar:** ob das aktive Menühighlight beim Scrollen automatisch dem sichtbaren Abschnitt folgt (Scroll-Spy-Logik).

### 3.3 Produkte suchen und filtern

1. Im Suchfeld einen Begriff eingeben (z. B. Produktname oder Stichwort). Das Feld filtert die Liste nach Eingabe.
2. In den vier Auswahlfeldern die gewünschten Kategorien bzw. Kriterien wählen (z. B. Typ, Plattform, Lizenz, Status). Die konkreten Optionen sind im Auszug nicht benannt.
3. Rechts in der Toolbar die weitere Schaltfläche auslösen – im CSS als `btn-secondary`/`btn-sm` angelegt, die Funktion ist im Auszug nicht eindeutig erkennbar (denkbar: „Zurücksetzen“).
4. Die Treffer erscheinen als Produktkarten. Passt kein Ergebnis, erscheint der Leerzustand mit Hinweistext.

### 3.4 Produktdetail öffnen

1. Eine Produktkarte anklicken. Karten sind als anklickbare Elemente (`cursor: pointer`) angelegt.
2. **Im Quellcode nicht eindeutig erkennbar:** ob die Navigation über einen echten Link (`<a href>`) oder per JavaScript-Ereignis erfolgt und welche Zielseite geladen wird.

---

## 4. Eingaben und Ausgaben

| Eingabe | Ort | Erwartetes Verhalten |
|---|---|---|
| Suchbegriff | Textfeld in der Toolbar | Filtert die Produktliste live |
| Filterkriterien | vier Auswahlfelder | Verfeinern die Liste; genaue Optionen im Auszug nicht erkennbar |
| Klick auf Produktkarte | Produktraster | Öffnet die Detailansicht |
| Klick auf Theme-Umschalter | Kopfzeile rechts | Wechselt hell/dunkel |
| Klick auf Navigationspunkt | Kopfzeile / Mobilmenü | Sprung zum Abschnitt |

**Ausgaben/Anzeige:** KPI-Kacheln und Balkendiagramm in der Hero-Karte, Produktkarten mit Name, Beschreibung, Tags und Version, Leerzustand bei null Treffern.

---

## 5. Typische Probleme und Fehlerbehebung

### 5.1 Logo oder Schriftart fehlt
**Ursache:** Logo und Poppins/Inter werden von externen Quellen geladen (GitHub-Raw bzw. Google Fonts).
**Abhilfe:** Internetverbindung und ggf. Werbeblocker-/Fingerprint-Schutz für `fonts.googleapis.com`, `fonts.gstatic.com` und `raw.githubusercontent.com` prüfen. Die Seite bleibt auch ohne diese Ressourcen nutzbar, sieht aber flacher aus.

### 5.2 Menü öffnet sich nicht
**Ursache:** Öffnen/Schließen hängt an JavaScript, das im Auszug nicht enthalten ist; zudem wird das Umschalt-Element per CSS erst ab einer certain Breite sichtbar geschaltet.
**Abhilfe:** Seite neu laden, JavaScript im Browser aktivieren, Fenster verbreitern oder direkt zu den Abschnitten scrollen.

### 5.3 Filter liefert keine Treffer
**Ursache:** Kombination mehrerer Filterkriterien, die zusammen kein Produkt erfüllen.
**Abhilfe:** Filter zurücksetzen bzw. einzeln verringern und anschließend erneut prüfen, ob der Leerzustand erscheint.

### 5.4 Dunkles Design bleibt nach Neuladen hell
**Ursache:** Eine Speicherung des Theme-Werts ist im Auszug nicht nachweisbar.
**Abhilfe:** Umschalter erneut betätigen. Dauerhafte Speicherung ist **im Quellcode nicht eindeutig erkennbar** und ggf. nachzuprogrammieren.

### 5.5 Seite lädt unvollständig
**Ursache:** Lange Netzwerkkette aus HTML, CSS (inline), externen Fonts, Logo und ggf. weiteren Assets.
**Abhilfe:** Seite neu laden; bei wiederholtem Problem Netzwerk/Proxy prüfen.

---

## 6. Datenschutz, Berechtigungen und Sicherheit

- **Keine Login-Funktion:** Im sichtbaren Code existieren keine Authentifizierungs-, Konto- oder Rollenmechanismen. Es werden keine Berechtigungen unterschieden.
- **Keine Formulareingaben, die gespeichert werden:** Die einzigen Eingabefelder sind Suchfeld und Filter – sie dienen der rein clientseitigen Filterung.
- **Keine Cookies für das Tracking sind im Auszug erkennbar.** Es ist keine Analytics- oder Tracking-Einbindung (z. B. Matomo/Plausible) im HTML sichtbar. Ob hinter dem Begriff „Analytics“ im Produktbereich echte Besucherauswertung steckt, ist **im Quellcode nicht eindeutig erkennbar**.
- **Externe Verbindungen:** Google Fonts (Schriftarten), GitHub-Raw (Favicon/Logo). Beim Aufruf werden üblicherweise IP-Adresse und User-Agent an diese Anbieter übermittelt. Wer das vermeiden möchte, kann die Schriftarten lokal einbinden.
- **Keine Preise, Zahlungs- oder Kontoinformationen** auf der Seite – es werden keine personenbezogenen Daten erhoben.
- **Hinweis zu
