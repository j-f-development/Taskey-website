import type { Locale } from "@/lib/i18n-metadata";

/* ==================================================================
   Funktionsseite /features. Je Hauptfunktion: Problem, Lösung, echter
   Screenshot, weiterführender Link. IDs = Anker aus dem Mega-Menü.
   Nur bestätigte Funktionen; „Kommt bald“ steht getrennt.
   ================================================================== */

type Main = {
  id: "zeiterfassung" | "personalplanung" | "finanzen" | "taskey-share";
  eyebrow: string;
  title: string;
  problem: string;
  points: string[];
  img: string;
  alt: string;
  link: { href: string; label: string };
};

const de = {
  crumb: "Funktionen",
  hero: {
    eyebrow: "Funktionen",
    title: "Alles für Ihren Reinigungsbetrieb. In einer Plattform.",
    text: "Vom Check-in im Objekt bis zur Rechnung an DATEV: Zeiterfassung, Planung, Nachweise und Finanzen nutzen dieselben Daten. Im Browser und als mobile App.",
    shotAlt: "Mitarbeitendenübersicht im Taskey-Dashboard",
  },
  jump: "Direkt zu",
  problemLabel: "Das Problem",
  solutionLabel: "Mit Taskey",
  screenshotNote: "Screenshot aus dem Taskey-Dashboard",
  main: [
    {
      id: "zeiterfassung",
      eyebrow: "Zeiterfassung",
      title: "Jede Minute erfasst. Direkt im Objekt.",
      problem: "Stundenzettel kommen zu spät, unleserlich oder gar nicht. Am Monatsende tippt jemand alles ab, und bei Rückfragen fehlt der Beleg.",
      points: [
        "Einchecken per NFC-Tag im Raum, ohne Papier",
        "Fälschungssichere Tags, der Standort wird über die Geodaten im Foto geprüft",
        "Live-Übersicht, wer gerade wo im Einsatz ist",
        "Zeiten fließen direkt in Rechnung und Export",
      ],
      img: "/screenshots/web/zeiterfassung.webp",
      alt: "Zeiterfassung mit aktiven Sitzungen im Taskey-Dashboard",
      link: { href: "/ratgeber/nfc-tags-in-der-reinigung", label: "Ratgeber: NFC-Tags in der Reinigung" },
    },
    {
      id: "personalplanung",
      eyebrow: "Personal- und Einsatzplanung",
      title: "Ausfälle sehen. Sofort umplanen.",
      problem: "Schichten werden per WhatsApp verteilt. Fällt jemand aus, merkt es der Auftraggeber oft vor Ihnen.",
      points: [
        "Wochen-, Tages- und Monatsansicht für alle Objekte",
        "Schichten per Drag and Drop verschieben",
        "Abwesenheiten und Krankmeldungen direkt im Plan",
        "Auslastung pro Mitarbeitendem in Stunden",
      ],
      img: "/screenshots/web/personalplanung.webp",
      alt: "Wochenplan der Personalplanung im Taskey-Dashboard",
      link: { href: "/ratgeber/digitaler-dienstplan-einfuehren", label: "Ratgeber: Digitalen Dienstplan einführen" },
    },
    {
      id: "finanzen",
      eyebrow: "Finanzen",
      title: "Wissen, welches Objekt sich lohnt.",
      problem: "Kalkulation in Excel, Rechnungen im nächsten Programm, Zahlen erst vom Steuerberater. Ob ein Objekt Geld bringt, bleibt Bauchgefühl.",
      points: [
        "Kalkulation nach Leistungswerten und Raumbuch",
        "Angebote, Rechnungen und Mahnwesen",
        "E-Rechnung nach XRechnung und ZUGFeRD",
        "Live-Margen pro Objekt",
        "GoBD-konforme Archivierung",
        "Export an DATEV und LexOffice",
      ],
      img: "/screenshots/web/finanzen.webp",
      alt: "Finanzübersicht mit Einnahmen, Ausgaben und Ergebnis im Taskey-Dashboard",
      link: { href: "/integrationen/datev", label: "Mehr zur DATEV-Anbindung" },
    },
    {
      id: "taskey-share",
      eyebrow: "Taskey Share · Add-on",
      title: "Gute Arbeit darf sichtbar sein.",
      problem: "„Ihr wart gar nicht da.“ Ohne Belege steht Aussage gegen Aussage, und die Beziehung zum Auftraggeber leidet.",
      points: [
        "Add-on: Kundendashboard mit Ticketsystem, in jedem Tarif zubuchbar",
        "Eigener Zugang für Ihren Auftraggeber, pro Objekt",
        "Grundriss mit Raumstatus in Echtzeit",
        "Meldungen und Tickets direkt am Raum",
        "Foto-Nachweis zu jeder erledigten Leistung",
      ],
      img: "",
      alt: "",
      link: { href: "/ratgeber/kundenportal-fuer-reinigungsfirma-einfuehren", label: "Ratgeber: Kundenportal einführen" },
    },
  ] as Main[],
  more: {
    title: "Und noch mehr in derselben Plattform",
    items: [
      { title: "Objektverwaltung", text: "Alle Objekte mit Räumen und Leistungen an einem Ort." },
      { title: "Foto-Nachweise", text: "Jede Leistung mit Raum, Uhrzeit und Kürzel belegt." },
      { title: "Materialverwaltung", text: "Material und Bestand im Blick." },
      { title: "Subunternehmer", text: "Ein eigener Bereich für Ihre Subunternehmer." },
      { title: "Abwesenheiten", text: "Urlaub und Krankmeldungen gesammelt planen." },
      { title: "Server in Deutschland", text: "Datenhaltung ausschließlich in Deutschland, nach DSGVO." },
    ],
  },
  apps: {
    title: "Im Browser und als mobile App.",
    text: "Die Objektleitung plant im Browser, Ihr Team checkt mit dem Smartphone im Objekt ein. Ein Login, dieselben Daten.",
    shotAlt: "Abwesenheiten im Taskey-Dashboard",
  },
  soon: {
    title: "Kommt bald",
    text: "Daran arbeiten wir gerade. Diese Funktionen sind noch nicht verfügbar.",
    items: [
      { title: "CRM", text: "Kunden, Kontakte und Chancen direkt in Taskey verwalten." },
      { title: "KI-Abgleich für Ausschreibungen", text: "Passende Ausschreibungen schneller finden und einschätzen." },
      { title: "Lohnabrechnung über Partner", text: "Optional zubuchbar ab Pro, gegen Aufpreis. Nicht im Grundpreis enthalten." },
    ],
    badge: "Kommt bald",
  },
  faqTitle: "Fragen zu den Funktionen",
  faq: [
    { q: "Wie funktioniert die NFC-Zeiterfassung in Taskey?", a: "Im Objekt hängen NFC-Tags. Ihre Mitarbeitenden halten das Smartphone an den Tag und stempeln so ein und aus. Die Tags sind fälschungssicher, zusätzlich prüft Taskey den Standort über die Geodaten im Foto-Nachweis." },
    { q: "Kann ich Schichten für mehrere Objekte gleichzeitig planen?", a: "Ja. In der Personalplanung sehen Sie alle Mitarbeitenden und Objekte in der Wochen-, Tages- oder Monatsansicht und verschieben Schichten per Drag and Drop. Die Personalplanung ist ab dem Tarif Pro enthalten." },
    { q: "Wie funktioniert der Export an DATEV und LexOffice?", a: "Taskey exportiert Rechnungen, Belege und Zahlen an DATEV und LexOffice. Ihre Buchhaltung bleibt bei Ihrem Steuerberater. Der DATEV-Export ist im Tarif Business enthalten." },
    { q: "Was sieht mein Auftraggeber in Taskey Share?", a: "Ihr Auftraggeber bekommt einen eigenen Zugang zu seinem Objekt und sieht auf dem Grundriss, welche Räume gereinigt sind, wo gerade gearbeitet wird und wo eine Meldung offen ist. Taskey Share ist ein Add-on: das Kundendashboard mit Ticketsystem, in jedem Tarif zubuchbar, Preis auf Anfrage." },
    { q: "Kann ich Angebote und Rechnungen in Taskey erstellen?", a: "Ja. Sie kalkulieren nach Leistungswerten und Raumbuch, erstellen Angebote und Rechnungen, auch als E-Rechnung nach XRechnung und ZUGFeRD, und behalten das Mahnwesen im Blick." },
    { q: "Wie viele Mitarbeitende kann ich in Taskey verwalten?", a: "Unbegrenzt viele. Sie zahlen einen festen Preis pro Betrieb, nicht pro Kopf." },
  ],
  closing: {
    title: "Taskey an Ihren Objekten sehen.",
    text: "Im Erstgespräch beraten wir Sie und zeigen Ihnen alle Funktionen an Beispielen aus Ihrem Alltag. Oder Sie testen 14 Tage kostenlos.",
  },
  pricingLink: "Preise ansehen",
};

export type FeaturesCopy = typeof de;

const en: FeaturesCopy = {
  crumb: "Features",
  hero: {
    eyebrow: "Features",
    title: "Everything your cleaning business needs. On one platform.",
    text: "From check-in on site to the invoice in DATEV: time tracking, scheduling, proof of service and finance share the same data. In the browser and as a mobile app.",
    shotAlt: "Employee overview in the Taskey dashboard",
  },
  jump: "Jump to",
  problemLabel: "The problem",
  solutionLabel: "With Taskey",
  screenshotNote: "Screenshot from the Taskey dashboard",
  main: [
    {
      id: "zeiterfassung",
      eyebrow: "Time tracking",
      title: "Every minute recorded. Right on site.",
      problem: "Timesheets arrive late, illegible or not at all. At the end of the month someone retypes everything, and when questions come up the proof is missing.",
      points: [
        "Check in with an NFC tag in the room, no paper",
        "Tamper-proof tags, with the location checked against the geodata in the photo",
        "Live view of who is working where",
        "Hours flow straight into invoices and exports",
      ],
      img: "/screenshots/web/zeiterfassung.webp",
      alt: "Time tracking with active sessions in the Taskey dashboard",
      link: { href: "/ratgeber/nfc-tags-in-der-reinigung", label: "Guide: NFC tags in cleaning" },
    },
    {
      id: "personalplanung",
      eyebrow: "Staff and job scheduling",
      title: "Spot gaps. Reschedule at once.",
      problem: "Shifts get handed out on WhatsApp. When someone is off sick, the client often notices before you do.",
      points: [
        "Week, day and month view for all sites",
        "Move shifts by drag and drop",
        "Absences and sick notes right in the schedule",
        "Hours per employee at a glance",
      ],
      img: "/screenshots/web/personalplanung.webp",
      alt: "Weekly staff schedule in the Taskey dashboard",
      link: { href: "/ratgeber/digitaler-dienstplan-einfuehren", label: "Guide: Introducing a digital rota" },
    },
    {
      id: "finanzen",
      eyebrow: "Finance",
      title: "Know which site pays off.",
      problem: "Costing in Excel, invoices in another program, figures only from your tax adviser. Whether a site makes money remains a gut feeling.",
      points: [
        "Costing by performance values and room book",
        "Quotes, invoices and dunning",
        "E-invoicing with XRechnung and ZUGFeRD",
        "Live margins per site",
        "GoBD-compliant archiving",
        "Export to DATEV and LexOffice",
      ],
      img: "/screenshots/web/finanzen.webp",
      alt: "Finance overview with income, costs and result in the Taskey dashboard",
      link: { href: "/integrationen/datev", label: "More on the DATEV integration" },
    },
    {
      id: "taskey-share",
      eyebrow: "Taskey Share · Add-on",
      title: "Good work deserves to be seen.",
      problem: "“You weren’t even there.” Without proof it is your word against theirs, and the client relationship suffers.",
      points: [
        "Add-on: client dashboard with ticket system, available in every plan",
        "Own access for your client, per site",
        "Floor plan with live room status",
        "Reports and tickets right at the room",
        "Photo proof for every completed task",
      ],
      img: "",
      alt: "",
      link: { href: "/ratgeber/kundenportal-fuer-reinigungsfirma-einfuehren", label: "Guide: Introducing a client portal" },
    },
  ],
  more: {
    title: "And more on the same platform",
    items: [
      { title: "Site management", text: "All sites with rooms and services in one place." },
      { title: "Photo proof", text: "Every task documented with room, time and initials." },
      { title: "Materials", text: "Materials and stock at a glance." },
      { title: "Subcontractors", text: "A dedicated area for your subcontractors." },
      { title: "Absences", text: "Plan holidays and sick leave in one place." },
      { title: "Servers in Germany", text: "Data stored exclusively in Germany, in line with the GDPR." },
    ],
  },
  apps: {
    title: "In the browser and as a mobile app.",
    text: "Site managers plan in the browser, your team checks in on site with a smartphone. One login, the same data.",
    shotAlt: "Absences in the Taskey dashboard",
  },
  soon: {
    title: "Coming soon",
    text: "We are working on these right now. They are not available yet.",
    items: [
      { title: "CRM", text: "Manage clients, contacts and opportunities in Taskey." },
      { title: "AI tender matching", text: "Find and assess suitable tenders faster." },
      { title: "Payroll via partner", text: "Optional add-on from Pro, at extra cost. Not included in the base price." },
    ],
    badge: "Coming soon",
  },
  faqTitle: "Questions about the features",
  faq: [
    { q: "How does NFC time tracking work in Taskey?", a: "NFC tags are placed on site. Your staff hold their smartphone to the tag to clock in and out. The tags cannot be faked, and Taskey also checks the location using the geodata in the photo proof." },
    { q: "Can I schedule shifts for several sites at once?", a: "Yes. The staff schedule shows all employees and sites in a week, day or month view, and you move shifts by drag and drop. Staff scheduling is included from the Pro plan." },
    { q: "How does the export to DATEV and LexOffice work?", a: "Taskey exports invoices, receipts and figures to DATEV and LexOffice. Your bookkeeping stays with your tax adviser. DATEV export is included in the Business plan." },
    { q: "What does my client see in Taskey Share?", a: "Your client gets their own access to their site and sees on the floor plan which rooms are clean, where work is in progress and where a report is open. Taskey Share is an add-on: the client dashboard with ticket system, available in every plan, price on request." },
    { q: "Can I create quotes and invoices in Taskey?", a: "Yes. You cost jobs by performance values and room book, create quotes and invoices, including e-invoices with XRechnung and ZUGFeRD, and keep track of dunning." },
    { q: "How many employees can I manage in Taskey?", a: "As many as you like. You pay a fixed price per company, not per head." },
  ],
  closing: {
    title: "See Taskey on your own sites.",
    text: "In an intro call we advise you and show you every feature with examples from your daily work. Or test it free for 14 days.",
  },
  pricingLink: "See pricing",
};

const fr: FeaturesCopy = {
  crumb: "Fonctionnalités",
  hero: {
    eyebrow: "Fonctionnalités",
    title: "Tout pour votre entreprise de propreté. Sur une seule plateforme.",
    text: "Du pointage sur site jusqu’à la facture dans DATEV : pointage, planning, preuves et finances partagent les mêmes données. Dans le navigateur et en application mobile.",
    shotAlt: "Vue des salariés dans le tableau de bord Taskey",
  },
  jump: "Aller à",
  problemLabel: "Le problème",
  solutionLabel: "Avec Taskey",
  screenshotNote: "Capture d’écran du tableau de bord Taskey",
  main: [
    {
      id: "zeiterfassung",
      eyebrow: "Pointage",
      title: "Chaque minute enregistrée. Directement sur site.",
      problem: "Les feuilles d’heures arrivent en retard, illisibles ou pas du tout. En fin de mois, quelqu’un ressaisit tout, et en cas de question la preuve manque.",
      points: [
        "Pointage par tag NFC dans la pièce, sans papier",
        "Tags infalsifiables, lieu vérifié grâce aux données de géolocalisation de la photo",
        "Vue en direct de qui travaille où",
        "Les heures alimentent directement factures et exports",
      ],
      img: "/screenshots/web/zeiterfassung.webp",
      alt: "Pointage avec sessions actives dans le tableau de bord Taskey",
      link: { href: "/ratgeber/nfc-tags-in-der-reinigung", label: "Guide : les tags NFC dans la propreté" },
    },
    {
      id: "personalplanung",
      eyebrow: "Planning du personnel",
      title: "Voir les absences. Replanifier aussitôt.",
      problem: "Les plannings circulent sur WhatsApp. Quand quelqu’un est absent, le client le remarque souvent avant vous.",
      points: [
        "Vue semaine, jour et mois pour tous les sites",
        "Déplacer les interventions par glisser-déposer",
        "Absences et arrêts maladie directement dans le planning",
        "Heures par salarié en un coup d’œil",
      ],
      img: "/screenshots/web/personalplanung.webp",
      alt: "Planning hebdomadaire du personnel dans le tableau de bord Taskey",
      link: { href: "/ratgeber/digitaler-dienstplan-einfuehren", label: "Guide : passer au planning numérique" },
    },
    {
      id: "finanzen",
      eyebrow: "Finances",
      title: "Savoir quel site est rentable.",
      problem: "Chiffrage dans Excel, factures dans un autre logiciel, chiffres seulement chez l’expert-comptable. La rentabilité d’un site reste une intuition.",
      points: [
        "Chiffrage selon les rendements et le relevé des pièces",
        "Devis, factures et relances",
        "Facture électronique XRechnung et ZUGFeRD",
        "Marges en direct par site",
        "Archivage conforme GoBD",
        "Export vers DATEV et LexOffice",
      ],
      img: "/screenshots/web/finanzen.webp",
      alt: "Vue financière avec recettes, dépenses et résultat dans le tableau de bord Taskey",
      link: { href: "/integrationen/datev", label: "En savoir plus sur l’intégration DATEV" },
    },
    {
      id: "taskey-share",
      eyebrow: "Taskey Share · Option",
      title: "Le travail bien fait mérite d’être vu.",
      problem: "« Vous n’étiez même pas là. » Sans preuve, c’est parole contre parole, et la relation client en souffre.",
      points: [
        "Option : tableau de bord client avec système de tickets, dans chaque formule",
        "Accès dédié pour votre client, par site",
        "Plan avec statut des pièces en temps réel",
        "Signalements et tickets directement sur la pièce",
        "Preuve photo pour chaque prestation terminée",
      ],
      img: "",
      alt: "",
      link: { href: "/ratgeber/kundenportal-fuer-reinigungsfirma-einfuehren", label: "Guide : mettre en place un portail client" },
    },
  ],
  more: {
    title: "Et plus encore, sur la même plateforme",
    items: [
      { title: "Gestion des sites", text: "Tous les sites avec pièces et prestations au même endroit." },
      { title: "Preuves photo", text: "Chaque prestation documentée avec pièce, heure et initiales." },
      { title: "Matériel", text: "Matériel et stock en un coup d’œil." },
      { title: "Sous-traitants", text: "Un espace dédié à vos sous-traitants." },
      { title: "Absences", text: "Congés et arrêts maladie planifiés au même endroit." },
      { title: "Serveurs en Allemagne", text: "Données hébergées exclusivement en Allemagne, conformément au RGPD." },
    ],
  },
  apps: {
    title: "Dans le navigateur et en application mobile.",
    text: "Le responsable planifie dans le navigateur, votre équipe pointe sur site avec son smartphone. Un seul accès, les mêmes données.",
    shotAlt: "Absences dans le tableau de bord Taskey",
  },
  soon: {
    title: "Bientôt disponible",
    text: "Nous y travaillons en ce moment. Ces fonctionnalités ne sont pas encore disponibles.",
    items: [
      { title: "CRM", text: "Gérer clients, contacts et opportunités dans Taskey." },
      { title: "Analyse des appels d’offres par IA", text: "Trouver et évaluer plus vite les appels d’offres adaptés." },
      { title: "Paie via partenaire", text: "En option à partir de Pro, avec supplément. Non comprise dans le prix de base." },
    ],
    badge: "Bientôt",
  },
  faqTitle: "Questions sur les fonctionnalités",
  faq: [
    { q: "Comment fonctionne le pointage NFC dans Taskey ?", a: "Des tags NFC sont posés sur site. Vos salariés approchent leur smartphone du tag pour pointer à l’arrivée et au départ. Les tags sont infalsifiables, et Taskey vérifie en plus le lieu grâce aux données de géolocalisation de la preuve photo." },
    { q: "Puis-je planifier plusieurs sites en même temps ?", a: "Oui. Le planning affiche tous les salariés et tous les sites en vue semaine, jour ou mois, et vous déplacez les interventions par glisser-déposer. Le planning du personnel est inclus à partir de la formule Pro." },
    { q: "Comment fonctionne l’export vers DATEV et LexOffice ?", a: "Taskey exporte factures, justificatifs et chiffres vers DATEV et LexOffice. Votre comptabilité reste chez votre expert-comptable. L’export DATEV est inclus dans la formule Business." },
    { q: "Que voit mon client dans Taskey Share ?", a: "Votre client dispose de son propre accès à son site et voit sur le plan quelles pièces sont nettoyées, où l’on travaille et où un signalement est ouvert. Taskey Share est une option : le tableau de bord client avec système de tickets, disponible dans chaque formule, prix sur demande." },
    { q: "Puis-je créer devis et factures dans Taskey ?", a: "Oui. Vous chiffrez selon les rendements et le relevé des pièces, créez devis et factures, y compris en facture électronique XRechnung et ZUGFeRD, et suivez les relances." },
    { q: "Combien de salariés puis-je gérer dans Taskey ?", a: "Autant que vous voulez. Vous payez un prix fixe par entreprise, pas par personne." },
  ],
  closing: {
    title: "Voir Taskey sur vos propres sites.",
    text: "Lors d’un premier échange, nous vous conseillons et vous montrons toutes les fonctionnalités avec des exemples de votre quotidien. Ou testez gratuitement pendant 14 jours.",
  },
  pricingLink: "Voir les tarifs",
};

export const FEATURES_PAGE: Record<Locale, FeaturesCopy> = { de, en, fr };
