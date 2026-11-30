/**
 * Preis-Konfiguration der Abonnements (übernommen aus pricing-client-apple.tsx).
 * Einzige Quelle für Preise, Rabatt und Leistungen; alle angezeigten Zahlen werden daraus berechnet.
 */
import { SIGNUP_URL, DEMO_PATH } from "@/components/site/links";

export type PlanId = "beginner" | "professional" | "business";
export type Cadence = "monthly" | "annual";

export type Plan = {
  id: PlanId;
  name: string;
  /** Monatspreis in Euro bei monatlicher Zahlung */
  price: number;
  priceSuffix: string;
  tagline: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
};

/** Rabatt beim Jahresabo. Jahrespreis pro Monat = Math.round(monat * (1 - ANNUAL_DISCOUNT)). */
export const ANNUAL_DISCOUNT = 0.15;

export const BASE_PLANS: Plan[] = [
  {
    id: "beginner",
    name: "Beginner",
    price: 69,
    priceSuffix: "/Monat",
    tagline: "Der saubere Einstieg. Zeiterfassung, Planung, Nachweise, Finanzen.",
    features: [
      "Bis 50 Objekte",
      "NFC-Zeiterfassung",
      "Personalplanung",
      "Einsatzplanung",
      "Nachweise mit Foto",
      "Finanztools",
      "Server in Deutschland",
    ],
    ctaLabel: "Abo auswählen",
    ctaHref: SIGNUP_URL,
  },
  {
    id: "professional",
    name: "Pro",
    price: 179,
    priceSuffix: "/Monat",
    tagline: "Mit Lohnabrechnung und Auftraggeber-Portal. Bis zu 100 Objekte.",
    features: [
      "Alles aus Beginner",
      "Lohnabrechnung integriert",
      "Auftraggeber-Portal",
      "Live-Margen und Reports",
      "Bis zu 100 angelegte Objekte",
    ],
    ctaLabel: "Abo auswählen",
    ctaHref: SIGNUP_URL,
    featured: true,
  },
  {
    id: "business",
    name: "Business",
    price: 249,
    priceSuffix: "/Monat",
    tagline: "Ohne Grenzen. Unbegrenzt Objekte und Standorte.",
    features: [
      "Alles aus Pro",
      "Unbegrenzt angelegte Objekte",
      "Unbegrenzt Standorte",
      "DATEV-Export",
      "Erweiterte Rollen und Rechte",
      "Priorisierter Support",
    ],
    ctaLabel: "Abo auswählen",
    ctaHref: SIGNUP_URL,
  },
];

export const ENTERPRISE_PLAN = {
  id: "enterprise",
  name: "Enterprise",
  price: "Individuell",
  /** ohne Punkt am Ende, der quadratische Punkt wird angehängt */
  tagline: "Für Konzerne, Kliniken und Verkehrsbetriebe",
  description:
    "Konfiguriert für Ihre Standorte, Rollen und Prüfungen. Preis entsteht aus Scope, nicht aus Paketlogik.",
  features: [
    "SSO und SAML",
    "API und PMS-Integrationen",
    "Dediziertes SLA",
    "Individuelle Workflows",
    "Dedicated Customer Success",
  ],
  ctaLabel: "Enterprise anfragen",
  ctaHref: DEMO_PATH,
} as const;

export type PricedPlan = Plan & {
  /** angezeigter Preis pro Monat für die gewählte Laufzeit */
  monthly: number;
  /** Summe pro Jahr bei Jahresabo */
  yearlyTotal: number;
  /** Ersparnis pro Jahr gegenüber monatlicher Zahlung */
  yearlySavings: number;
};

export function pricePlan(plan: Plan, cadence: Cadence): PricedPlan {
  const annualMonthly = Math.round(plan.price * (1 - ANNUAL_DISCOUNT));
  const yearlyTotal = annualMonthly * 12;
  return {
    ...plan,
    monthly: cadence === "annual" ? annualMonthly : plan.price,
    yearlyTotal,
    yearlySavings: plan.price * 12 - yearlyTotal,
  };
}

export const formatEuro = (n: number) => `€${n.toLocaleString("de-DE")}`;
