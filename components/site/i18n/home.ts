import type { Locale } from "@/lib/i18n-metadata";

/* ==================================================================
   Startseite. DE führend (Sie-Form, keine Gedankenstriche).
   Platzhalter in {geschweiften Klammern} füllt HomePage aus plans.ts.
   Einträge mit `hidden: true` sind gebaut, aber bis zur Bestätigung
   ausgeblendet ([PRÜFEN] im Kommentar).
   ================================================================== */

type Faq = { id: string; q: string; a: string; hidden?: boolean };

const de = {
  hero: {
    eyebrow: "Software für Gebäudereinigung",
    title: ["Reinigung in einer Spur.", "Vom Objekt bis DATEV."],
    sub: "Die Software für Gebäudereinigungsbetriebe: NFC-Zeiterfassung, Einsatzplanung, Nachweise und Rechnungen in einer Plattform.",
    explore: "Funktionen entdecken",
    facts: ["NFC-Zeiterfassung im Objekt", "Server in Deutschland", "DATEV- und LexOffice-Export"],
  },
  pillars: {
    title: "Wofür Taskey steht",
    items: [
      {
        id: "sicher",
        word: "Sicher",
        text: "Ihre Daten liegen ausschließlich auf Servern in Deutschland. Die Verarbeitung erfolgt nach DSGVO.",
        mapLabel: "Server in Deutschland",
      },
      {
        id: "schnell",
        word: "Schnell",
        text: "Einchecken per NFC-Tag in Sekunden. Kein Stundenzettel, kein Abtippen am Monatsende.",
        fastLabel: "Taskey · NFC",
        fast: "Check-in · Objekt Moselstraße · Treppenhaus · 06:42 · erfasst",
        slowLabel: "Papier",
        slow: "Stundenzettel: Mo 06:40 bis … am Monatsende abtippen",
      },
      {
        id: "belegbar",
        word: "Belegbar",
        text: "Jeder Einsatz mit Uhrzeit, Raum und Foto belegt. Die NFC-Tags sind fälschungssicher, die Geodaten im Foto bestätigen den Standort.",
        chips: ["Minutengenau", "Mit Foto-Nachweis", "Standort geprüft"],
        proof: "Treppenhaus Süd · 06:42 · erledigt",
      },
      {
        id: "fair",
        word: "Fair",
        text: "Ein fester Preis pro Betrieb, nicht pro Kopf. Unbegrenzt viele Mitarbeitende in jedem Tarif.",
        perHead: "Preis pro Kopf",
        flat: "Taskey: fester Preis",
        axis: "Mitarbeitende",
        note: "Schematische Darstellung",
      },
    ],
  },
  why: {
    title: "Warum Taskey",
    problem: {
      eyebrow: "So läuft es heute",
      title: "Drei Programme, nichts ist verbunden.",
      items: [
        "Schichten per WhatsApp, Zeiten auf Papier oder in Excel, Rechnungen im nächsten Programm. Alles wird doppelt abgetippt.",
        "Am Monatsende werden Stundenzettel abgetippt, Fehler inklusive.",
        "Welches Objekt sich wirklich lohnt, bleibt Bauchgefühl.",
        "„Ihr wart gar nicht da“: Bei Diskussionen mit Auftraggebern fehlt der Beleg.",
        "Dokumentationspflichten nach § 17 MiLoG und Prüfungen durch den Zoll kosten Zeit.",
        "Ausschreibungen scheitern oft an formalen Nachweisen.",
      ],
    },
    solution: {
      eyebrow: "Mit Taskey",
      title: "Eine Plattform vom Objekt bis DATEV.",
      items: [
        "Einsatzplanung, Zeiterfassung, Nachweise und Rechnungen nutzen dieselben Daten. Nichts wird doppelt gepflegt.",
        "NFC-Tags im Objekt ersetzen den Stundenzettel. Die Zeiten fließen direkt in Rechnung und Export.",
        "Live-Margen zeigen pro Objekt, was es einbringt.",
        "Foto-Nachweise mit Raum, Leistung und Uhrzeit klären Rückfragen in Sekunden.",
        "Arbeitszeiten und Nachweise, die Sie bei einer Prüfung direkt vorlegen können.",
        "Taskey gewinnt keine Ausschreibung für Sie. Es nimmt Ihnen aber die Dokumentation ab, an der Angebote formal scheitern.",
      ],
    },
  },
  dashboard: {
    title: "Ein Dashboard für den ganzen Betrieb.",
    text: "Zeiterfassung, Personalplanung, Finanzen und Taskey Share: vier zentrale Bereiche, so wie Sie sie später selbst nutzen.",
    all: "Alle Funktionen ansehen",
    integrations: "DATEV und LexOffice anbinden",
  },
  share: {
    eyebrow: "Taskey Share · Add-on",
    title: "Ihr Auftraggeber sieht, was im Objekt passiert.",
    text: "Mit Taskey Share, dem Kundendashboard mit Ticketsystem, bekommt Ihr Auftraggeber einen eigenen Zugang zu seinem Objekt. Auf dem Grundriss sieht er live, welche Räume gereinigt sind, wo gerade gearbeitet wird und wo eine Meldung offen ist. Ihr Team zeigt, was es leistet, und Rückfragen klären sich, bevor daraus Streit wird.",
    points: [
      "Grundriss mit Raumstatus in Echtzeit",
      "Meldungen und Tickets direkt am Raum",
      "Foto-Nachweis zu jeder erledigten Leistung",
    ],
    plan: "Add-on: in jedem Tarif zubuchbar, Preis auf Anfrage.",
    more: "Mehr zu Taskey Share",
  },
  hosted: {
    title: "Gehostet in Deutschland",
    text: "Ihre Daten liegen ausschließlich auf Servern in Deutschland. Die Verarbeitung erfolgt nach DSGVO, Updates spielen wir automatisch ein.",
    privacy: "Datenschutz bei Taskey",
    mapLabel: "Server in Deutschland",
    builtIn: "Eingebaut",
    builtInItems: ["DATEV", "LexOffice", "NFC-Tags"],
  },
  proofs: {
    title: "So sehen Foto-Nachweise aus",
    tag: "Nachweis · Taskey",
    lead: "Jeder Nachweis trägt Raum, Leistung, Uhrzeit und Kürzel. Für Auftraggeber und interne Kontrolle jederzeit abrufbar.",
    serviceLabel: "Leistung",
    items: [
      { place: "Bürogebäude · 3. OG · Sanitär", time: "06:42 · 11.11.2026", service: "Waschbecken und Armaturen gereinigt", by: "L. K.", img: "/images/beweise/beweis-1-waschbecken.webp", alt: "Gereinigtes Waschbecken im Sanitärraum" },
      { place: "Arztpraxis · Teeküche", time: "19:08 · 10.11.2026", service: "Spüle und Arbeitsflächen", by: "M. A.", img: "/images/beweise/beweis-2-teekueche.webp", alt: "Gereinigte Teeküche mit Spüle" },
      { place: "Verwaltung · Treppenhaus Süd", time: "21:35 · 10.11.2026", service: "Bodenpflege · Nassreinigung", by: "S. R.", img: "/images/beweise/beweis-3-treppenhaus.webp", alt: "Frisch gewischtes Treppenhaus" },
    ],
    note: "Beispielhafte Darstellung. Die Fotos sind rein illustrativ.",
  },
  testimonials: {
    title: "Was Betriebe über Taskey sagen",
  },
  start: {
    title: "So starten Sie",
    steps: [
      { title: "Erstgespräch", text: "Wir lernen Ihren Betrieb kennen, beraten Sie und zeigen Ihnen Taskey an Beispielen aus Ihrem Alltag." },
      { title: "Einrichtung", text: "Objekte, Mitarbeitende und Leistungen werden angelegt, die NFC-Tags kommen ins Objekt. Wir begleiten Sie dabei." },
      { title: "Live-Betrieb", text: "Ihr Team stempelt per NFC, Sie planen, rechnen ab und sehen die Marge pro Objekt." },
    ],
    selfServe: "Lieber direkt selbst ausprobieren? 14 Tage kostenlos testen.",
  },
  faq: {
    title: "Häufige Fragen",
    items: [
      {
        id: "was",
        q: "Was ist Taskey?",
        a: "Taskey ist die Software für Gebäudereinigungsbetriebe: NFC-Zeiterfassung, Personal- und Einsatzplanung, Foto-Nachweise, Kalkulation, Angebote, Rechnungen und Export an DATEV oder LexOffice in einer Plattform. Taskey läuft im Browser und als mobile App.",
      },
      {
        id: "nfc",
        q: "Wie funktioniert die NFC-Zeiterfassung?",
        a: "Im Objekt hängen NFC-Tags. Ihre Mitarbeitenden halten das Smartphone an den Tag und stempeln so ein und aus. Die Tags sind fälschungssicher, zusätzlich prüft Taskey den Standort über die Geodaten im Foto-Nachweis. Stundenzettel entfallen.",
      },
      {
        // [PRÜFEN: Antwort fehlt. Wer stellt die NFC-Tags, was kosten sie?]
        id: "tags",
        q: "Brauche ich eigene NFC-Tags?",
        a: "",
        hidden: true,
      },
      {
        id: "daten",
        q: "Wo liegen meine Daten?",
        a: "Ausschließlich auf Servern in Deutschland. Die Übertragung ist verschlüsselt, die Verarbeitung erfolgt nach DSGVO.",
      },
      {
        id: "mitarbeitende",
        q: "Ist die Anzahl der Mitarbeitenden begrenzt?",
        a: "Nein. Sie zahlen einen festen Monatspreis pro Betrieb, nicht pro Kopf. In jedem Tarif sind unbegrenzt viele Mitarbeitende enthalten.",
      },
      {
        id: "datev",
        q: "Funktioniert Taskey mit DATEV und LexOffice?",
        a: "Ja. Taskey exportiert Rechnungen, Belege und Zahlen an DATEV und LexOffice, Ihre Buchhaltung bleibt bei Ihrem Steuerberater. Der DATEV-Export ist im Tarif Business enthalten.",
      },
      {
        id: "lohn",
        q: "Gibt es eine Lohnabrechnung?",
        a: "Die Lohnabrechnung kommt bald als optionale Erweiterung über unseren Partner und kostet extra. Sie ist nicht im Grundpreis enthalten. Die in Taskey erfassten Arbeitszeiten sind die Grundlage für Ihr Lohnbüro.",
      },
      {
        id: "kosten",
        q: "Was kostet Taskey?",
        a: "Im Jahresabo kostet Beginner {beginner}, Pro {pro} und Business {business} pro Monat. Monatlich kündbar ab {beginnerMonthly}. Alle Preise netto zzgl. USt., unbegrenzt viele Mitarbeitende.",
      },
      {
        id: "testen",
        q: "Kann ich Taskey vorher testen?",
        a: "Ja. Sie testen Taskey {trial} Tage kostenlos. Danach wählen Sie einen Tarif, monatlich kündbar oder als Jahresabo.",
      },
      {
        id: "start",
        q: "Wie schnell bin ich startklar?",
        a: "Die Registrierung dauert wenige Minuten. Im Erstgespräch klären wir, wie Sie Objekte, Mitarbeitende und Leistungen am besten übernehmen.",
      },
    ] as Faq[],
  },
  resources: {
    title: "Werkzeuge für Ihre Kalkulation",
    items: [
      { href: "/rechner/stundenverrechnungssatz", kicker: "Rechner", title: "Stundenverrechnungssatz", text: "Was Ihre Stunde wirklich kosten muss, inklusive Ausfallzeiten und Gemeinkosten." },
      { href: "/rechner/lohnkosten-reinigung", kicker: "Rechner", title: "Lohnkosten Reinigung", text: "Was eine Reinigungskraft Ihren Betrieb pro Stunde und Monat kostet." },
      { href: "/ratgeber/nfc-tags-in-der-reinigung", kicker: "Ratgeber", title: "NFC-Tags in der Reinigung richtig einsetzen", text: "Wo die Tags hängen sollten und was sie im Streitfall belegen." },
    ],
    more: "Alle Rechner und Ratgeber",
  },
  closing: {
    title: "Reinigung digitalisieren.",
    text: "Im Erstgespräch zeigen wir Ihnen Taskey an Ihren Objekten. Oder Sie testen 14 Tage kostenlos.",
  },
};

export type HomeCopy = typeof de;

const en: HomeCopy = {
  hero: {
    eyebrow: "Software for commercial cleaning",
    title: ["Cleaning on one track.", "From site to DATEV."],
    sub: "The software for commercial cleaning companies: NFC time tracking, scheduling, proof of service and invoicing on one platform.",
    explore: "Explore features",
    facts: ["NFC time tracking on site", "Servers in Germany", "DATEV and LexOffice export"],
  },
  pillars: {
    title: "What Taskey stands for",
    items: [
      {
        id: "sicher",
        word: "Secure",
        text: "Your data is stored exclusively on servers in Germany and processed in line with the GDPR.",
        mapLabel: "Servers in Germany",
      },
      {
        id: "schnell",
        word: "Fast",
        text: "Check in with an NFC tag in seconds. No timesheets, no retyping at the end of the month.",
        fastLabel: "Taskey · NFC",
        fast: "Check-in · Moselstraße site · stairwell · 06:42 · recorded",
        slowLabel: "Paper",
        slow: "Timesheet: Mon 06:40 to … retype at month end",
      },
      {
        id: "belegbar",
        word: "Provable",
        text: "Every job is documented with time, room and photo. The NFC tags cannot be faked, and the geodata in the photo confirms the location.",
        chips: ["To the minute", "With photo proof", "Location checked"],
        proof: "Stairwell south · 06:42 · done",
      },
      {
        id: "fair",
        word: "Fair",
        text: "One fixed price per company, not per head. Unlimited employees on every plan.",
        perHead: "Price per head",
        flat: "Taskey: fixed price",
        axis: "Employees",
        note: "Schematic illustration",
      },
    ],
  },
  why: {
    title: "Why Taskey",
    problem: {
      eyebrow: "How it works today",
      title: "Three tools, nothing connected.",
      items: [
        "Shifts on WhatsApp, hours on paper or in Excel, invoices in yet another program. Everything gets typed twice.",
        "At the end of the month someone retypes the timesheets, mistakes included.",
        "Which site actually pays off is a gut feeling.",
        "“You weren’t even there”: in disputes with clients, the proof is missing.",
        "Record-keeping duties under minimum wage law and customs inspections eat up time.",
        "Tenders often fail on formal documentation.",
      ],
    },
    solution: {
      eyebrow: "With Taskey",
      title: "One platform from site to DATEV.",
      items: [
        "Scheduling, time tracking, proof of service and invoicing share the same data. Nothing is maintained twice.",
        "NFC tags on site replace timesheets. Hours flow straight into invoices and exports.",
        "Live margins show what each site earns.",
        "Photo proof with room, task and time settles questions in seconds.",
        "Working hours and records you can show straight away during an inspection.",
        "Taskey won’t win a tender for you. But it takes care of the paperwork that bids often fail on.",
      ],
    },
  },
  dashboard: {
    title: "One dashboard for the whole business.",
    text: "Time tracking, staff scheduling, finance and Taskey Share: four core areas, exactly as you will use them yourself.",
    all: "See all features",
    integrations: "Connect DATEV and LexOffice",
  },
  share: {
    eyebrow: "Taskey Share · Add-on",
    title: "Your client sees what is happening on site.",
    text: "With Taskey Share, the client dashboard with ticket system, your client gets their own access to their site. On the floor plan they see live which rooms are clean, where work is in progress and where a report is still open. Your team shows what it delivers, and questions get answered before they turn into disputes.",
    points: ["Floor plan with live room status", "Reports and tickets right at the room", "Photo proof for every completed task"],
    plan: "Add-on: available in every plan, price on request.",
    more: "More about Taskey Share",
  },
  hosted: {
    title: "Hosted in Germany",
    text: "Your data is stored exclusively on servers in Germany and processed in line with the GDPR. We roll out updates automatically.",
    privacy: "Privacy at Taskey",
    mapLabel: "Servers in Germany",
    builtIn: "Built in",
    builtInItems: ["DATEV", "LexOffice", "NFC tags"],
  },
  proofs: {
    title: "What photo proof looks like",
    tag: "Proof · Taskey",
    lead: "Every record carries room, task, time and initials. Available at any time for your clients and internal checks.",
    serviceLabel: "Task",
    items: [
      { place: "Office building · 3rd floor · washroom", time: "06:42 · 11 Nov 2026", service: "Basins and fittings cleaned", by: "L. K.", img: "/images/beweise/beweis-1-waschbecken.webp", alt: "Cleaned washbasin in a washroom" },
      { place: "Medical practice · kitchenette", time: "19:08 · 10 Nov 2026", service: "Sink and worktops", by: "M. A.", img: "/images/beweise/beweis-2-teekueche.webp", alt: "Cleaned kitchenette with sink" },
      { place: "Administration · south stairwell", time: "21:35 · 10 Nov 2026", service: "Floor care · wet cleaning", by: "S. R.", img: "/images/beweise/beweis-3-treppenhaus.webp", alt: "Freshly mopped stairwell" },
    ],
    note: "Example illustration. The photos are for illustration only.",
  },
  testimonials: { title: "What companies say about Taskey" },
  start: {
    title: "How to get started",
    steps: [
      { title: "Intro call", text: "We get to know your business, advise you and show you Taskey with examples from your daily work." },
      { title: "Setup", text: "Sites, employees and services are created and the NFC tags go up on site. We support you along the way." },
      { title: "Go live", text: "Your team clocks in by NFC, you plan, invoice and see the margin per site." },
    ],
    selfServe: "Prefer to try it yourself? Test it free for 14 days.",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      { id: "was", q: "What is Taskey?", a: "Taskey is the software for commercial cleaning companies: NFC time tracking, staff and job scheduling, photo proof, costing, quotes, invoices and export to DATEV or LexOffice on one platform. It runs in the browser and as a mobile app." },
      { id: "nfc", q: "How does NFC time tracking work?", a: "NFC tags are placed on site. Your staff hold their smartphone to the tag to clock in and out. The tags cannot be faked, and Taskey also checks the location using the geodata in the photo proof. Paper timesheets are no longer needed." },
      { id: "tags", q: "Do I need my own NFC tags?", a: "", hidden: true },
      { id: "daten", q: "Where is my data stored?", a: "Exclusively on servers in Germany. Transfers are encrypted and processing follows the GDPR." },
      { id: "mitarbeitende", q: "Is the number of employees limited?", a: "No. You pay a fixed monthly price per company, not per head. Every plan includes unlimited employees." },
      { id: "datev", q: "Does Taskey work with DATEV and LexOffice?", a: "Yes. Taskey exports invoices, receipts and figures to DATEV and LexOffice, and your bookkeeping stays with your tax adviser. DATEV export is included in the Business plan." },
      { id: "lohn", q: "Is payroll included?", a: "Payroll is coming soon as an optional add-on through our partner, at extra cost. It is not part of the base price. The working hours recorded in Taskey are the basis for your payroll office." },
      { id: "kosten", q: "How much does Taskey cost?", a: "On an annual plan, Beginner costs {beginner}, Pro {pro} and Business {business} per month. Cancel monthly from {beginnerMonthly}. All prices exclude VAT, unlimited employees." },
      { id: "testen", q: "Can I try Taskey first?", a: "Yes. You can test Taskey free for {trial} days. After that you choose a plan, cancellable monthly or as an annual plan." },
      { id: "start", q: "How quickly can I get started?", a: "Signing up takes a few minutes. In the intro call we work out how best to bring over your sites, employees and services." },
    ],
  },
  resources: {
    title: "Tools for your costing",
    items: [
      { href: "/rechner/stundenverrechnungssatz", kicker: "Calculator", title: "Hourly billing rate", text: "What your hour really has to cost, including downtime and overheads." },
      { href: "/rechner/lohnkosten-reinigung", kicker: "Calculator", title: "Cleaning labour cost", text: "What a cleaner costs your business per hour and per month." },
      { href: "/ratgeber/nfc-tags-in-der-reinigung", kicker: "Guide", title: "Using NFC tags in cleaning", text: "Where the tags should go and what they prove in a dispute." },
    ],
    more: "All calculators and guides",
  },
  closing: {
    title: "Go digital with your cleaning.",
    text: "In an intro call we show you Taskey on your own sites. Or test it free for 14 days.",
  },
};

const fr: HomeCopy = {
  hero: {
    eyebrow: "Logiciel pour entreprises de propreté",
    title: ["Le nettoyage sur une seule voie.", "Du site jusqu’à DATEV."],
    sub: "Le logiciel des entreprises de propreté : pointage NFC, planning, preuves d’intervention et factures sur une seule plateforme.",
    explore: "Découvrir les fonctionnalités",
    facts: ["Pointage NFC sur site", "Serveurs en Allemagne", "Export DATEV et LexOffice"],
  },
  pillars: {
    title: "Ce que Taskey défend",
    items: [
      { id: "sicher", word: "Sûr", text: "Vos données sont hébergées exclusivement sur des serveurs en Allemagne et traitées conformément au RGPD.", mapLabel: "Serveurs en Allemagne" },
      {
        id: "schnell",
        word: "Rapide",
        text: "Pointage par tag NFC en quelques secondes. Plus de feuille d’heures, plus de ressaisie en fin de mois.",
        fastLabel: "Taskey · NFC",
        fast: "Arrivée · site Moselstraße · cage d’escalier · 06h42 · enregistré",
        slowLabel: "Papier",
        slow: "Feuille d’heures : lun. 06h40 à … ressaisir en fin de mois",
      },
      {
        id: "belegbar",
        word: "Prouvé",
        text: "Chaque intervention est documentée avec l’heure, la pièce et une photo. Les tags NFC sont infalsifiables, les données de géolocalisation de la photo confirment le lieu.",
        chips: ["À la minute", "Avec preuve photo", "Lieu vérifié"],
        proof: "Escalier sud · 06h42 · fait",
      },
      {
        id: "fair",
        word: "Juste",
        text: "Un prix fixe par entreprise, pas par personne. Salariés illimités dans chaque formule.",
        perHead: "Prix par personne",
        flat: "Taskey : prix fixe",
        axis: "Salariés",
        note: "Représentation schématique",
      },
    ],
  },
  why: {
    title: "Pourquoi Taskey",
    problem: {
      eyebrow: "Comment ça se passe aujourd’hui",
      title: "Trois outils, rien n’est relié.",
      items: [
        "Les plannings sur WhatsApp, les heures sur papier ou dans Excel, les factures dans un autre logiciel. Tout est saisi deux fois.",
        "En fin de mois, on ressaisit les feuilles d’heures, erreurs comprises.",
        "Savoir quel site est vraiment rentable reste une affaire d’intuition.",
        "« Vous n’étiez même pas là » : face au client, la preuve manque.",
        "Les obligations de documentation du salaire minimum et les contrôles des douanes prennent du temps.",
        "Les appels d’offres échouent souvent sur des justificatifs formels.",
      ],
    },
    solution: {
      eyebrow: "Avec Taskey",
      title: "Une seule plateforme, du site jusqu’à DATEV.",
      items: [
        "Planning, pointage, preuves et factures partagent les mêmes données. Rien n’est saisi deux fois.",
        "Les tags NFC sur site remplacent la feuille d’heures. Les heures alimentent directement factures et exports.",
        "Les marges en direct montrent ce que rapporte chaque site.",
        "La preuve photo avec pièce, prestation et heure règle les questions en quelques secondes.",
        "Des heures et des justificatifs que vous pouvez présenter tels quels lors d’un contrôle.",
        "Taskey ne gagne pas d’appel d’offres à votre place. Mais il prend en charge la documentation sur laquelle les offres échouent souvent.",
      ],
    },
  },
  dashboard: {
    title: "Un tableau de bord pour toute l’entreprise.",
    text: "Pointage, planning du personnel, finances et Taskey Share : quatre domaines clés, tels que vous les utiliserez vous-même.",
    all: "Voir toutes les fonctionnalités",
    integrations: "Connecter DATEV et LexOffice",
  },
  share: {
    eyebrow: "Taskey Share · Option",
    title: "Votre client voit ce qui se passe sur son site.",
    text: "Avec Taskey Share, le tableau de bord client avec système de tickets, votre client dispose de son propre accès à son site. Sur le plan, il voit en direct quelles pièces sont nettoyées, où l’on travaille en ce moment et où un signalement est encore ouvert. Votre équipe montre ce qu’elle accomplit, et les questions trouvent une réponse avant de tourner au conflit.",
    points: ["Plan avec statut des pièces en temps réel", "Signalements et tickets directement sur la pièce", "Preuve photo pour chaque prestation terminée"],
    plan: "Option : disponible dans chaque formule, prix sur demande.",
    more: "En savoir plus sur Taskey Share",
  },
  hosted: {
    title: "Hébergé en Allemagne",
    text: "Vos données sont hébergées exclusivement sur des serveurs en Allemagne et traitées conformément au RGPD. Les mises à jour sont installées automatiquement.",
    privacy: "Confidentialité chez Taskey",
    mapLabel: "Serveurs en Allemagne",
    builtIn: "Intégré",
    builtInItems: ["DATEV", "LexOffice", "Tags NFC"],
  },
  proofs: {
    title: "À quoi ressemblent les preuves photo",
    tag: "Preuve · Taskey",
    lead: "Chaque preuve indique la pièce, la prestation, l’heure et les initiales. Consultable à tout moment par vos clients et pour vos contrôles internes.",
    serviceLabel: "Prestation",
    items: [
      { place: "Immeuble de bureaux · 3e étage · sanitaires", time: "06h42 · 11/11/2026", service: "Lavabos et robinetterie nettoyés", by: "L. K.", img: "/images/beweise/beweis-1-waschbecken.webp", alt: "Lavabo nettoyé dans des sanitaires" },
      { place: "Cabinet médical · kitchenette", time: "19h08 · 10/11/2026", service: "Évier et plans de travail", by: "M. A.", img: "/images/beweise/beweis-2-teekueche.webp", alt: "Kitchenette nettoyée avec évier" },
      { place: "Administration · escalier sud", time: "21h35 · 10/11/2026", service: "Entretien des sols · lavage", by: "S. R.", img: "/images/beweise/beweis-3-treppenhaus.webp", alt: "Cage d’escalier fraîchement lavée" },
    ],
    note: "Représentation d’exemple. Les photos sont purement illustratives.",
  },
  testimonials: { title: "Ce que les entreprises disent de Taskey" },
  start: {
    title: "Comment démarrer",
    steps: [
      { title: "Premier échange", text: "Nous découvrons votre entreprise, vous conseillons et vous montrons Taskey avec des exemples tirés de votre quotidien." },
      { title: "Mise en place", text: "Sites, salariés et prestations sont créés, les tags NFC sont posés sur site. Nous vous accompagnons." },
      { title: "En service", text: "Votre équipe pointe par NFC, vous planifiez, facturez et voyez la marge par site." },
    ],
    selfServe: "Vous préférez essayer vous-même ? 14 jours d’essai gratuit.",
  },
  faq: {
    title: "Questions fréquentes",
    items: [
      { id: "was", q: "Qu’est-ce que Taskey ?", a: "Taskey est le logiciel des entreprises de propreté : pointage NFC, planning du personnel et des interventions, preuves photo, chiffrage, devis, factures et export vers DATEV ou LexOffice sur une seule plateforme. Il fonctionne dans le navigateur et en application mobile." },
      { id: "nfc", q: "Comment fonctionne le pointage NFC ?", a: "Des tags NFC sont posés sur site. Vos salariés approchent leur smartphone du tag pour pointer à l’arrivée et au départ. Les tags sont infalsifiables, et Taskey vérifie en plus le lieu grâce aux données de géolocalisation de la preuve photo. Plus besoin de feuilles d’heures." },
      { id: "tags", q: "Dois-je acheter mes propres tags NFC ?", a: "", hidden: true },
      { id: "daten", q: "Où sont stockées mes données ?", a: "Exclusivement sur des serveurs en Allemagne. Les transferts sont chiffrés et le traitement respecte le RGPD." },
      { id: "mitarbeitende", q: "Le nombre de salariés est-il limité ?", a: "Non. Vous payez un prix mensuel fixe par entreprise, pas par personne. Chaque formule inclut un nombre illimité de salariés." },
      { id: "datev", q: "Taskey fonctionne-t-il avec DATEV et LexOffice ?", a: "Oui. Taskey exporte factures, justificatifs et chiffres vers DATEV et LexOffice, votre comptabilité reste chez votre expert-comptable. L’export DATEV est inclus dans la formule Business." },
      { id: "lohn", q: "La paie est-elle incluse ?", a: "La paie arrive bientôt en option via notre partenaire, avec un supplément. Elle n’est pas comprise dans le prix de base. Les heures enregistrées dans Taskey servent de base à votre service de paie." },
      { id: "kosten", q: "Combien coûte Taskey ?", a: "En abonnement annuel, Beginner coûte {beginner}, Pro {pro} et Business {business} par mois. Sans engagement à partir de {beginnerMonthly} par mois. Tous les prix sont hors TVA, salariés illimités." },
      { id: "testen", q: "Puis-je tester Taskey avant ?", a: "Oui. Vous testez Taskey gratuitement pendant {trial} jours. Ensuite, vous choisissez une formule, sans engagement ou en abonnement annuel." },
      { id: "start", q: "En combien de temps suis-je opérationnel ?", a: "L’inscription prend quelques minutes. Lors du premier échange, nous voyons comment reprendre au mieux vos sites, salariés et prestations." },
    ],
  },
  resources: {
    title: "Des outils pour vos calculs",
    items: [
      { href: "/rechner/stundenverrechnungssatz", kicker: "Calculateur", title: "Taux horaire de facturation", text: "Ce que votre heure doit vraiment coûter, temps morts et frais généraux compris." },
      { href: "/rechner/lohnkosten-reinigung", kicker: "Calculateur", title: "Coût salarial", text: "Ce qu’un agent de propreté coûte à votre entreprise par heure et par mois." },
      { href: "/ratgeber/nfc-tags-in-der-reinigung", kicker: "Guide", title: "Bien utiliser les tags NFC", text: "Où poser les tags et ce qu’ils prouvent en cas de litige." },
    ],
    more: "Tous les calculateurs et guides",
  },
  closing: {
    title: "Passez au nettoyage numérique.",
    text: "Lors d’un premier échange, nous vous montrons Taskey sur vos propres sites. Ou testez-le gratuitement pendant 14 jours.",
  },
};

export const HOME: Record<Locale, HomeCopy> = { de, en, fr };
