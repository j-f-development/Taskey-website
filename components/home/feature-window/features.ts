/* ------------------------------------------------------------------
   Funktionen-Fenster · Inhalte und Auto-Tour-Zeiten
   ------------------------------------------------------------------ */

import type { Locale } from "@/lib/i18n-metadata";
import { DEMO_PATH } from "@/components/site/links";

/** Ziel des Buttons „Erstgespräch buchen“ (zentral in components/site/links.ts). */
export const DEMO_URL = DEMO_PATH;

/** Von außen eine Funktion öffnen (z. B. „Gelöst mit: …“ im Problem-Abschnitt):
    window.dispatchEvent(new CustomEvent(OPEN_FEATURE_EVENT, { detail: "zeiterfassung" })) */
export const OPEN_FEATURE_EVENT = "tk-open-feature";

/** Auto-Tour: so lange bleibt der Überblick, in Sekunden.
    Sobald der Besucher selbst klickt, endet die Auto-Tour endgültig. */
export const OVERVIEW_SECONDS = 6;

/** Ruhiger Start: So lange steht das erste Bild still, nachdem der Öffnungs-Übergang fertig ist (ms). */
export const START_HOLD_MS = 250;

/** Auto-Tour: so lange bleibt jede Funktion offen, in Sekunden (gilt für alle vier). */
export const FEATURE_SECONDS = 7.5;


export type FeatureIcon = "zeit" | "plan" | "fin" | "share";

export type FeatureVideo =
  | { kind: "iframe"; src: string }
  | { kind: "mp4"; src: string };

export type Feature = {
  id: string;
  icon: FeatureIcon;
  name: string;
  video: FeatureVideo;
  /** Seitenverhältnis des Videos (CSS aspect-ratio). */
  aspect: string;
  teaser: string;
  /** Überschrift ohne Schlusspunkt, der Punkt wird als Quadrat angehängt. */
  title: string;
  points: [string, string][];
};

export const FEATURES: Feature[] = [
  {
    id: "zeiterfassung",
    icon: "zeit",
    name: "Zeiterfassung",
    video: { kind: "iframe", src: "/videos/funktionen/4-taskey-zeiterfassung.html?bg=none" },
    aspect: "16 / 10",
    teaser:
      "Einchecken per NFC-Tag direkt im Raum. Die Tags sind fälschungssicher, jede Buchung ist sofort im Dashboard.",
    title: "Einchecken. Mit einem Tap",
    points: [
      ["NFC-Tag pro Raum", "Check-in und Check-out ohne Papier und ohne Nachtragen."],
      ["Live-Übersicht", "Sehen Sie sofort, wer im Einsatz ist und seit wann."],
      ["Stempelprotokoll", "Jede Buchung mit Objekt, Raum, Dauer und Kosten."],
      ["Fälschungssicher", "Gestempelt wird nur dort, wo der Tag hängt."],
    ],
  },
  {
    id: "personalplanung",
    icon: "plan",
    name: "Personalplanung",
    video: { kind: "iframe", src: "/videos/funktionen/2-taskey-personalplanung.html?bg=none" },
    aspect: "16 / 10",
    teaser:
      "Die richtige Besetzung für jedes Objekt. Ausfälle sehen Sie sofort und planen per Drag-and-Drop um.",
    title: "Gemeinsam gut geplant",
    points: [
      ["Wochen-, Tages- und Monatsansicht", "Alle Mitarbeiter und Objekte auf einen Blick."],
      ["Krankmeldungen", "Fehlende Schichten werden sofort sichtbar."],
      ["Drag-and-Drop", "Schichten in Sekunden umplanen."],
      ["Auslastung live", "Stunden und Prozent pro Mitarbeiter."],
    ],
  },
  {
    id: "finanzplanung",
    icon: "fin",
    name: "Finanzen",
    video: { kind: "iframe", src: "/videos/funktionen/3-taskey-finanzen.html?bg=none" },
    aspect: "16 / 10",
    teaser:
      "Einnahmen, Ausgaben und Ergebnis auf einen Blick. Rechnungen entstehen automatisch, jeden Monat für jedes Objekt.",
    title: "Finanzen mit Überblick",
    points: [
      ["Finanzübersicht", "Einnahmen, Ausgaben, EBITDA und GuV pro Monat."],
      ["Auto-Rechnungen", "Ein Objekt, eine Rechnung, automatisch jeden Monat."],
      ["E-Rechnung (ZUGFeRD)", "Prüfen und mit einem Klick an alle Kunden senden."],
      ["DATEV-Export", "Zahlungen erfassen und sauber an die Buchhaltung übergeben."],
    ],
  },
  {
    id: "taskey-share",
    icon: "share",
    name: "Taskey Share",
    // Als MP4 statt als 10-MB-HTML-Seite eingebunden (gleicher Inhalt, 6,4 s Schleife, 1,15-fach)
    video: { kind: "mp4", src: "/videos/funktionen/5-taskey-share.mp4" },
    aspect: "16 / 9",
    teaser: "Ihr Auftraggeber sieht live, was in seinem Objekt passiert. Gute Arbeit darf sichtbar sein.",
    title: "Gute Arbeit darf sichtbar sein",
    points: [
      ["Eigener Zugang", "Login mit E-Mail und Passwort, pro Objekt."],
      ["Pläne und Räume", "Der Auftraggeber sieht sein Objekt Raum für Raum."],
      ["Team", "Wer ist für das Objekt zuständig."],
      ["Tickets", "Wünsche und Meldungen direkt im Objekt."],
    ],
  },
];

/* ------------------------------------------------------------------
   Live-Benachrichtigungen unten mittig am Fenster (nur Icons und Text).
   Immer nur eine sichtbar; sie wechseln nacheinander, solange die Funktion
   offen ist. Im Überblick keine Karte.
   check = Erfolg (grüner Haken), warn = Warnung (roter Punkt), stat = Kennzahl.
   ------------------------------------------------------------------ */
export type LiveCard =
  | { kind: "check" | "warn"; title: string; sub: string }
  | { kind: "stat"; title: string; value: string };

/** So lange bleibt eine Benachrichtigung stehen, in Sekunden. */
export const LIVE_HOLD_SECONDS = 3;

export const LIVE_FEED: Record<string, LiveCard[]> = {
  zeiterfassung: [
    { kind: "check", title: "Andrea H. hat eingecheckt", sub: "Bürohaus Rheinallee · 05:58" },
    { kind: "check", title: "Check-out per NFC erfasst", sub: "Praxis Behrens · 3 h 12 min" },
  ],
  personalplanung: [
    { kind: "warn", title: "Krankmeldung eingegangen", sub: "Lindenthal · Fr 06:00" },
    { kind: "check", title: "Krankmeldung: Ersatz gefunden", sub: "Tom W. übernimmt" },
  ],
  finanzplanung: [
    { kind: "stat", title: "Marge diese Woche", value: "+ 18,4 %" },
    { kind: "check", title: "Rechnungen automatisch erstellt", sub: "Oktober · E-Rechnung" },
  ],
  "taskey-share": [
    { kind: "check", title: "Auftraggeber hat Bericht geöffnet", sub: "Praxis Behrens · 08:14" },
    { kind: "check", title: "Ticket erledigt", sub: "Teeküche 2. OG · Foto-Nachweis" },
  ],
};

/* ------------------------------------------------------------------
   Übersetzungen. IDs, Reihenfolge, Videos und Seitenverhältnisse sind in
   allen Sprachen gleich; nur die Texte unterscheiden sich. Die Videos
   zeigen die deutsche Oberfläche des Dashboards.
   ------------------------------------------------------------------ */
type FeatureText = Pick<Feature, "name" | "teaser" | "title" | "points">;

const withText = (texts: FeatureText[]): Feature[] => FEATURES.map((f, i) => ({ ...f, ...texts[i] }));

const FEATURES_EN = withText([
  {
    name: "Time tracking",
    teaser: "Check in with an NFC tag right in the room. The tags cannot be faked, and every entry shows up in the dashboard at once.",
    title: "Check in. With one tap",
    points: [
      ["One NFC tag per room", "Check-in and check-out without paper or catching up later."],
      ["Live overview", "See straight away who is on site and since when."],
      ["Time log", "Every entry with site, room, duration and cost."],
      ["Tamper-proof", "Staff can only clock in where the tag is."],
    ],
  },
  {
    name: "Staff scheduling",
    teaser: "The right team for every site. You see absences straight away and reschedule by drag and drop.",
    title: "Well planned, together",
    points: [
      ["Week, day and month view", "All staff and sites at a glance."],
      ["Sick notes", "Uncovered shifts show up immediately."],
      ["Drag and drop", "Move shifts in seconds."],
      ["Live utilisation", "Hours and percentage per employee."],
    ],
  },
  {
    name: "Finance",
    teaser: "Income, costs and result at a glance. Invoices are created automatically every month for every site.",
    title: "Finance with a clear view",
    points: [
      ["Finance overview", "Income, costs, EBITDA and P&L per month."],
      ["Automatic invoices", "One site, one invoice, automatically every month."],
      ["E-invoicing (ZUGFeRD)", "Check and send to all clients with one click."],
      ["DATEV export", "Record payments and hand them over cleanly to accounting."],
    ],
  },
  {
    name: "Taskey Share",
    teaser: "Your client sees live what is happening on their site. Good work deserves to be seen.",
    title: "Good work deserves to be seen",
    points: [
      ["Own login", "Access with email and password, per site."],
      ["Plans and rooms", "The client sees their site room by room."],
      ["Team", "Who is responsible for the site."],
      ["Tickets", "Requests and reports right on the site."],
    ],
  },
]);

const FEATURES_FR = withText([
  {
    name: "Pointage",
    teaser: "Pointage par tag NFC directement dans la pièce. Les tags sont infalsifiables, chaque pointage apparaît aussitôt dans le tableau de bord.",
    title: "Pointer. D’un simple geste",
    points: [
      ["Un tag NFC par pièce", "Arrivée et départ sans papier ni saisie après coup."],
      ["Vue en direct", "Voyez tout de suite qui est en intervention et depuis quand."],
      ["Journal de pointage", "Chaque pointage avec site, pièce, durée et coût."],
      ["Infalsifiable", "On ne pointe que là où se trouve le tag."],
    ],
  },
  {
    name: "Planning du personnel",
    teaser: "La bonne équipe pour chaque site. Les absences sautent aux yeux et vous replanifiez par glisser-déposer.",
    title: "Bien planifié, ensemble",
    points: [
      ["Vue semaine, jour et mois", "Tous les salariés et tous les sites d’un coup d’œil."],
      ["Arrêts maladie", "Les créneaux non couverts apparaissent immédiatement."],
      ["Glisser-déposer", "Déplacez une intervention en quelques secondes."],
      ["Charge en direct", "Heures et pourcentage par salarié."],
    ],
  },
  {
    name: "Finances",
    teaser: "Recettes, dépenses et résultat d’un coup d’œil. Les factures sont créées automatiquement chaque mois pour chaque site.",
    title: "Des finances lisibles",
    points: [
      ["Vue financière", "Recettes, dépenses, EBITDA et compte de résultat par mois."],
      ["Factures automatiques", "Un site, une facture, automatiquement chaque mois."],
      ["Facture électronique (ZUGFeRD)", "Vérifier et envoyer à tous les clients en un clic."],
      ["Export DATEV", "Saisir les paiements et les transmettre proprement à la comptabilité."],
    ],
  },
  {
    name: "Taskey Share",
    teaser: "Votre client voit en direct ce qui se passe sur son site. Le travail bien fait mérite d’être vu.",
    title: "Le travail bien fait mérite d’être vu",
    points: [
      ["Accès dédié", "Connexion par e-mail et mot de passe, par site."],
      ["Plans et pièces", "Le client voit son site pièce par pièce."],
      ["Équipe", "Qui est responsable du site."],
      ["Tickets", "Demandes et signalements directement sur le site."],
    ],
  },
]);

export const FEATURES_BY_LOCALE: Record<Locale, Feature[]> = { de: FEATURES, en: FEATURES_EN, fr: FEATURES_FR };

export const LIVE_FEED_BY_LOCALE: Record<Locale, Record<string, LiveCard[]>> = {
  de: LIVE_FEED,
  en: {
    zeiterfassung: [
      { kind: "check", title: "Andrea H. checked in", sub: "Rheinallee office · 05:58" },
      { kind: "check", title: "NFC check-out recorded", sub: "Behrens practice · 3 h 12 min" },
    ],
    personalplanung: [
      { kind: "warn", title: "Sick note received", sub: "Lindenthal · Fri 06:00" },
      { kind: "check", title: "Sick note: cover found", sub: "Tom W. takes over" },
    ],
    finanzplanung: [
      { kind: "stat", title: "Margin this week", value: "+ 18.4 %" },
      { kind: "check", title: "Invoices created automatically", sub: "October · e-invoice" },
    ],
    "taskey-share": [
      { kind: "check", title: "Client opened the report", sub: "Behrens practice · 08:14" },
      { kind: "check", title: "Ticket closed", sub: "Kitchenette 2nd floor · photo proof" },
    ],
  },
  fr: {
    zeiterfassung: [
      { kind: "check", title: "Andrea H. a pointé", sub: "Bureaux Rheinallee · 05h58" },
      { kind: "check", title: "Départ enregistré par NFC", sub: "Cabinet Behrens · 3 h 12 min" },
    ],
    personalplanung: [
      { kind: "warn", title: "Arrêt maladie reçu", sub: "Lindenthal · ven. 06h00" },
      { kind: "check", title: "Arrêt maladie : remplaçant trouvé", sub: "Tom W. prend le relais" },
    ],
    finanzplanung: [
      { kind: "stat", title: "Marge cette semaine", value: "+ 18,4 %" },
      { kind: "check", title: "Factures créées automatiquement", sub: "Octobre · facture électronique" },
    ],
    "taskey-share": [
      { kind: "check", title: "Le client a ouvert le rapport", sub: "Cabinet Behrens · 08h14" },
      { kind: "check", title: "Ticket résolu", sub: "Kitchenette 2e étage · preuve photo" },
    ],
  },
};

/** Feste Texte im Fenster. */
export const FW_UI: Record<
  Locale,
  {
    features: string;
    overview: string;
    title: string;
    lead: string;
    view: string;
    back: string;
    next: string;
    search: string;
    sample: string;
    animation: string;
  }
> = {
  de: {
    features: "Funktionen",
    overview: "Überblick",
    title: "Unsere zentralen Funktionen",
    lead: "Zeiterfassung, Personalplanung, Finanzen und Taskey Share: vier Funktionen, ein Dashboard. Wählen Sie links einen Ordner oder klicken Sie auf eine Karte, um die Funktion in Aktion zu sehen. Das ist nur ein grober Überblick: Taskey kann noch deutlich mehr.",
    view: "Ansehen",
    back: "Zurück",
    next: "Weiter",
    search: "Suchen …",
    sample: "Beispieldaten",
    animation: "Animation",
  },
  en: {
    features: "Features",
    overview: "Overview",
    title: "Our core features",
    lead: "Time tracking, staff scheduling, finance and Taskey Share: four features, one dashboard. Pick a folder on the left or click a card to see the feature in action. This is only a rough overview: Taskey does a lot more.",
    view: "View",
    back: "Back",
    next: "Next",
    search: "Search …",
    sample: "Sample data",
    animation: "Animation",
  },
  fr: {
    features: "Fonctionnalités",
    overview: "Vue d’ensemble",
    title: "Nos fonctionnalités clés",
    lead: "Pointage, planning du personnel, finances et Taskey Share : quatre fonctionnalités, un tableau de bord. Choisissez un dossier à gauche ou cliquez sur une carte pour voir la fonctionnalité en action. Ce n’est qu’un aperçu : Taskey en fait bien plus.",
    view: "Voir",
    back: "Retour",
    next: "Suivant",
    search: "Rechercher …",
    sample: "Données d’exemple",
    animation: "Animation",
  },
};
