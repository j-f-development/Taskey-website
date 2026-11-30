# Relaunch taskeyapp.com: Plan (Schritt 1, Analyse)

Stand: 30.11.2026 · Branch heute: `redesign/neuer-stil` (mit nicht committeten Änderungen) · Noch keine Code-Änderung außer dieser Datei, `relaunch/sitemap-urls-before.txt` und `scripts/sitemap-urls.mjs`.

Abschnitt 0 enthält die Entscheidungen, die ich vor dem Start von Ihnen brauche. Alles danach ist der Plan, wie er nach Ihrem Okay umgesetzt wird.

---

## 0. Entscheidungen vor dem Start

| # | Frage | Befund | Mein Vorschlag |
|---|---|---|---|
| E1 | **Sitemap enthält 42 weitergeleitete URLs** | `next.config.ts` leitet `/loesungen`, `/loesungen/*` (36 URLs in 3 Sprachen), `/reinigungssoftware` (Index, 3 URLs) und `/vergleich/*` (3 URLs) per 301 auf `/` um. Die Sitemap listet sie trotzdem. Google sieht damit 42 Sitemap-URLs, die auf die Startseite springen. Ihr Prompt zählt `loesungen/*` zu den SEO-Seiten, die erhalten bleiben sollen. Die Seiten-Dateien existieren, werden aber nie ausgeliefert. Außerdem enthält `llms.txt` Links auf nicht existierende Vergleichsseiten (`/vergleich/taskey-vs-pland` u. a.). | Nicht im Relaunch mitentscheiden. Sitemap bleibt wie verlangt identisch (Regel 2). Separat entscheiden: entweder Redirects entfernen (Seiten wieder live) oder die URLs aus der Sitemap nehmen. Ich führe es im Abschlussbericht als offenen Punkt. **Entschieden 30.11.: so umsetzen.** |
| E2 | **Testphase: drei widersprüchliche Aussagen** | AGB (`public/legal/agb-b2b.html:318`, rechtsverbindlich): **14 Kalendertage**, nur Self-Service. SEO-Seiten (`lib/seo/problems.ts`, `branches.ts`, `reinigungssoftware/[stadt]`): 14 Tage. Live-Preisseite (Capture im Entwurf) und `PricingClosing.tsx:10`: **30 Tage**. Start-FAQ `HomePage.tsx:19` und `support`: „Done-for-you Setup in 48 Stunden“. | Überall „14 Tage kostenlos testen“ (deckt sich mit AGB), markiert `[PRÜFEN]`. „48 Stunden“ nur noch als Einrichtungsangebot mit `[PRÜFEN]`, ausgeblendet bis bestätigt. |
| E3 | **Erstgespräch hat keine Buchungslogik** | `/erstgespraech` hat weder Kalender noch Formular, nur `mailto:` und `tel:`. Die Überschrift „Termin direkt im Kalender buchen“ stimmt nicht. Die Calendly-URL in `lib/contact.ts` wird nirgends genutzt. Die Demo-Seite des Entwurfs ist eine Nachbildung eines fremden Buchungs-Widgets (meetergo) mit erfundenen Zeitfenstern, die nur eine Mail öffnet. | Kurzes Formular (Name, Firma, E-Mail oder Telefon, Mitarbeitende als Auswahl, optional Wunschtermin) mit neuer API-Route `app/api/erstgespraech/route.ts` per nodemailer, nach dem Muster von `send-partner-request`. Kein nachgebautes Kalender-Widget. Telefon und E-Mail als Alternative. Alternative: Calendly einbetten (braucht Einwilligung „external“ im Cookie-Consent). |
| E4 | **Branch-Basis** | Auf `redesign/neuer-stil` liegen ungespeicherte Änderungen (`components/site/*`, `app/site.css`, Seiten). | `relaunch/website-2026` vom aktuellen Stand abzweigen und diesen als ersten Commit „Ausgangsstand redesign/neuer-stil“ sichern. |
| E5 | **Preise: Live-Seite weicht vom Repo ab** | Live (Capture `checks/taskey-source-pricing`): 74,52 / 193,32 / 268,92 € monatlich kündbar (= Jahrespreis +8 %), „Jährlich −7 %“. Repo und Ihr Prompt: 69 / 179 / 249 € monatlich, Jahresabo −15 % = 59 / 152 / 212 €. Das sind zwei verschiedene Preismodelle. | Wie im Prompt: Repo-Stand aus `plans.ts`, `[PRÜFEN]`-markiert, bis Sie bestätigen. |
| E6 | **Tracking-Ziel** | Es gibt noch keinerlei Event-Tracking. Geladen werden nach Einwilligung Umami (`mission-control.vars-development.com`) und ein eigener Tracker (`analytics.taskeyapp.com/t.js`). | Events über `window.umami.track(name, data)` mit kleinem Wrapper `lib/track.ts`. Falls der eigene Tracker auch Events bekommen soll, brauche ich dessen API. |
| E7 | **Nähe zum Vorbild** | Der Entwurf ist laut `capture/README.md` eine pixelgenaue Kopie von melious.ai, inklusive Sektionsfolge und Überschriften-Mustern („What Melious stands for“ zu „Wofür Taskey steht“). | Wie im Prompt: Aufbau übernehmen, aber sichtbar eigenständig. Taskey-Farben und Archivo statt Grau/Inter, keine Code-Fenster, eigene Visuals (Grundriss, NFC, Foto-Nachweis), andere Maße und Rundungen aus den `--tks-*`-Tokens. Keine nachgezeichneten DATEV- oder lexoffice-Logos (Markenrecht), nur Textlabels. |

### Entscheidungen vom 30.11.2026

- **E1:** Sitemap bleibt identisch, Redirects separat klären.
- **E2:** Testphase **14 Tage kostenlos** (wie AGB). Bestätigt, kein `[PRÜFEN]` mehr. „30 Tage“ und „48 Stunden“ werden überall entfernt bzw. angeglichen.
- **E3:** Die bisherige Erstgespräch-Seite (mailto/tel, falsche Kalender-Überschrift) fliegt raus. Neu: Buchung eines Beratungsgesprächs, in dem wir den Betrieb beraten und ihm Taskey vollständig zeigen. Button-Text überall **„Erstgespräch buchen“**. Formular mit API-Route (nodemailer). URL `/erstgespraech` bleibt. Events `cta_erstgespraech_click`, `form_erstgespraech_submit`.
- **E4:** Branch `relaunch/website-2026` vom aktuellen Stand, Ausgangsstand als erster Commit.
- **E5:** **Preise der Live-Seite gelten** (bestätigt, kein `[PRÜFEN]`), abweichend von Prompt 4.2:

  | Tarif | Monatlich kündbar | Jahresabo (12 Monate, monatlich abgebucht) |
  |---|---|---|
  | Beginner | 74,52 € | 69 € |
  | Pro | 193,32 € | 179 € |
  | Business | 268,92 € | 249 € |

  Umschalter „Jährlich −7 %“. Beides wird in `plans.ts` explizit hinterlegt. „ab 69 €“ bleibt als Einstiegspreis korrekt. Umfang der Tarife wie im Prompt (Beginner ohne Personal- und Einsatzplanung).
- **E6:** Umami-Events. Aufgabe für den eigenen Tracker liegt in `relaunch/AUFGABE-tracking.md`.
- **E7:** Aufbau übernehmen, eigenständige Optik wie beschrieben.

---

## 1. Ausgangslage (Kurzfassung der Analyse)

- **Alle Routen** bekommen Header und Footer aus `app/[locale]/layout.tsx` (`SiteHeader`, `SiteFooter`, `CookieConsent`). Das Austauschen dort wirkt also sofort auf alle SEO-Seiten. Die alten `Header.tsx`, `Footer.tsx`, `DarkHeader.tsx` werden nicht mehr importiert.
- **Übersetzungen** laufen nur clientseitig (`useLanguage().t(key)` mit drei flachen Dateien à rund 955 Schlüsseln). Serverseiten nutzen eigene `Record<Locale, …>`-Objekte mit `pickLocale()`. Die neuen `components/site/*` sind mit Ausnahme von Header und Footer **nur auf Deutsch**: EN und FR zeigen auf Start, Funktionen, Preise, Integrationen und Über uns deutschen Text.
- **Schriften:** Inter über `next/font`, Archivo und Manrope über einen Google-Fonts-`<link>` (blockiert das Rendern, Manrope wird nicht verwendet).
- **three.js** hängt nur an toten Dateien (`FloorPlan/*` über ungenutzte Seiten). Die Startseite lädt heute kein three.js.
- **Bewegungsregeln:** `lib/motion.ts` (PRESS 160 ms, REVEAL 700 ms, SCENE 1200 ms, `EASE_OUT`, reduzierte Werte) und CSS-Variablen in `app/globals.css`. Die referenzierte `MOTION.md` existiert nicht. Ich halte mich an `lib/motion.ts` und den Skill „motion“.
- **Kontaktdaten:** beide Dateien identisch (info@taskeyapp.com, +49 151 68488999), nur das Anzeigeformat der Telefonnummer unterscheidet sich. Telefon und E-Mail sind zusätzlich hart codiert in `SiteFooter.tsx:38-39`, `erstgespraech/page.tsx:419-423`, `StructuredData.tsx:39,56,285`, `about/page.tsx`. Ich stelle alles auf `lib/contact.ts` um.
- **CTA-Konstanten:** `components/site/Pill.tsx` (`SIGNUP_URL`, `DEMO_PATH`, `DASHBOARD_URL`). Doppelt definiert in `components/landing/SignupButton.tsx:4` und `components/home/feature-window/features.ts` (`DEMO_URL`). Wird zusammengeführt.

---

## 2. Komponenten

Alle neuen Komponenten unter `components/site/`, Präfix `tks-` bzw. CSS-Module. Namen ohne Reste aus dem Vorbild (kein `payg`, `tokens`, `sovereign`, `inference`, `carbon`, `developer`).

### 2.1 Neu

| Komponente | Vorlage im Entwurf | Hinweise |
|---|---|---|
| `shell/SiteHeader.tsx` (ersetzt bestehenden) | `Nav.svelte` | Schwebende Leiste, schrumpft beim Scrollen. Mega-Menüs Funktionen, Integrationen, Über uns, Ratgeber (Ratgeber, Rechner, News). Öffnen per Klick und Tastatur, Escape, Fokus zurück, Pfeiltasten. Sprachwahl über bestehenden `LanguageSwitcher`. |
| `shell/MegaMenu.tsx`, `shell/MobileMenu.tsx` | `Nav.svelte` | Mobile: Vollbild-Dialog mit Fokusfalle und Fokus-Rückgabe, unten fest „Demo buchen“ und „Kostenlos starten“. |
| `shell/SiteFooter.tsx` (ersetzt bestehenden) | `Footer.svelte` | Spalten Produkt, Unternehmen, Ressourcen, Rechtliches, Kontakt. Großer Schriftzug als echtes Logo-SVG aus `public/brand`. Cookie-Einstellungen-Link bleibt. |
| `shell/MobileCtaBar.tsx` | neu | Ab zweitem Bildschirm, nur mobil, weicht dem Cookie-Banner aus (Ereignis `taskey-cookie-consent-changed`). |
| `ui/Tabs.tsx` | neu | Zugängliche Tabs (`tablist/tab/tabpanel`, Pfeiltasten, Pos1/Ende). Für Pillar-Tabs, Dashboard-Vorschau, Vergleichstabelle. |
| `ui/Reveal.tsx` | `site/about/Reveal.tsx` | Nach `ui/` verschieben, für alle Seiten. |
| `home/HeroPixels.tsx` | `HeroPixels.svelte` | Canvas, pausiert außerhalb des Sichtbereichs, Standbild bei `prefers-reduced-motion`. Farben an Navy/Blau. Nicht LCP-relevant (H1 ist LCP). |
| `home/PillarTabs.tsx` + `NfcRace.tsx`, `GermanyMap.tsx` | Pillars im Entwurf | Sicher, Schnell, Belegbar, Fair. Karte zeigt nur Deutschland hervorgehoben (kein Europa-Hosting-Eindruck), Punkte per `useMemo` einmalig berechnet. NFC-gegen-Papier läuft nur sichtbar und nicht bei reduzierter Bewegung. |
| `home/ProblemSolution.tsx` (ersetzt `HomeProblem`) | Warum Taskey | Problemkarte nach Abschnitt 4.3 des Prompts vollständig, dann Lösungskarte. |
| `home/DashboardPreview.tsx` | Drop-in-Fenster | Statt Code-Editor: Dashboard im Taskey-Stil mit vier Tabs. Basis: bestehendes `components/home/feature-window/FeatureWindow.tsx` (bereits Taskey-UI). Kennzeichnung „Beispieldaten“. Kein Kopieren-Button, keine Zeilennummern. |
| `home/ShareSection.tsx` + `share/FloorPlan2D.tsx` | neu | 2D-SVG-Grundriss (grün gereinigt, orange in Arbeit, rot offen/Reklamation, grau noch nicht gereinigt), mit Legende, nicht nur Farbe als Information. Per `next/dynamic` beim Scrollen. Kein three.js. |
| `home/HostedInGermany.tsx` | Europe-Sektion | Datenschutz-Link, Leiste „Eingebaut: DATEV, LexOffice, NFC“ als Text. |
| `home/Proofs.tsx` | `Proofs.svelte` | „Beispielhafte Darstellung“ bleibt. Bilder aus `public/sections` oder Verläufe, keine Personen-Initialen. |
| `home/Testimonials.tsx` | neu | Fertig gebaut, `SHOW_TESTIMONIALS = false`, leere Felder für Zitat, Name, Rolle, Firma, Foto. |
| `home/StartSteps.tsx` | neu | Erstgespräch, Einrichtung, Live-Betrieb. Zeitangaben `[PRÜFEN]`. |
| `home/ResourceStrip.tsx` | neu | Stundenverrechnungssatz-Rechner, Lohnkosten-Rechner, ein Ratgeber. |
| `pricing/BillingToggle.tsx`, `PlanCards.tsx`, `CompareTable.tsx`, `PlanFinder.tsx`, `EnterpriseCard.tsx` | `pricing/+page.svelte` | Alles aus `plans.ts`. „Nicht enthalten“ als Symbol mit Screenreader-Text statt Gedankenstrich. Tarifrechner mit korrigierter Logik (Personalplanung ab Pro, DATEV nur Business). |
| `features/FeatureSections.tsx`, `ComingSoon.tsx` | `products/inference/+page.svelte` | Pro Funktion: Problem, Lösung, echter Screenshot, Link. Eigener Block „Kommt bald“ (CRM, Ausschreibungs-Matching, Lohnabrechnung über Partner mit Aufpreis). |
| `erstgespraech/BookingForm.tsx` + `app/api/erstgespraech/route.ts` | `demo/+page.svelte` (nur Optik) | Siehe E3. |
| `i18n/*.ts` | neu | Texte je Seite als `Record<Locale, Copy>` (siehe Abschnitt 3). |
| `lib/track.ts` | neu | `track(event, { page, position })`, sendet nur, wenn Analytics-Einwilligung vorliegt und Umami geladen ist. |

### 2.2 Wiederverwendet (angepasst)

- `Pill.tsx`: bleibt die einzige Quelle für `SIGNUP_URL`, `DEMO_PATH`, `DASHBOARD_URL`. Bekommt `track`-Prop, damit jeder CTA sein Event sendet.
- `Faq.tsx` (Akkordeon), `PageHero.tsx`, `PageClosing.tsx`, `Dotted.tsx`, `InEveryPlan.tsx` (übersetzt).
- `components/home/feature-window/*` (Dashboard-Vorschau).
- `CookieConsent.tsx`: Logik unverändert, nur Optik nach `CookieBanner.svelte`.
- `LanguageSwitcher.tsx`, `LocaleLink.tsx`, `lib/i18n-metadata.ts`, `StructuredData.tsx`, `BreadcrumbSchema.tsx`.
- `public/screenshots/*.png`, `public/feature-*.png`: werden als WebP/AVIF neu erzeugt (`public/screenshots/web/`). Originale bleiben.

### 2.3 Ersetzt

`components/site/home/HomeHero.tsx`, `HomeProblem.tsx`, `HomeWords.tsx`, `HomePage.tsx`, `components/site/features/FeaturesPage.tsx`, `FeaturesTabs.tsx`, `components/site/pricing/PricingPlans.tsx`, `PricingClosing.tsx`, `SiteHeader.tsx`, `SiteFooter.tsx`. Sie werden nicht gelöscht, sondern landen auf der Liste der Löschkandidaten.

---

## 3. Übersetzungen

- **Neue Texte nicht in die drei großen flachen Dateien.** Stattdessen pro Bereich eine typisierte Datei, z. B. `components/site/i18n/home.ts`:
  `export const HOME: Record<Locale, HomeCopy> = { de: {...}, en: {...}, fr: {...} }`.
  TypeScript erzwingt, dass EN und FR jeden Schlüssel haben. Fehlende Übersetzungen fallen beim Build auf, nicht erst live.
- Serverkomponenten wählen per `pickLocale(params.locale)`, Clientkomponenten per `useLanguage().language`. So bleibt der Text im Server-HTML (gut für SEO und LCP) statt erst nach dem Hydrieren.
- Header und Footer: bestehende `nav.*`- und `footer.*`-Schlüssel werden in die neue Struktur übernommen.
- DE führend in Sie-Form, EN und FR frei formuliert. Fachbegriffe: Objekt = site / site, Objektleitung = site manager / responsable de site, Leistungsverzeichnis = service specification / cahier des charges.
- Hart codiertes Deutsch, das zusätzlich behoben wird: `LanguageSwitcher.tsx:50` (aria-label), `erstgespraech/page.tsx:489-498` (Links ohne Sprachpräfix, „Mehr“), `PageHero`-Texte auf Pricing.
- Die vielen toten Schlüssel (`pricing.*`, `pricingPage.*`, `homeHero.*` mit alten Preisen, CRM, KI) werden nicht angefasst, aber im Bericht gelistet. Löschen erst nach Ihrem Okay.

---

## 4. Alle Stellen mit Preis- oder Feature-Angaben

**Ziel:** Jede Preisangabe kommt aus `components/site/pricing/plans.ts` oder stimmt mit ihr überein. In `plans.ts` werden Monats- und Jahrespreise explizit hinterlegt (69/59, 179/152, 249/212), nicht nur gerechnet, damit Rundung keine Abweichung erzeugt.

### 4.1 Live und korrekt (werden an `plans.ts` gebunden)

- `components/site/pricing/plans.ts:24-110`
- `app/[locale]/pricing/page.tsx:16-28` (Metadaten DE/EN/FR), `:45-95` (Product/Offer-JSON-LD). Ergänzung: Jahres-Offer je Tarif.
- `app/[locale]/pricing/layout.tsx:6-36`: doppelte Metadaten mit „Professional“, wird entfernt (die Seite überschreibt sie ohnehin).
- `components/site/home/HomePage.tsx:38` (FAQ)
- `components/StructuredData.tsx:115-190` (makesOffer, hasOfferCatalog), Name „Taskey Professional“ wird zu „Pro“.
- `lib/seo/guides.ts:73,86,105,118,137,150`
- `public/llms.txt:3,15,53,56`

### 4.2 Falsch, wird korrigiert

| Stelle | Problem |
|---|---|
| `plans.ts:36-37`, `pricing/page.tsx:54` | Personal- und Einsatzplanung im Beginner. Raus. |
| `plans.ts:50,53`, `pricing/page.tsx:66,101,108,115` (FAQ und FAQ-Schema), `HomePage.tsx:28`, `SolutionCards.tsx:22` | „Lohnabrechnung integriert/enthalten“. Wird zu „Lohnabrechnung optional über unseren Partner (Aufpreis), kommt bald“. |
| `plans.ts:90-92`, `pricing/page.tsx:90,100,107,114` | SSO/SAML, API, SLA für Enterprise. Liste `[PRÜFEN]`, ausgeblendet. |
| `StructuredData.tsx:251-255` | `AggregateOffer lowPrice 59`, `offerCount 4`, passt zu keinem echten Tarif. Wird aus `plans.ts` berechnet. |
| `public/llms-full.txt:133,268,283,331` | Erfundener Tarif „Einzelunternehmer 59 €“. Raus (auch nicht Zielgruppe). |
| `public/llms-full.txt:127,283` | „tägliche Kündbarkeit“. Wird zu „monatlich kündbar oder Jahresabo“. |
| `public/llms-full.txt:133`, `llms.txt:68,75`, `llms-full.txt:137,173,292` | CRM als live, SSO/API/SLA. Korrigiert bzw. „kommt bald“. |
| `public/llms.txt:79-84`, `llms-full.txt:147-150,235-238` | Wettbewerbernamen und Links auf nicht existierende Vergleichsseiten. Regel 4 sagt „nicht prominenter verlinken“. Vorschlag: tote Links entfernen, Namen bleiben vorerst. `[PRÜFEN]` |
| `lib/seo/guides.ts:86` | Beginner „deckt Einsatzplanung ab“. SEO-Seiten sollen inhaltlich unangetastet bleiben, aber das ist eine falsche Preisaussage. Vorschlag: nur diesen Halbsatz korrigieren. `[PRÜFEN]` |
| `lib/seo/guides.ts:86,118,150` vs. JSON-LD | Beginner „unter 15 Mitarbeitenden“ vs. „1 bis 5“. Widerspricht „unbegrenzt Mitarbeitende“. Gleiche Behandlung. |
| `app/[locale]/features/page.tsx:10` | Meta-Description nennt „Ausschreibungen“ als Funktion. Raus. |
| `kostenlos-starten/page.tsx:85,145,162,166,169,189,194` (je DE/EN/FR) | SSO, REST-API/Webhooks, „kostenlose Variante“, „Pläne mit mehr Mitarbeitenden“. Korrigieren. |
| `erstgespraech/page.tsx:94,116,123,143,182,…` | SSO/SLA-Aussagen. Bei Neugestaltung entfallen sie. |
| `support/page.tsx:49-62` | „garantierte Reaktionszeiten“ per SLA, „48 Stunden“. Korrigieren bzw. `[PRÜFEN]`. |
| `lib/landing/integrationStatus.ts:104-115` | Entra-ID-SSO „native“, SAP/Odoo/Personio „api“. Auf Integrationen-Seite sichtbar? Wird geprüft, ggf. `[PRÜFEN]`. |
| `PricingClosing.tsx:10`, `news/translations.ts:167,241` | „30 Tage“. Siehe E2. |
| `news/posts.ts:54,177,181` | „Taskey Share in allen Tarifen enthalten“, laut Preisen erst ab Pro. News ist geschützt: `[PRÜFEN]`, nur mit Ihrem Okay ändern. |
| `components/features/FeaturesInteractive.tsx:826-830` | Beispielrechnungen an „EDEKA“, „REWE“, „dm“ (wirkt wie Kundenliste). Durch neutrale Namen ersetzen. |
| `FeaturesInteractive.tsx:989` | „zertifizierte RZ“: Zertifikat nicht belegt. `[PRÜFEN]` |
| `public/llms.txt:59,65`, `llms-full.txt:70,194,196,277,289,310` | „rechtssicher“, „erfüllt die Dokumentationspflicht“. Wird zu „Nachweise, die Sie bei einer Prüfung direkt vorlegen können“. |

### 4.3 Nicht erreichbar (keine Änderung, nur Bericht)

`vergleich/*` (59 €, 48 Stunden, redirected), `lib/seo/branches.ts` (redirected), `pricing-client.tsx` (10 % Willkommensrabatt, CRM, Ausschreibungsportal), tote Übersetzungsschlüssel `pricing.card.start/grow/scale`, `-13 %`, `990 €`, `2.490 €`, `299 €/Woche`, „Starter kit from €9“.

---

## 5. `[PRÜFEN]`-Punkte (werden im Code markiert und bis zur Bestätigung nicht angezeigt)

1. Preise und Rabatt in `plans.ts` (Prompt 4.2, E5)
2. Testphase „14 Tage kostenlos testen“ (E2)
3. „Done-for-you Setup“ und jede Zeitangabe dazu (48 Stunden)
4. Enterprise-Funktionsliste (SSO/SAML, API, PMS, SLA)
5. Dauer des Erstgesprächs (Entwurf: 30 Minuten) und wer es führt
6. FAQ „Brauche ich eigene NFC-Tags?“ (Antwort fehlt, `HomePage.tsx:22` zeigt heute live „[ANTWORT]“)
7. Zeitangaben bei „So starten Sie“
8. Support-Zusage „Antwort typisch am selben Tag“ bzw. „Priorisierter Support“ (was genau)
9. „Standorte“ in Beginner und Pro: Gibt es dort einen Standort, oder fehlt die Funktion?
10. DATEV-Export erst ab Business, LexOffice-Export in welchem Tarif? (Startseite bewirbt beides allgemein)
11. Taskey Share ab Pro vs. News „in allen Tarifen“
12. Geodaten-Prüfung im Foto: genaue Formulierung zum Datenschutz der Mitarbeitenden
13. „zertifiziertes Rechenzentrum“
14. Wettbewerbernamen in `llms.txt` / `llms-full.txt`
15. Korrektur der Beginner-Aussagen in `lib/seo/guides.ts` (SEO-Seite)
16. „Made in Germany“ als Aussage (Footer/Nav im Entwurf)

---

## 6. Startseite: Reihenfolge und Texte (Auszug)

Wie im Prompt 6.2. Entscheidungen dazu:

- **H1:** Eyebrow „Software für Gebäudereinigung“ steht im `<h1>`, sichtbar über der Headline: `<h1><span>Software für Gebäudereinigung</span> Reinigung in einer Spur. Vom Objekt bis DATEV.</h1>`. Untertitel: „Die Software für Gebäudereinigungsbetriebe: NFC-Zeiterfassung, Einsatzplanung, Nachweise und Rechnungen in einer Plattform.“
- **Faktenleiste:** „NFC-Zeiterfassung im Objekt · Server in Deutschland · DATEV- und LexOffice-Export“ (Symbol beim Export kein Schloss).
- **Pillar „Belegbar“:** „fälschungssicher“ nur für NFC-Tags (laut Prompt belegt), nicht für „jede Minute“.
- **Beispieldaten:** gleiches Datum, passende Wochentage und Uhrzeiten über alle Tabs, sichtbar „Beispieldaten“. Keine Namen, die wie echte Personen wirken (der Entwurf nutzt Namen aus dem Demo-Workspace). Stattdessen Vorname plus Initiale.
- **FAQ:** Entwurf (6) + `HOME_FAQ` (5) zusammengeführt, Dubletten raus, FAQPage-Schema auf der Startseite (gibt es heute dort nicht).

---

## 7. SEO-Absicherung

- URL-Liste vorher: `relaunch/sitemap-urls-before.txt` (288 URLs). Erzeugt mit `node scripts/sitemap-urls.mjs`. Nachher dasselbe, `diff` muss leer sein.
- Keine neuen Routen. `/funktionen`, `/preise`, `/demo` nur als 301 in `next.config.ts` (DE und `/en`, `/fr`).
- `generateMetadata`, Canonicals, hreflang bleiben je Seite. Titel und Description werden nur geändert, wo sie falsche Fakten enthalten (Features: „Ausschreibungen“).
- Strukturierte Daten: FAQPage auf Start, Product/Offer auf Preise (Monat und Jahr), Breadcrumbs unverändert.
- Interne Links: Header und Footer verlinken Ratgeber, Rechner und News. Ein Linkprüfer (`scripts/check-links.mjs`) crawlt nach dem Build alle Sitemap-URLs und meldet tote interne `href`.
- `llms.txt` und `llms-full.txt` werden auf Fakten aus Abschnitt 4 des Prompts gebracht. IndexNow-Ping erst nach Livegang, nicht durch mich.

---

## 8. Performance und Barrierefreiheit

- Archivo über `next/font/google` statt `<link>`; Manrope-Link entfernen (wird nicht genutzt). Keine zusätzlichen Schriften.
- Hero ohne Bild: LCP ist die H1. HeroPixels-Canvas startet nach `requestIdleCallback`.
- Alles unterhalb des ersten Bildschirms mit schwerer Logik (`DashboardPreview`, `ShareSection`, `PlanFinder`) per `next/dynamic`, beim Scrollen geladen. Feste Höhen gegen CLS.
- Screenshots als AVIF/WebP mit `next/image` und `sizes`.
- Tabs, Mega-Menüs, Mobilmenü, Akkordeon: vollständige Tastaturbedienung, sichtbarer Fokus (`:focus-visible`-Ring in Blau), Kontraste mindestens AA (Grau `#c7c7cc` des Entwurfs für inaktive Tabs erreicht kein AA, wird dunkler).
- `prefers-reduced-motion`: alle Animationen (Canvas, NFC-Race, Laufband, Reveal) aus bzw. auf Standbild.

---

## 9. Umsetzung (nach Ihrem Okay)

Branch `relaunch/website-2026`, nach jedem Schritt `npm run build` und `npm run lint`, danach ein Commit:

1. Ausgangsstand sichern (E4)
2. Tokens, Basis-Styles, Schriften
3. Header, Footer, Mobilmenü, CTA-Leiste, `lib/track.ts`, Cookie-Optik
4. Startseite
5. Preise und `plans.ts`
6. Funktionen
7. Erstgespräch mit Formular und API-Route
8. Übrige Hauptseiten, Sichtprüfung der SEO-Vorlagen
9. EN und FR
10. Preise und Features repo-weit, `llms*.txt`, strukturierte Daten
11. Prüfungen (Prompt Abschnitt 9) und `RELAUNCH_REPORT.md`

---

## 10. Löschkandidaten (heute schon nicht mehr importiert)

Nichts davon wird ohne Ihr Okay gelöscht. Die vollständige Liste kommt in den Bericht. Heute bereits:

- **0 Byte (14):** `components/index.ts`, `DarkHeader.tsx`, `CookieBanner.tsx`, `home/FAQDiagonal.tsx`, `Contact.tsx`, `SectionDivider.tsx`, `ScrollLine.tsx`, `Testimonials.tsx`, `NFCSection.tsx`, `ReferralSection.tsx`, `ReferralStrip.tsx`, `useRevealOnScroll.ts`, `Branchen.tsx.new`, `Branchen.tsx.new2`
- **Nie importiert:** `components/AllInOneUSP.tsx`, `AnswerBox.tsx`, `CommunicationUSP.tsx`, `Footer.tsx`, `Header.tsx`, `TargetAudiences.tsx`; `components/home/` AblaufSection, AufEinenBlick, Branchen, FAQ, FeaturePreview, Hero, IntroVideo, iOSAppSection, LiveMargen, MigrationPromise, TaskeyShare, TaskeyShareDemo, apple/HomeShellApple, share/HomeShellShare, share/BuildingAutoDemo; `components/landing/CtaBand.tsx`, `LandingPageTemplate.tsx`; `components/schema/TestimonialReviews.tsx`; `components/seo/FeatureLandingPage.tsx`; `app/[locale]/pricing/pricing-client.tsx`, `features/features-client.tsx`, `features/features-client-apple.tsx`, `about/about-client.tsx`, `about/about-client-apple.tsx`, `partnerschaften/partnerschaften-client.tsx`; `lib/schema-blocks.ts`, `lib/content/contract.ts`
- **Nur über tote Dateien erreichbar:** `components/apple/*`, `components/FloorPlan/*` (three.js), `components/features/*Demo.tsx`, `components/home/problem/*`, `home/apple/AppScreenshotShowcase.tsx`, `home/RevealBlur.tsx`, `home/useParallax.ts`
