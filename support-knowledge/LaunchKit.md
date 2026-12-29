<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: LaunchKit -->
<!-- source-files: ["LaunchKit/index.html"] -->

# Support-Dokumentation: LaunchKit

| | |
|---|---|
| **Website-Name** | LaunchKit |
| **Vermuteter Zweck** | Professionelle Plattform zur Präsentation digitaler Produkte (Software, Spiele, Apps, Plugins, Open-Source-Projekte) – mit Produktseiten, Downloads, Versionen, Changelog und Analytics |
| **Quellcode-Pfad** | `LaunchKit/index.html` |
| **Datum der Erstellung** | 25. Juni 2025 |
| **Sprache der Website** | Deutsch (`lang="de"`) |

---

## 1. Überblick & Zweck

LaunchKit ist eine Single-Page-Website (basierend auf HTML, CSS und JavaScript), die als zentrale Plattform für digitale Produkte dient. Laut Meta-Beschreibung im Quellcode bietet die Plattform:

- Produktseiten
- Downloads
- Versionsverwaltung
- Changelogs
- Analytics

> **Hinweis:** Der bereitgestellte Quellcode-Auszug ist unvollständig (die Datei wurde mitten in den Styles abgeschnitten). JavaScript-Logik, dynamische Inhalte und weitere Seiten wurden nicht mitgeliefert. Diese Dokumentation basiert ausschließlich auf dem analysierbaren Teil.

---

## 2. Voraussetzungen

### Für Besucher

| Anforderung | Details |
|---|---|
| **Browser** | Jeder moderne Browser (Chrome, Firefox, Safari, Edge) |
| **Internetverbindung** | Erforderlich, da externe Ressourcen geladen werden (Google Fonts, GitHub-Logo) |
| **JavaScript** | Erforderlich für Interaktivität (Navigation, Theme-Umschaltung, Filter) |
| **Gerät** | Responsives Design – funktioniert auf Desktop, Tablet und Mobilgerät |

### Externe Abhängigkeiten

- **Google Fonts:** Poppins und Inter (Schriftarten)
- **GitHub-Logo:** Wird von `raw.githubusercontent.com` geladen

---

## 3. Design-System & Farbschema

### 3.1 Hauptfarben

| Rolle | Farbe | Verwendung |
|---|---|---|
| **Brand-Orange** | `#ff7a00` | Primäre Akzentfarbe, Buttons, Links, Icons |
| **Brand-Soft** | `#ffb86b` | Sekundärer Orange-Ton |
| **Brand-Deep** | `#d96300` | Dunkler Orange-Ton für Verläufe |
| **Accent-Warm** | `#ff5a1f` | Zusätzlicher Akzent |

### 3.2 Themes

Die Website unterstützt **zwei Themes**, die über einen Toggle-Button umgeschaltet werden können:

| Theme | Hintergrund | Textfarbe |
|---|---|---|
| **Hell (Standard)** | `#f7f7f8` (Helles Grau) | `#0d0f12` (Dunkles Schwarz) |
| **Dunkel** | `#0b0c0e` (Sehr dunkles Schwarz) | `#f3f4f6` (Helles Grau) |

Das dunkle Theme wird über das HTML-Attribut `data-theme="dark"` aktiviert.

---

## 4. Seitenbereiche im Detail

### 4.1 Header / Navigation (Sticky)

Der Header bleibt beim Scrollen oben fixiert (sticky) und verfügt über eine Glas-Effekt-Hintergrundgestaltung (Glassmorphism mit Blur).

**Aufbau (3-spaltiges Grid):**

| Bereich | Inhalt |
|---|---|
| **Links – Brand** | Logo (30×30px, geladen vom GitHub-Repository `lamacos.github.io`), Markenname „LaunchKit" |
| **Mitte – Navigation** | Navigationslinks (z. B. Seitenbereiche), zentriert angeordnet |
| **Rechts – Aktionen** | Theme-Umschalter (Theme-Toggle-Button) |

**Navigationselemente:**

- **Nav-Links:** Abgerundete Pills (border-radius: 999px), die bei Hover einen orangen Hintergrund erhalten
- **Aktiver Link:** Wird durch die CSS-Klasse `.active` hervorgehoben (orange Farbe + orangener Hintergrund)
- **Theme-Toggle:** Ein 38×38px-Button mit SVG-Icon, der sich bei Hover um 15° dreht und orange wird

> **Hinweis:** Die konkreten Beschriftungen der Navigationslinks sind im bereitgestellten CSS-Auszug nicht enthalten (sie würden im HTML-Body definiert).

### 4.2 Mobile Navigation

Auf kleinen Bildschirmen wird die Navigation durch einen **Hamburger-Menü-Button** ersetzt:

- **Button:** 40×40px, drei horizontale Linien (Hamburger-Icon)
- **Mobile-Menü:** Vollbild-Overlay, das von oben einfährt (`transform: translateY`)
- **Inhalte:** Navigationslinks als große, klickbare Zeilen mit Trennlinien
- **Aktionen:** Zusätzliche Button-Fläche am Ende des Menüs

### 4.3 Hero-Bereich (Startseite)

Der Hero-Bereich ist der erste sichtbare Bereich nach dem Header und nutzt ein **2-spaltiges Grid-Layout**:

**Linke Spalte (Textbereich):**
- **Eyebrow-Badge:** Kleines, abgerundetes Label mit orangem Hintergrund (z. B. Kategorie-Hinweis)
- **Überschrift (H1):** Riesige Schrift (40–64px), mit orangefarbenem Farbverlauf für hervorgehobene Wörter (`.accent`)
- **Beschreibungstext (Lede):** 18px, graue Farbe, max. 680px breit
- **CTA-Buttons (Call-to-Action):** Mehrere Buttons nebeneinander
- **Meta-Zeile:** Kleine Informationen mit orangen Aufzählungspunkten

**Rechte Spalte (Hero-Card):**
- **Karte** mit abgerundeten Ecken (28px) und Schatten
- **Oberer Bereich:** Pulsierender orangener Punkt (Animations-Indikator)
- **Inhaltsbereich:** Produkt-Logo, Metadaten, KPI-Anzeigen
- **KPI-Reihe:** 3-spaltiges Grid mit Kennzahlen (Wert + Label)
- **Fußbereich:** Mini-Balkendiagramm (Sparkbars) in Orange

### 4.4 Feature-Bereich

**Layout:** 4-spaltiges Grid mit Feature-Karten

**Jede Feature-Karte enthält:**
- **Icon:** 44×44px, orangefarbener Farbverlauf-Hintergrund, SVG-Icon
- **Titel (H4):** Fett gedruckt
- **Beschreibung:** Grauer Text, 14,5px

**Interaktion:** Karten heben sich bei Hover um 3px an und erhalten einen orangen Rahmen.

### 4.5 Showcase-Bereich

Ein großes, hervorgehobenes Element mit **2-spaltigem Layout**:

**Linke Spalte:**
- **Meta-Strip:** Mehrere Pills/Badges (abgerundet), eine davon in Orange (`.pill.brand`)
- **Überschrift (H2)**

**Rechte Spalte:**
- **Bildschirm-Vorschau:** 2-spaltiges Grid mit 4:2,5-Verhältnis
- **Screens:** Farbverlauf-Platzhalter (Orange oder Dunkelgrau), mit innerem Glas-Effekt

### 4.6 Produktübersicht (Produkt-Grid)

**Toolbar (Filterleiste):**
- **Suchfeld:** Mit Such-Icon, abgerundeter Rahmen
- **Dropdown-Filter:** Mehrere Select-Felder (4 Stück)
- **Layout:** 6-spaltiges Grid

**Produkt-Karten (3-spaltiges Grid):**

| Element | Beschreibung |
|---|---|
| **Logo** | 56×56px, orangefarbener Farbverlauf, Initialen/Abkürzung |
| **Titel** | Fett, 17px |
| **Untertitel** | Grau, 13px |
| **Beschreibung** | Grauer Fließtext, 14,5px |
| **Tags** | Abgerundete Pills, optional orange hervorgehoben |
| **Fußzeile** | Versionsnummer (grau, 13px) |

**Interaktion:** Karten heben sich bei Hover an, erhalten orangen Rahmen und einen dezenten Überlagerungseffekt.

**Leerer Zustand:** Wenn keine Produkte gefunden werden, wird eine gestrichelte Box mit Icon und Hinweistext angezeigt.

### 4.7 Produkt-Detailseite

> **Hinweis:** Der CSS-Auszug bricht an dieser Stelle ab (`.produ...`). Die Styles für die Produktdetailseite sind nur teilweise erkennbar. Es ist davon auszugehen, dass eine detaillierte Ansicht für einzelne Produkte existiert, jedoch können basierend auf dem abgeschnittenen Code keine genauen Elemente beschrieben werden.

### 4.8 Footer

**Layout:** 4-spaltiges Grid (1,5fr + 3×1fr)

| Spalte | Inhalt |
|---|---|
| **Spalte 1 (breiter)** | Vermutlich Markeninfo/Beschreibung |
| **Spalten 2–4** | Link-Gruppen mit Überschriften (H5, uppercase, grau) |

**Fußzeilen-Links:**
- Abgerundet, grau, mit orangefarbenem Hover-Effekt
- Beschriftungen im CSS nicht eindeutig erkennbar

**Untere Zeile:**
- Trennlinie
- Links: Urheberrecht/Informationen
- Rechts: Weitere Angaben
- Schriftgröße: 13,5px, grau

---

## 5. Bedienung – Schritt für Schritt

### 5.1 Website aufrufen

1. Öffnen Sie einen modernen Webbrowser.
2. Geben Sie die URL von LaunchKit ein.
3. Die Startseite wird geladen; der Header erscheint oben, darunter der Hero-Bereich.

### 5.2 Durch die Navigation navigieren

1. Im Header finden Sie zentriert die **Navigationslinks**.
2. **Klicken** Sie auf einen Link, um zum entsprechenden Seitenbereich oder zur Seite zu navigieren.
3. Der aktive Link wird **orange hervorgehoben**.
4. Die Navigation nutzt **Smooth Scrolling** (`scroll-behavior: smooth`).

### 5.3 Auf Mobilgerät navigieren

1. Tippen Sie auf das **Hamburger-Menü-Symbol** (drei Striche) oben rechts.
2. Das Menü fährt von oben herein und zeigt die Navigationslinks als große Liste.
3. Tippen Sie auf einen Link, um navigieren.
4. Das Menü schließt sich automatisch (vermutlich durch JavaScript-Logik).

### 5.4 Theme wechseln (Hell/Dunkel)

1. Klicken Sie oben rechts auf den **Theme-Toggle-Button** (Icon mit Sonnen-/Mond-Symbol).
2. Der Button dreht sich animiert.
3. Das gesamte Farbschema wechselt zwischen hellem und dunklem Design.
4. Der Übergang ist animiert (280ms).

> **Hinweis:** Ob das Theme über eine Session gespeichert wird (z. B. via `localStorage`), ist im bereitgestellten CSS-Auszug nicht eindeutig erkennbar.

### 5.5 Produkte durchsuchen

1. Scrollen Sie zum **Produktbereich**.
2. Geben Sie einen Suchbegriff in das **Suchfeld** ein.
3. Nutzen Sie die **Dropdown-Filter**, um Produkte nach Kategorien zu filtern.
4. Die Produktkarten aktualisieren sich entsprechend.

> **Hinweis:** Die genaue Filterlogik (JavaScript) ist im bereitgestellten Quellcode-Auszug nicht enthalten.

### 5.6 Produkt auswählen

1. Klicken Sie auf eine **Produktkarte** in der Übersicht.
2. Es wird vermutlich eine Detailseite oder ein Detailbereich angezeigt.

> **Hinweis:** Der CSS-Auszug bricht an der Produkt-Detailseite ab. Der genaue Ablauf ist im Quellcode nicht eindeutig erkennbar.

---

## 6. Buttons & interaktive Elemente

| Button-Typ | Aussehen | Verwendung |
|---|---|---|
| **Primär** (`.btn-primary`) | Oranger Farbverlauf, weißer Text, Schatten | Haupt-CTAs (z. B. „Jetzt starten") |
| **Sekundär** (`.btn-secondary`) | Weißer Hintergrund, grauer Rahmen | Nebensächliche Aktionen |
| **Ghost** (`.btn-ghost`) | Transparent, nur Text | Dezente Aktionen |
| **Groß** (`.btn-lg`) | Größere Padding-Werte | Hero-Bereich |
| **Klein** (`.btn-sm`) | Kleinere Padding-Werte | Kompakte Flächen |

**Hover-Verhalten:** Alle Buttons reagieren mit leichter Bewegung (translateY) und Farbreaktionen.

---

## 7. Typische Probleme & Fehlerbehebung

### 7.1 Website lädt nicht vollständig

| Mögliche Ursache | Lösung |
|---|---|
| Google Fonts werden blockiert | Prüfen Sie, ob `fonts.googleapis.com` in Ihrem Netzwerk/firewall nicht blockiert wird |
| GitHub-Logo lädt nicht | Das Logo wird von `raw.githubusercontent.com` geladen; ggf. VPN/Proxy prüfen |
| JavaScript deaktiviert | Aktivieren Sie JavaScript in Ihrem Browser |

### 7.2 Theme-Wechsel funktioniert nicht

| Mögliche Ursache | Lösung |
|---|---|
| JavaScript-Fehler | Laden Sie die Seite neu (Strg+R / Cmd+R) |
| Browser-Kompatibilität | Aktualisieren Sie Ihren Browser auf die neueste Version |

### 7.3 Suchfunktion/Filter reagiert nicht

| Mögliche Ursache | Lösung |
|---|---|
| JavaScript nicht geladen | Seite neu laden, Cache leeren |
| Keine Produkte im Filter | Suchbegriff löschen oder Filter zurücksetzen |

### 7.4 Mobile Navigation lässt sich nicht öffnen

| Mögliche Ursache | Lösung |
|---|---|
| Touch-Event-Probleme | Seite neu laden |
| Alter Browser | Browser aktualisieren |

### 7.5 Dargestellte Inhalte sehen beschädigt aus

| Mögliche Ursache | Lösung |
|---|---|
| CSS nicht vollständig geladen | Cache leeren und Seite neu laden |
| Glassmorphism-Effekt nicht unterstützt | Älterer Browser – auf aktuelle Version aktualisieren |

---

## 8. Datenschutz- & Berechtigungshinweise

| Aspekt | Bewertung |
|---|---|
| **Externe Ressourcen** | Die Website lädt Schriftarten von Google (Google Fonts) und ein Logo von GitHub. Dabei werden IP-Adressen und Browser-Informationen an Dritte übertragen. |
| **Cookies** | Im bereitgestellten Quellcode-Auszug sind keine Cookie-Hinweise oder Consent-Banner erkennbar. |
| **Datenschutzerklärung** | Im analysierten Code-Auszug ist keine Datenschutzerklärung oder ein entsprechender Link erkennbar. |
| **Analytics** | Die Meta-Beschreibung erwähnt „Analytics", jedoch sind im bereitgestellten CSS/HTML keine Analytics-Skripte (wie Google Analytics) sichtbar. |
| **Berechtigungen/Login** | Im bereitgestellten Quellcode sind keine Anmeldeformulare, Login-Bereiche oder Berechtigungsprüfungen erkennbar. |

> **Empfehlung:** Es wird empfohlen, die Datenschutzerklärung der Website zu prüfen, insbesondere hinsichtlich der externen Ladevorgänge zu Google und GitHub.

---

## 9. Technischer Hinweis: Responsive Design

Die Website nutzt ein responsives Layout. Basierend auf den CSS-Klassen und Grid-
