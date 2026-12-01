# Relaunch 2026 veröffentlichen: Checkliste

Für die Person mit Zugang zum Vercel-Projekt von taskeyapp.com.
Stand: 30.11.2026.

## 1. Was live gehen soll

- Branch: `relaunch/website-2026`
- Er baut direkt auf dem aktuellen `main` auf (GitHub `origin/main` und `basis/main`, beide `f0bd86d`). Ein Fast-Forward-Merge reicht, es gibt keine Konflikte.
- Enthalten ist auch der lokale Commit `d73e5b6` („Abos: Personal- und Einsatzplanung im Paket Beginner“). Dessen Preisinhalt ist durch den Relaunch überholt: Beginner hat keine Planung.
- Build: `npm run build` (Next.js 16). Lokal läuft er ohne Fehler, Lint meldet 0 Fehler.

## 2. Vor dem Deployment: Umgebungsvariablen in Vercel prüfen

| Variable | Wofür | Status |
|---|---|---|
| `SMTP_PASSWORD` | Gmail-App-Passwort von finolino9@gmail.com. Wird von Rechner-Mail und dem **neuen Erstgespräch-Formular** genutzt. | vermutlich schon gesetzt (Rechner nutzt sie bereits) |
| `ERSTGESPRAECH_MAIL_TO` | Wer die Erstgespräch-Anfragen bekommt | **nicht setzen** (oder auf info@taskeyapp.com). Ohne Wert geht die Mail an info@taskeyapp.com |
| `ERSTGESPRAECH_MAIL_FROM` | Absender | optional. Ohne Wert gilt finolino9@gmail.com |
| `INDEXNOW_SECRET`, `INDEXNOW_KEY` | IndexNow-Ping | unverändert |

## 3. Deployment

1. Branch mergen (`main` ← `relaunch/website-2026`) oder in Vercel den Branch als Production deployen.
2. Den Build in Vercel abwarten.

## 4. Direkt nach dem Livegang testen

- [ ] Startseite, `/features`, `/pricing`, `/erstgespraech`, `/integrationen`, `/about`, `/kostenlos-starten`, `/support`, `/kunden`, `/partnerschaften` laden, jeweils auch unter `/en` und `/fr`.
- [ ] **Erstgespräch-Formular** auf `/erstgespraech` mit Testdaten absenden. Die Mail muss beim Empfänger ankommen.
- [ ] Cookie-Banner erscheint. Nach „Nur notwendige“ werden keine Analytics geladen.
- [ ] Weiterleitungen geben 301 zurück: `/funktionen` → `/features`, `/preise` → `/pricing`, `/demo` → `/erstgespraech`, `/enterprise` → `/erstgespraech`, `/features/live-margen` → `/features#finanzen`.
- [ ] `https://www.taskeyapp.com/sitemap.xml` liefert dieselben 288 URLs wie vorher (Liste: `relaunch/sitemap-urls-before.txt`).
- [ ] `robots.txt`, `llms.txt`, `llms-full.txt` sind erreichbar.
- [ ] Sprachumschalter wechselt auf jeder Seite korrekt.
- [ ] Lighthouse mobil gegen die echte Domain messen. Lokal lag Performance bei 85 bis 91, CLS bei 0.

## 5. Danach

- [ ] IndexNow anstoßen: `npm run indexnow:ping`. Alternativ die Sitemap in der Google Search Console neu einreichen.
- [ ] Umami-Ereignisse einrichten, siehe `relaunch/AUFGABE-tracking.md`.

## 6. Offen, aber kein Hindernis

Diese Punkte sind auf der Seite ausgeblendet und im Code mit `[PRÜFEN]` markiert. Die Liste steht in `RELAUNCH_REPORT.md`, Abschnitt 5. Dazu gehören:

- Dauer des Erstgesprächs
- Support-Zeiten
- Wer die NFC-Tags stellt
- Testimonials
- Enterprise-Umfang
- Provisionen
- Die fünf Integrationen

Die Dashboard-Screenshots stammen aus einem Test-Workspace. Sie sollten später ersetzt werden.

## 7. Zurück zum alten Stand

Falls etwas schiefgeht: In Vercel das vorherige Production-Deployment wieder auf „Promote to Production“ setzen. Oder `main` auf `f0bd86d` zurücksetzen.
