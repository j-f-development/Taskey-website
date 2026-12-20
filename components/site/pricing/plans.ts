/* ==================================================================
   EINZIGE QUELLE für Preise und Tarif-Umfang.
   Alle angezeigten Preise (Preisseite, Startseite, FAQ, Metadaten,
   strukturierte Daten) kommen von hier. public/llms.txt und
   public/llms-full.txt sind statisch und müssen bei Änderungen von Hand
   angeglichen werden (siehe RELAUNCH_REPORT.md).

   Preise bestätigt am 30.11.2026 (Stand der Live-Seite):
   - Jahresabo: 12 Monate Laufzeit, monatlich abgebucht
   - Monatlich kündbar: Aufschlag gegenüber dem Jahresabo
   Alle Preise netto zzgl. USt.
   Bewusst ohne "use client", damit Server und Client dieselben Werte nutzen.
   ================================================================== */

import type { Locale } from "@/lib/i18n-metadata";

export type PlanId = "beginner" | "pro" | "business";
export type Billing = "monthly" | "annual";

export type Plan = {
  id: PlanId;
  name: string;
  /** Preis pro Monat, monatlich kündbar (netto) */
  monthly: number;
  /** Preis pro Monat im Jahresabo (netto) */
  annual: number;
  /** angelegte Objekte; null = unbegrenzt */
  objects: number | null;
  featured?: boolean;
};

export const PLANS: Plan[] = [
  { id: "beginner", name: "Beginner", monthly: 85.7, annual: 79.35, objects: 25 },
  { id: "pro", name: "Pro", monthly: 188.97, annual: 174.97, objects: 65, featured: true },
  { id: "business", name: "Business", monthly: 309.26, annual: 286.35, objects: null },
];

/** Hinweis am Umschalter „Jährlich −7 %“ (annual-Preis rund 7 % günstiger als monthly). */
export const ANNUAL_SAVING_PCT = 7;

/** Einstiegspreis „ab …“ (günstigster Monatspreis im Jahresabo). */
export const FROM_PRICE = Math.min(...PLANS.map((p) => p.annual));

/** Kostenlose Testphase in Tagen (AGB § 6, nur Self-Service-Anmeldung). */
export const TRIAL_DAYS = 14;

export const CURRENCY = "EUR";

/** Gültigkeit für strukturierte Daten (Offer.priceValidUntil). */
export const PRICE_VALID_UNTIL = "2027-12-31";

/* ------------------------------------------------------------------
   Weihnachtsaktion 2026: {pct} % Rabatt auf die ersten {months} Monate.
   Nur Anzeige auf der Website. Der Rabatt muss im Abrechnungssystem
   (Stripe) separat hinterlegt sein. Nach endsAt blendet sich alles aus.
   ------------------------------------------------------------------ */
export const PROMO = {
  pct: 30,
  months: 2,
  /** Letzter Tag für Abschlüsse, 23:59 Uhr deutscher Zeit */
  endsAt: "2026-12-31T23:59:59+01:00",
} as const;

export function isPromoActive(now: Date = new Date()) {
  return now.getTime() <= new Date(PROMO.endsAt).getTime();
}

/** Aktionspreis pro Monat, auf Cent gerundet. */
export const promoPrice = (n: number) => Math.round(n * (100 - PROMO.pct)) / 100;

export const planById = (id: PlanId) => PLANS.find((p) => p.id === id)!;

export function priceFor(plan: Plan, billing: Billing) {
  return billing === "annual" ? plan.annual : plan.monthly;
}

const NUMBER_LOCALE: Record<Locale, string> = { de: "de-DE", en: "en-GB", fr: "fr-FR" };

/** 69 → „69 €“ (de/fr) bzw. „€69“ (en); Cent nur, wenn vorhanden. */
export function formatEuro(n: number, locale: Locale = "de") {
  const cents = Math.round(n * 100) % 100 !== 0;
  return new Intl.NumberFormat(NUMBER_LOCALE[locale], {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(n);
}

/** Preis als Zeichenkette für strukturierte Daten („74.52“). */
export const schemaPrice = (n: number) => n.toFixed(2).replace(/\.00$/, "");

/* ------------------------------------------------------------------
   Leistungen je Tarif. Beschriftungen stehen in i18n/pricing.ts.
   true = enthalten, false = nicht enthalten, "addon" = zubuchbar (kommt bald), "option" = als Add-on zubuchbar,
   string-Werte werden über i18n übersetzt (z. B. "upTo25").
   ------------------------------------------------------------------ */
export type Cell = boolean | "addon" | "option" | "upTo25" | "upTo65" | "unlimited";

export type FeatureRow = { id: string; values: Record<PlanId, Cell> };
export type FeatureGroup = { id: string; rows: FeatureRow[] };

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: "capture",
    rows: [
      { id: "nfc", values: { beginner: true, pro: true, business: true } },
      { id: "photo", values: { beginner: true, pro: true, business: true } },
    ],
  },
  {
    id: "planning",
    rows: [
      { id: "staff", values: { beginner: false, pro: true, business: true } },
      { id: "deployment", values: { beginner: false, pro: true, business: true } },
    ],
  },
  {
    id: "finance",
    rows: [
      { id: "financeTools", values: { beginner: true, pro: true, business: true } },
      { id: "margins", values: { beginner: false, pro: true, business: true } },
      { id: "datev", values: { beginner: false, pro: false, business: true } },
      { id: "payroll", values: { beginner: false, pro: "addon", business: "addon" } },
    ],
  },
  {
    id: "clients",
    // Taskey Share ist ein Add-on, in jedem Tarif zubuchbar (Preis auf Anfrage)
    rows: [{ id: "share", values: { beginner: "option", pro: "option", business: "option" } }],
  },
  {
    id: "ai",
    rows: [
      { id: "aiConnectors", values: { beginner: false, pro: true, business: true } },
    ],
  },
  {
    id: "scope",
    rows: [
      { id: "objectCount", values: { beginner: "upTo25", pro: "upTo65", business: "unlimited" } },
      { id: "locations", values: { beginner: false, pro: false, business: "unlimited" } },
      { id: "employees", values: { beginner: "unlimited", pro: "unlimited", business: "unlimited" } },
    ],
  },
  {
    id: "service",
    rows: [
      { id: "servers", values: { beginner: true, pro: true, business: true } },
      { id: "updates", values: { beginner: true, pro: true, business: true } },
      { id: "roles", values: { beginner: false, pro: false, business: true } },
      { id: "priority", values: { beginner: false, pro: false, business: true } },
    ],
  },
];

/* ------------------------------------------------------------------
   Tarifrechner: Welcher Tarif passt? Reine Logik, ohne Texte.
   ------------------------------------------------------------------ */
export type FinderNeeds = {
  objects: number;
  planning: boolean;
  margins: boolean;
  datev: boolean;
  locations: boolean;
};

export type FinderReason = "over65" | "over25" | "datev" | "locations" | "planning" | "margins";

export function recommend(needs: FinderNeeds): { plan: Plan; reasons: FinderReason[] } {
  const n = Math.max(1, Math.floor(needs.objects || 1));
  const reasons: FinderReason[] = [];
  let id: PlanId = "beginner";
  if (n > 65) reasons.push("over65");
  else if (n > 25) reasons.push("over25");
  if (needs.datev) reasons.push("datev");
  if (needs.locations) reasons.push("locations");
  if (needs.planning) reasons.push("planning");
  if (needs.margins) reasons.push("margins");
  if (n > 25 || needs.planning || needs.margins) id = "pro";
  if (n > 65 || needs.datev || needs.locations) id = "business";
  return { plan: planById(id), reasons };
}
