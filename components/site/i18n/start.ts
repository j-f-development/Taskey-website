import type { Locale } from "@/lib/i18n-metadata";

/* ==================================================================
   /kostenlos-starten: 14 Tage testen. Platzhalter {days}, {price}.
   Entfernt, weil nicht bestätigt: „kostenloser Account“, „Keine Kreditkarte“,
   „Setup unter 10 Minuten“, CSV-Import, SSO, REST API, Webhooks, Audit-Log,
   „30-Minuten-Erstgespräch“.
   [PRÜFEN: Ist für den Test eine Kreditkarte nötig? Gibt es einen Datenimport?
   Wenn ja, als FAQ ergänzen]
   ================================================================== */

const de = {
  crumb: "Kostenlos starten",
  hero: {
    eyebrow: "{days} Tage kostenlos testen",
    title: "Account erstellen und direkt loslegen.",
    text: "Zeiterfassung, Planung, Nachweise, Angebote und Rechnungen sind ab dem ersten Login da. Im Browser und in der App, ohne Installation.",
  },
  steps: {
    title: "In drei Schritten im Betrieb",
    items: [
      { title: "Account erstellen", text: "E-Mail und Firma angeben, Workspace öffnen." },
      { title: "Objekte und Team anlegen", text: "Ihre Objekte, Mitarbeitenden und Auftraggeber eintragen. Mitarbeitende sind in jedem Tarif unbegrenzt." },
      { title: "Loslegen", text: "Erste Einsätze planen, NFC-Tags im Objekt anbringen, Ihr Team stempelt mit dem Smartphone ein." },
    ],
  },
  value: {
    title: "Was Sie im Test nutzen",
    items: [
      { title: "NFC-Zeiterfassung", text: "Fälschungssichere Tags im Objekt. Zeit, Ort und Person sind nachweisbar erfasst, mit Fotonachweis.", href: "/features#zeiterfassung" },
      { title: "Personal- und Einsatzplanung", text: "Schichten per Drag and Drop planen, Ausfälle schnell umplanen.", href: "/features#personalplanung" },
      { title: "Angebote, Rechnungen, E-Rechnung", text: "Kalkulation nach Leistungswerten, Angebote, Rechnungen als XRechnung und ZUGFeRD, Mahnwesen.", href: "/features#finanzen" },
      { title: "Taskey Share", text: "Add-on: Ihre Auftraggeber sehen Nachweise und den Grundriss ihres Objekts und melden Anliegen per Ticket.", href: "/features#taskey-share" },
    ],
    more: "Mehr erfahren",
  },
  price: {
    title: "Nach dem Test ab {price} im Monat.",
    text: "Sie entscheiden nach {days} Tagen, ob und mit welchem Tarif Sie weitermachen. Server in Deutschland, DSGVO-konform.",
    link: "Alle Tarife ansehen",
  },
  faq: {
    title: "Häufige Fragen",
    items: [
      {
        q: "Wie lange kann ich Taskey kostenlos testen?",
        a: "{days} Tage. In dieser Zeit nutzen Sie Taskey mit Ihren echten Objekten und Ihrem Team.",
      },
      {
        q: "Brauche ich eine Installation oder einen Server?",
        a: "Nein. Taskey läuft im Browser und als App auf dem Smartphone. Die Server stehen in Deutschland, der Betrieb ist DSGVO-konform.",
      },
      {
        q: "Was passiert nach dem Test?",
        a: "Sie entscheiden, ob und mit welchem Tarif Sie weitermachen. Die Tarife beginnen bei {price} im Monat.",
      },
      {
        q: "Lohnt sich trotzdem ein Erstgespräch?",
        a: "Wenn Sie möchten, ja. Im Erstgespräch beraten wir Sie zu Ihren Abläufen und zeigen Ihnen, wie Sie Taskey in Ihrem Betrieb einführen.",
      },
    ],
  },
  closing: {
    title: "Sehen Sie Ihren Betrieb in Taskey.",
    text: "{days} Tage kostenlos testen oder zuerst mit uns sprechen.",
  },
};

export type StartCopy = typeof de;

const en: StartCopy = {
  crumb: "Start for free",
  hero: {
    eyebrow: "Try free for {days} days",
    title: "Create an account and get started.",
    text: "Time tracking, scheduling, proof of service, quotes and invoices are there from the first login. In the browser and in the app, no installation.",
  },
  steps: {
    title: "Up and running in three steps",
    items: [
      { title: "Create an account", text: "Enter your email and company, open your workspace." },
      { title: "Add sites and team", text: "Enter your sites, staff and clients. Employees are unlimited on every plan." },
      { title: "Get started", text: "Plan the first shifts, put NFC tags on site, your team clocks in with a smartphone." },
    ],
  },
  value: {
    title: "What you use during the trial",
    items: [
      { title: "NFC time tracking", text: "Tamper-proof tags on site. Time, place and person are recorded with photo proof.", href: "/features#zeiterfassung" },
      { title: "Staff and shift planning", text: "Plan shifts with drag and drop, reschedule absences quickly.", href: "/features#personalplanung" },
      { title: "Quotes, invoices, e-invoicing", text: "Costing by performance values, quotes, invoices as XRechnung and ZUGFeRD, dunning.", href: "/features#finanzen" },
      { title: "Taskey Share", text: "Add-on: your clients see proof of service and the floor plan of their site and raise issues as tickets.", href: "/features#taskey-share" },
    ],
    more: "Learn more",
  },
  price: {
    title: "After the trial from {price} per month.",
    text: "After {days} days you decide whether and with which plan you continue. Servers in Germany, GDPR compliant.",
    link: "See all plans",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      { q: "How long can I try Taskey for free?", a: "{days} days. During this time you use Taskey with your real sites and your team." },
      { q: "Do I need an installation or a server?", a: "No. Taskey runs in the browser and as a smartphone app. Servers are in Germany, operation is GDPR compliant." },
      { q: "What happens after the trial?", a: "You decide whether and with which plan you continue. Plans start at {price} per month." },
      { q: "Is an intro call still worthwhile?", a: "If you like, yes. In the intro call we advise you on your processes and show you how to roll out Taskey in your business." },
    ],
  },
  closing: {
    title: "See your business in Taskey.",
    text: "Try free for {days} days or talk to us first.",
  },
};

const fr: StartCopy = {
  crumb: "Démarrer gratuitement",
  hero: {
    eyebrow: "{days} jours d’essai gratuit",
    title: "Créez un compte et démarrez.",
    text: "Pointage, planning, preuves, devis et factures sont disponibles dès la première connexion. Dans le navigateur et dans l’app, sans installation.",
  },
  steps: {
    title: "Opérationnel en trois étapes",
    items: [
      { title: "Créer un compte", text: "Indiquez votre e-mail et votre entreprise, ouvrez votre espace." },
      { title: "Ajouter sites et équipe", text: "Saisissez vos sites, salariés et clients. Les salariés sont illimités dans chaque formule." },
      { title: "Démarrer", text: "Planifiez les premières interventions, posez les tags NFC sur site, votre équipe pointe avec son smartphone." },
    ],
  },
  value: {
    title: "Ce que vous utilisez pendant l’essai",
    items: [
      { title: "Pointage NFC", text: "Tags infalsifiables sur site. Heure, lieu et personne sont enregistrés avec preuve photo.", href: "/features#zeiterfassung" },
      { title: "Planning du personnel", text: "Planifiez par glisser-déposer, réorganisez rapidement en cas d’absence.", href: "/features#personalplanung" },
      { title: "Devis, factures, facture électronique", text: "Chiffrage par rendements, devis, factures XRechnung et ZUGFeRD, relances.", href: "/features#finanzen" },
      { title: "Taskey Share", text: "Option : vos clients voient les preuves et le plan de leur site et signalent leurs demandes par ticket.", href: "/features#taskey-share" },
    ],
    more: "En savoir plus",
  },
  price: {
    title: "Après l’essai, à partir de {price} par mois.",
    text: "Après {days} jours, vous décidez si vous continuez et avec quelle formule. Serveurs en Allemagne, conforme RGPD.",
    link: "Voir toutes les formules",
  },
  faq: {
    title: "Questions fréquentes",
    items: [
      { q: "Combien de temps puis-je essayer Taskey gratuitement ?", a: "{days} jours. Pendant ce temps, vous utilisez Taskey avec vos vrais sites et votre équipe." },
      { q: "Faut-il une installation ou un serveur ?", a: "Non. Taskey fonctionne dans le navigateur et en app sur smartphone. Les serveurs sont en Allemagne, conformes au RGPD." },
      { q: "Que se passe-t-il après l’essai ?", a: "Vous décidez si vous continuez et avec quelle formule. Les formules commencent à {price} par mois." },
      { q: "Un premier échange est-il quand même utile ?", a: "Si vous le souhaitez, oui. Nous vous conseillons sur vos processus et vous montrons comment déployer Taskey dans votre entreprise." },
    ],
  },
  closing: {
    title: "Voyez votre entreprise dans Taskey.",
    text: "Essayez gratuitement pendant {days} jours ou parlez-nous d’abord.",
  },
};

export const START: Record<Locale, StartCopy> = { de, en, fr };
