# Relaunch taskeyapp.com 2026: Bericht

Branch: `relaunch/website-2026` (von `main` abgezweigt, nicht gepusht, nicht gemergt).
Stand: 30.11.2026.

## 1. Was gemacht wurde

| Schritt | Commit | Inhalt |
|---|---|---|
| 1 | `a13a53a` | Design-Tokens `--tks-*`, Archivo und Inter über `next/font`, einheitliche Buttons |
| 2 | `09d5313` | Header, Footer, Mobilmenü, CTA-Leiste, Tracking (`lib/track.ts`), Cookie-Banner nur optisch |
| 3 | `ffce3d3` | Startseite mit Pixel-Hero, Säulen-Tabs, Dashboard-Demo, Taskey Share, Hosting-Karte, Nachweise, FAQ |
| 4 | `a3abe5f` | Preisseite mit Jahres-/Monatsumschalter, Vergleichstabelle, Tarifrechner, Product-Schema |
| 5 | `0540775` | Funktionsseite |
| 6 | `07a585e` | Erstgespräch-Seite mit Formular und API-Route, Pixel-Hero auf Integrationen und Über uns |
| 7 | `e0725f7` | Integrationen, Über uns, Kostenlos starten, Support, Kunden, Partnerschaften; Sichtprüfung SEO-Seiten |
| 8 und 9 | `963e090` | Sprachprüfung EN/FR; Preise und Funktionen repo-weit, Strukturdaten, `llms.txt`, 301-Weiterleitungen |
| | `03ea2f0` | Doppelte Titelendung „\| Taskey \| Taskey“ behoben, Rollen auf Über uns entfernt |
| Endkontrolle | siehe Git-Log | Lint-Fehler behoben, tote Links umgeleitet, Metadaten im `<head>`, Ladegewicht reduziert |

Alle Seiten in Deutsch (Sie-Form), Englisch und Französisch. Primärer Button überall „Erstgespräch buchen“ (→ `/erstgespraech`), sekundär „Kostenlos starten“ (→ Signup).

## 2. Feste Regeln: Ergebnis

- **URLs:** Keine bestehende URL geändert. Neu nur 301-Weiterleitungen: `/funktionen` → `/features`, `/preise` → `/pricing`, `/demo` → `/erstgespraech` (jeweils auch `/en`, `/fr`).
- **Sitemap:** vorher und nachher identisch (`relaunch/sitemap-urls-before.txt` gegen `relaunch/sitemap-urls-after.txt`, 288 URLs).
- **SEO:** `generateMetadata`, Canonicals, hreflang, `robots.ts`, `StructuredData`, Breadcrumbs, FAQ-Schema, IndexNow unverändert in Funktion. Metadaten werden jetzt immer direkt im `<head>` ausgeliefert (`htmlLimitedBots` in `next.config.ts`), vorher streamte Next.js 16 sie nachträglich.
- **Geschützte SEO-Seiten** (Rechner, Ratgeber, Lösungen, Städte, Probleme, News, DATEV, Google Kalender, GEO): Inhalt unverändert, nur neuer Header, Footer und Grundstile. Ausnahmen, nur sachlich falsche Angaben zu Preis, Test und Umfang (Schritt 9), siehe Abschnitt 4.
- **Vergleich/Marktvergleich:** nicht angefasst, nicht prominenter verlinkt. Aus `llms.txt` entfernt.
- **Testimonials:** `SHOW_TESTIMONIALS = false` (`components/site/home/HomePage.tsx`).
- **Cookie-Consent:** Logik unverändert, nur Optik. Tracking erst nach Einwilligung.
- **Keine erfundenen Inhalte:** Unsicheres ist mit `[PRÜFEN]` im Code markiert und live ausgeblendet (Abschnitt 5).

## 3. Messwerte

### Lighthouse (mobil, simuliert, lokal gegen Produktions-Build)

| Seite | Performance | Barrierefreiheit | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 91 | 100 | 100 | 100 | 3,5 s | 0 | 40 ms |
| `/pricing` | 86 | 99 | 100 | 100 | 4,1 s | 0 | 60 ms |
| `/features` | 90 | 96 | 100 | 100 | 3,6 s | 0 | 30 ms |
| `/erstgespraech` | 87 | 100 | 100 | 100 | 4,1 s | 0 | 10 ms |
| `/integrationen` | 87 | 100 | 100 | 100 | 4,0 s | 0 | 10 ms |
| `/about` | 85 | 96 | 100 | 100 | 4,2 s | 0 | 10 ms |
| `/kostenlos-starten` | 87 | 100 | 100 | 100 | 4,1 s | 0 | 10 ms |
| `/support` | 86 | 100 | 100 | 100 | 4,1 s | 0 | 10 ms |

**Ziele:** CLS < 0,1 erreicht (überall 0). Performance ≥ 90 nur auf Start- und Funktionsseite erreicht, sonst 85 bis 87. LCP < 2,5 s in der Lighthouse-Simulation **nicht erreicht** (3,5 bis 4,2 s). SEO stieg von 92 auf 100 (Metadaten jetzt im `<head>`).

Ladegewicht reduziert in der Endkontrolle:
- Alte Übersetzungsdateien (rund 60 KB komprimiert) wurden auf jeder Seite mitgeladen, obwohl keine aktive Seite sie nutzt. Entfernt aus dem Client-Bundle (`context/LanguageContext.tsx`), die Dateien bleiben erhalten.
- Handbuchsuche auf Support lädt `handbook.json` (rund 120 KB) erst bei Benutzung, nicht beim Seitenaufruf.

Im echten Browser (ohne Simulation) erscheint das größte Element (die Überschrift) nach 140 bis 200 ms. Der höhere LCP-Wert von Lighthouse entsteht durch die Simulation eines langsamen Mobilnetzes, in der alles früh geladene JavaScript mitzählt. Größter verbleibender Block ist das React/Next.js-Grundgerüst.

### Weitere Prüfungen

- **Build:** erfolgreich. **TypeScript:** ohne Fehler.
- **Lint:** 0 Fehler (vorher 13 alte Fehler, behoben in `context/LanguageContext.tsx`, `components/Header.tsx`, `components/TargetAudiences.tsx`, `components/apple/AppleTile.tsx`, `components/home/iOSAppSection.tsx`). 19 Warnungen bleiben (ungenutzte eslint-Kommentare u. Ä.).
- **Links:** alle internen Links auf allen 288 Sitemap-Seiten geprüft. 27 tote Links (404) aus Ratgeber- und Problem-Texten auf nie vorhandene Seiten (`/features/live-margen`, `/enterprise` u. a.) per 301 auf die passenden Abschnitte umgeleitet. Danach 0 Fehler.
- **Texte auf allen Hauptseiten (DE/EN/FR):** keine Gedankenstriche, keine Du-Form, keine alten Preise, nicht „Professional“, nicht „30 Tage“, nicht „48 Stunden“, nicht „Lohnabrechnung integriert“, keine Treffer für Vela, inference, melious.
- **Titel:** alle 288 Seiten geprüft, Marke nur noch einmal am Ende.
- **Screenshots:** `relaunch/screenshots/final/` (1440, 768, 390 px).

## 4. Entfernte oder korrigierte Aussagen

Nicht bestätigt oder falsch, daher entfernt:
- Lohnabrechnung im Tarif Pro enthalten (jetzt: kommt bald, über Partner, gegen Aufpreis)
- Tarif „Einzelunternehmer 59 €“, Tarifname „Professional“, „ab 59 €“ in den Strukturdaten
- „Kostenloser Account“, „ohne Kreditkarte“, „30 Tage“ Test (jetzt überall 14 Tage)
- „Setup unter 10 Minuten“, „Done-for-You in 48 Stunden“, CSV-Import
- SSO, SAML, REST API, Webhooks, Audit-Log, SLA, Account-Manager
- Antwortzeiten („am selben Tag“, „wenige Stunden“), Uhrzeiten (8 bis 18 und 9 bis 18 Uhr widersprachen sich)
- App-Sprachen Türkisch, Russisch, Polnisch; Offline-Betrieb; Ticketfunktion; GPS; „Mindestlohn-konform §17 MiLoG“; „wetterfest“
- „AV-Vertrag“, „Pay per active site“, „Soloselbstständige“, „Taskey in Zahlen“
- Integrationen SAP, Odoo, Personio, Microsoft Entra ID, Power BI (Einträge bleiben in `lib/landing/integrationStatus.ts` mit `verified: false`)
- Partnerprogramm: „20 % Provision“, „12+ Monate, Lifetime“, Partner-Dashboard
- „Ausschreibungen“ in der Beschreibung der Funktionsseite
- „30 Min“ in Titel und Beschreibung der Erstgespräch-Seite

## 5. Offen: bitte prüfen (`[PRÜFEN]` im Code)

| Punkt | Datei |
|---|---|
| Empfänger der Erstgespräch-Anfragen. Standard wie Partneranfragen (`fynnschulzonline@gmail.com`), änderbar per `ERSTGESPRAECH_MAIL_TO`. Echter Versand braucht `SMTP_PASSWORD` auf dem Server, lokal nicht getestet. | `app/api/erstgespraech/route.ts` |
| Dauer des Erstgesprächs | `components/site/i18n/erstgespraech.ts` |
| Dauer je Schritt „So starten Sie“ | `components/site/home/HomePage.tsx` |
| FAQ: Wer stellt die NFC-Tags, was kosten sie? | `components/site/i18n/home.ts` |
| Testimonials: echte, freigegebene Zitate | `components/site/home/HomePage.tsx` |
| Leistungsumfang Enterprise | `components/site/pricing/PricingPlans.tsx` |
| Kreditkarte beim Test nötig? Datenimport? | `components/site/i18n/start.ts` |
| Support: Erreichbarkeit und Antwortzeit | `app/[locale]/support/page.tsx` |
| Partnerprogramm: Provision, Laufzeit, Dashboard | `components/site/partner/PartnerContent.tsx` |
| Fünf Integrationen bestätigen | `lib/landing/integrationStatus.ts` |
| Funktionen in den Strukturdaten (Offline, App-Sprachen, Tickets, MiLoG) | `components/StructuredData.tsx` |

## 6. Bewusst nicht geändert (geschützte Inhalte)

- **Google-Kalender-Sync** ist in Du-Form geschrieben („Verbinde deinen Google Kalender“).
- **News-Artikel** enthalten Gedankenstriche und teils Du-Form; ein Artikel nennt ein „Starter-Paket“.
- **News „Taskey Enterprise ist da“ und „NFC-Tags jetzt in jedem Tarif inklusive“:** bitte inhaltlich prüfen.
- **`/integrationen/datev`** und einige News-Titel gibt es nur auf Deutsch.
- **AGB** nennen ein SLA (Rechtstext). **App-Datenschutz:** „Löschung innerhalb 30 Tagen“ ist eine Löschfrist.
- **`/loesungen/*`** steht in der Sitemap, leitet aber schon vor dem Relaunch auf die Startseite weiter. Sitemap blieb wie vorgegeben unverändert. Empfehlung: diese URLs aus der Sitemap nehmen.
- **Strukturdaten Über uns:** Rollen (CEO, CTO, Finanzen & Akquise) bleiben als `jobTitle` erhalten, auf der Seite sind sie entfernt.

## 7. Empfehlungen

1. **Dashboard-Screenshots ersetzen:** Sie stammen aus einem Test-Workspace (Namen wie „Apple Tester“, „dd dd“, negative Margen). Besser aus einem gepflegten Demo-Workspace neu aufnehmen.
2. **`[PRÜFEN]`-Punkte** aus Abschnitt 5 klären; die Inhalte lassen sich dann mit wenigen Zeilen einschalten.
3. **Tracking:** Aufgabe für die Umami-Einrichtung liegt in `relaunch/AUFGABE-tracking.md`.
4. **Vor dem Livegang:** `SMTP_PASSWORD` und ggf. `ERSTGESPRAECH_MAIL_TO` auf dem Server setzen und eine Testanfrage über `/erstgespraech` schicken.
5. **Lighthouse nach dem Deployment** noch einmal gegen die echte Domain messen (CDN, Kompression und HTTP/2 verbessern die Werte meist).

## 8. Vermutlich ungenutzte Dateien (nicht gelöscht)

Diese Dateien werden von keiner Seite mehr eingebunden. Nichts wurde gelöscht. Bitte vor dem Löschen kurz gegenprüfen.

- Alte Seiten-Clients: `app/[locale]/about/about-client.tsx`, `about-client-apple.tsx`, `features/features-client.tsx`, `features-client-apple.tsx`, `partnerschaften/partnerschaften-client.tsx`, `partnerschaften-client-apple.tsx`, `pricing/pricing-client.tsx`
- Alter Rahmen: `components/Header.tsx`, `components/Footer.tsx`, `components/DarkHeader.tsx`, `components/CookieBanner.tsx`, `components/site/SiteHeader.tsx` und `SiteFooter.tsx` (nur gegenseitig eingebunden)
- Alte Startseite: `components/home/` (`Hero`, `AblaufSection`, `AufEinenBlick`, `Branchen`, `Contact`, `FAQ`, `FAQDiagonal`, `FeaturePreview`, `IntroVideo`, `LiveMargen`, `MigrationPromise`, `NFCSection`, `ReferralSection`, `ReferralStrip`, `ScrollLine`, `SectionDivider`, `TaskeyShare`, `TaskeyShareDemo`, `Testimonials`, `iOSAppSection`, `useRevealOnScroll`, `apple/HomeShellApple`, `share/BuildingAutoDemo`, `share/HomeShellShare`)
- Sonstige: `components/AllInOneUSP.tsx`, `AnswerBox.tsx`, `CommunicationUSP.tsx`, `TargetAudiences.tsx`, `components/index.ts`, `components/landing/CtaBand.tsx`, `LandingPageTemplate.tsx`, `components/schema/TestimonialReviews.tsx`, `components/seo/FeatureLandingPage.tsx`, `lib/content/contract.ts`, `lib/schema-blocks.ts`
- Zwischenstände des Relaunchs: `components/site/InEveryPlan.tsx`, `PageHero.tsx`, `about/Reveal.tsx`, `features/FeaturesTabs.tsx`, `home/HomeProblem.tsx`, `home/HomeWords.tsx`, `integrationen/IntegrationRegister.tsx`, `integrationen/SolutionCards.tsx`, `pricing/PricingClosing.tsx`
- Alte Übersetzungsdateien `context/translations/de|en|fr.ts` werden nur noch von diesen Altdateien gebraucht.
