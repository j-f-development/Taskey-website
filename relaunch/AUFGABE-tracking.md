# Aufgabe: Klick-Events im eigenen Tracker (analytics.taskeyapp.com)

**Worum geht es?**
Die neue Website soll messen, wie viele Besucher auf „Erstgespräch buchen“ und „Kostenlos starten“ klicken, das Formular für das Erstgespräch absenden oder Telefon und E-Mail anklicken. Die Events gehen an Umami. Sie sollen aber auch in unserem eigenen Tracker landen, der heute schon nach Cookie-Einwilligung auf der Website geladen wird:

```html
<script src="https://analytics.taskeyapp.com/t.js" data-site="DDyPKtQYMnEe"></script>
```

**Was ich von dir brauche:**

1. Kann `t.js` eigene Events empfangen (nicht nur Seitenaufrufe)? Falls nein: Wie aufwendig wäre das?
2. Wie sieht der Aufruf aus? Zum Beispiel `window.taskeyAnalytics.track("cta_erstgespraech_click", { page: "/pricing", position: "hero" })`, oder per Attribut am Link (`data-event="..."`)?
3. Welche Einschränkungen gibt es bei Event-Namen und Parametern (Zeichen, Länge, Anzahl Parameter)?
4. Wo sehe ich die Events danach im Dashboard?

**Diese Events sind geplant** (jeweils mit den Parametern `page` = Pfad der Seite und `position` = Stelle auf der Seite, z. B. `header`, `hero`, `closing`, `mobile_bar`):

| Event | Auslöser |
|---|---|
| `cta_erstgespraech_click` | Klick auf „Erstgespräch buchen“ |
| `cta_signup_click` | Klick auf „Kostenlos starten“ |
| `form_erstgespraech_submit` | Formular für das Erstgespräch erfolgreich abgeschickt |
| `contact_phone_click` | Klick auf die Telefonnummer |
| `contact_email_click` | Klick auf die E-Mail-Adresse |

**Wichtig:** Events werden nur gesendet, wenn der Besucher der Statistik im Cookie-Banner zugestimmt hat.

Kurze Antwort mit einem Code-Beispiel reicht, den Einbau übernehme ich.
