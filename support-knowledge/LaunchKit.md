<!-- AUTOMATISCH ERZEUGT. Änderungen werden beim nächsten Lauf überschrieben. -->
<!-- source-path: LaunchKit -->
<!-- source-files: ["LaunchKit/index.html"] -->

# LaunchKit – Support-Dokumentation

- **Website:** LaunchKit – *Die professionelle Plattform für dein digitales Produkt*
- **Vermuteter Zweck:** One-Pager bzw. Produkt- und Marketing-Website für digitale Produkte (Software, Spiele, Apps, Plugins, Open-Source-Projekte). Der Quellcode ist eine einzelne statische HTML-Datei mit eingebettetem Design-System, Navigation, Hero-Bereich, Feature-Übersicht, Showcase, Produktkatalog mit Filtern sowie Footer.
- **Quellcode-Pfad:** `LaunchKit/index.html` (die Auszüge sind gekürzt; weitere Dateien sind im vorliegenden Material nicht erkennbar)
- **Datum der Erstellung:** 2025-01-01

> **Hinweis zur Quellenlage:** Die Dokumentation basiert ausschließlich auf den sichtbaren Quellcode-Auszügen. Der Abschnitt „Produkt-Detail“ sowie Teile des JavaScripts sind im Auszug abgeschnitten. Funktionen, die dort nicht belegt sind, werden als „Im Quellcode nicht eindeutig erkennbar“ gekennzeichnet.

---

## 1. Überblick über die Website

LaunchKit ist eine statische, clientseitige Website ohne erkennbare Anmeldung, Benutzerkonten, Zahlungsfunktion oder serverseitige Datenspeicherung. Im Mittelpunkt steht die Präsentation digitaler Produkte:

| Bereich | Zweck |
|---|---|
| Kopfzeile (Header) | Logo, Hauptnavigation, Theme-Umschalter, CTA-Buttons, mobile Menüschaltfläche |
| Hero | Hauptbotschaft, Handlungsaufforderungen, Vorschau-Karte mit Kennzahlen |
| Features | Sechs Funktionskarten mit Icon, Überschrift und Beschreibung |
| Showcase | Zwei-Spalten-Bereich mit Produkt-Mockups und „Pills“ |
| Produkte | Filterleiste (Suche + 4 Auswahlfelder) und Raster aus Produktkarten |
| Produkt-Detail | Detailansicht eines Produkts – im Auszug nur als CSS-Klasse angelegt, der Inhalt ist gekürzt |
| Footer | Link-Spalten, Branding, Copyright-Leiste |

**Bestätigt im Quellcode:** Keine `<form>`-Elemente mit `action`, keine `fetch()`-/XHR-Aufrufe, keine Cookies, kein `localStorage`-Zugriff sichtbar, keine externen Skripte außer Google Fonts und einem extern geladenen Logo-Bild.

**Im Quellcode nicht eindeutig erkennbar:** Backend, Benutzerkonten, Login, Admin-Bereich, Preise/Checkout, Newsletter-Anmeldung, Kontaktformular, Datenschutzerklärung, Impressum, Cookie-Banner.

---

## 2. Voraussetzungen

- Ein aktueller Browser (Chrome, Firefox, Safari, Edge – die Website nutzt CSS-Funktionen wie `backdrop-filter`, `clamp()`, CSS Grid und `aspect-ratio`).
- JavaScript muss aktiviert sein, damit Navigation, Theme-Umschalter, mobile Menü und Filter funktionieren.
- Für das Logo wird eine Internetverbindung benötigt (Bild wird von `raw.githubusercontent.com` geladen); Schriften kommen von Google Fonts. Die Seite selbst funktioniert bei fehlenden Schriften weiterhin, das Logo-Feld bleibt dann leer.

---

## 3. Sichtbare Bereiche im Detail

### 3.1 Kopfzeile und Navigation

Die Kopfzeile ist **sticky** (bleibt beim Scrollen oben) und halbtransparent (Glas-Effekt).

- **Logo** links: Bild in einem abgerundeten Feld, daneben der Name „LaunchKit“.
- **Hauptnavigation** (mittig, Desktop): Links „Features“, „Showcase“, „Produkte“, „Docs“ sowie die CTA-Schaltfläche „LaunchKit öffnen“.
  - Die Einträge sind im CSS als `.nav-link` mit Zustand `.active` definiert; über JavaScript wird offenbar anhand des Scrollabschnitts ein aktiver Eintrag markiert.
  - Ob die Links die Seite neu laden oder ausschließlich zu Abschnitten scrollen, ist im gekürzten JavaScript-Teil **nicht eindeutig erkennbar**; das Verhalten beim Anklicken kann je nach Ausführung in der Developerkonsole geprüft werden.
- **Rechts**: Schaltfläche „LaunchKit öffnen“ (orange, `.btn-primary`) sowie der Theme-Umschalter (`.theme-toggle`, quadratisch, mit Sonne-/Mond-SVG).
- **Mobil**:
