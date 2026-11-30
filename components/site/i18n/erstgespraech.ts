import type { Locale } from "@/lib/i18n-metadata";

/* ==================================================================
   /erstgespraech: Beratungsgespräch buchen. Wir beraten den Betrieb
   und zeigen Taskey. Dauer des Gesprächs ist noch offen:
   [PRÜFEN: Dauer des Erstgesprächs bestätigen, dann in hero.text ergänzen]
   ================================================================== */

const de = {
  crumb: "Erstgespräch",
  hero: {
    eyebrow: "Erstgespräch",
    title: "Wir beraten Sie und zeigen Ihnen Taskey.",
    text: "Im Erstgespräch lernen wir Ihren Betrieb kennen, beraten Sie zu Ihren Abläufen und zeigen Ihnen alles, was Taskey für Sie tun kann.",
    points: [
      "Beratung zu Ihren Objekten, Ihrem Team und Ihren Abläufen",
      "Taskey live: Zeiterfassung, Planung, Nachweise und Finanzen",
      "Ehrliche Einschätzung, welcher Tarif zu Ihnen passt",
    ],
  },
  form: {
    title: "Erstgespräch anfragen",
    text: "Wir melden uns und vereinbaren einen Termin mit Ihnen.",
    name: "Ihr Name",
    company: "Firma",
    contact: "E-Mail oder Telefon",
    contactHint: "Wie sollen wir Sie erreichen?",
    size: "Mitarbeitende",
    sizePlaceholder: "Bitte wählen",
    sizes: ["unter 20", "20 bis 49", "50 bis 120", "mehr als 120"],
    privacy: "Mit dem Absenden willigen Sie ein, dass wir Ihre Angaben zur Bearbeitung Ihrer Anfrage verwenden. Mehr in der",
    privacyLink: "Datenschutzerklärung",
    sending: "Wird gesendet …",
    required: "Pflichtfeld",
    invalidContact: "Bitte geben Sie eine E-Mail-Adresse oder Telefonnummer an.",
    error: "Das hat leider nicht geklappt. Bitte versuchen Sie es erneut oder rufen Sie uns an.",
    successTitle: "Danke, Ihre Anfrage ist da.",
    successText: "Wir melden uns zeitnah bei Ihnen, um einen Termin zu vereinbaren.",
  },
  alt: {
    title: "Lieber direkt?",
    calendar: "Termin im Kalender wählen",
    calendarText: "Suchen Sie sich selbst einen freien Termin aus.",
    phone: "Anrufen",
    email: "E-Mail schreiben",
  },
  steps: {
    title: "So läuft das Erstgespräch ab",
    items: [
      { title: "Ihr Betrieb", text: "Sie erzählen uns, wie Sie heute planen, erfassen und abrechnen. Wir hören zu und fragen nach." },
      { title: "Taskey live", text: "Wir zeigen Ihnen die Funktionen, die für Ihren Alltag wichtig sind, an Beispielen aus der Praxis." },
      { title: "Nächster Schritt", text: "Sie bekommen eine ehrliche Empfehlung. Ob und wann Sie starten, entscheiden Sie." },
    ],
  },
  trial: {
    title: "Lieber erst selbst ausprobieren?",
    text: "Testen Sie Taskey 14 Tage kostenlos.",
  },
};

export type ErstgespraechCopy = typeof de;

const en: ErstgespraechCopy = {
  crumb: "Intro call",
  hero: {
    eyebrow: "Intro call",
    title: "We advise you and show you Taskey.",
    text: "In the intro call we get to know your business, advise you on your processes and show you everything Taskey can do for you.",
    points: [
      "Advice on your sites, your team and your processes",
      "Taskey live: time tracking, scheduling, proof of service and finance",
      "An honest view on which plan fits you",
    ],
  },
  form: {
    title: "Request an intro call",
    text: "We will get back to you to arrange a time.",
    name: "Your name",
    company: "Company",
    contact: "Email or phone",
    contactHint: "How should we reach you?",
    size: "Employees",
    sizePlaceholder: "Please choose",
    sizes: ["under 20", "20 to 49", "50 to 120", "more than 120"],
    privacy: "By sending this form you agree that we use your details to handle your request. More in our",
    privacyLink: "privacy policy",
    sending: "Sending …",
    required: "Required",
    invalidContact: "Please enter an email address or phone number.",
    error: "Sorry, that didn’t work. Please try again or give us a call.",
    successTitle: "Thank you, we have your request.",
    successText: "We will be in touch shortly to arrange a time.",
  },
  alt: {
    title: "Prefer to go direct?",
    calendar: "Pick a time in the calendar",
    calendarText: "Choose a free slot yourself.",
    phone: "Call us",
    email: "Send an email",
  },
  steps: {
    title: "How the intro call works",
    items: [
      { title: "Your business", text: "You tell us how you plan, record and invoice today. We listen and ask questions." },
      { title: "Taskey live", text: "We show you the features that matter for your daily work, with practical examples." },
      { title: "Next step", text: "You get an honest recommendation. Whether and when you start is up to you." },
    ],
  },
  trial: {
    title: "Prefer to try it yourself first?",
    text: "Test Taskey free for 14 days.",
  },
};

const fr: ErstgespraechCopy = {
  crumb: "Premier échange",
  hero: {
    eyebrow: "Premier échange",
    title: "Nous vous conseillons et vous montrons Taskey.",
    text: "Lors du premier échange, nous découvrons votre entreprise, vous conseillons sur vos processus et vous montrons tout ce que Taskey peut faire pour vous.",
    points: [
      "Conseils sur vos sites, votre équipe et vos processus",
      "Taskey en direct : pointage, planning, preuves et finances",
      "Un avis honnête sur la formule qui vous convient",
    ],
  },
  form: {
    title: "Demander un premier échange",
    text: "Nous vous recontactons pour convenir d’un rendez-vous.",
    name: "Votre nom",
    company: "Entreprise",
    contact: "E-mail ou téléphone",
    contactHint: "Comment pouvons-nous vous joindre ?",
    size: "Salariés",
    sizePlaceholder: "Veuillez choisir",
    sizes: ["moins de 20", "20 à 49", "50 à 120", "plus de 120"],
    privacy: "En envoyant ce formulaire, vous acceptez que nous utilisions vos données pour traiter votre demande. Plus d’informations dans notre",
    privacyLink: "politique de confidentialité",
    sending: "Envoi …",
    required: "Champ obligatoire",
    invalidContact: "Veuillez indiquer une adresse e-mail ou un numéro de téléphone.",
    error: "Cela n’a pas fonctionné. Veuillez réessayer ou nous appeler.",
    successTitle: "Merci, nous avons bien reçu votre demande.",
    successText: "Nous vous recontactons rapidement pour convenir d’un rendez-vous.",
  },
  alt: {
    title: "Vous préférez directement ?",
    calendar: "Choisir un créneau dans le calendrier",
    calendarText: "Choisissez vous-même un créneau libre.",
    phone: "Appeler",
    email: "Écrire un e-mail",
  },
  steps: {
    title: "Comment se déroule le premier échange",
    items: [
      { title: "Votre entreprise", text: "Vous nous expliquez comment vous planifiez, saisissez et facturez aujourd’hui. Nous écoutons et posons des questions." },
      { title: "Taskey en direct", text: "Nous vous montrons les fonctionnalités utiles à votre quotidien, avec des exemples concrets." },
      { title: "Étape suivante", text: "Vous recevez une recommandation honnête. Vous décidez si et quand vous démarrez." },
    ],
  },
  trial: {
    title: "Vous préférez essayer vous-même d’abord ?",
    text: "Testez Taskey gratuitement pendant 14 jours.",
  },
};

export const ERSTGESPRAECH: Record<Locale, ErstgespraechCopy> = { de, en, fr };
