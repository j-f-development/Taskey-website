/* ==================================================================
   Die einzige Quelle für Signup-, Dashboard- und Erstgespräch-Links.
   Bewusst ohne "use client", damit auch Serverkomponenten und
   strukturierte Daten die echten Werte bekommen.
   ================================================================== */

export const SIGNUP_URL = "https://signup.taskeyapp.com";
export const DASHBOARD_URL = "https://dashboard.taskeyapp.com";
export const DEMO_PATH = "/erstgespraech";
export const SHARE_URL = "https://share.taskeyapp.com";

/** Signup-Link mit UTM-Parametern (gleiches Schema wie components/landing/SignupButton). */
export function signupUrl(campaign?: string): string {
  if (!campaign) return SIGNUP_URL;
  const p = new URLSearchParams({ utm_source: "web", utm_medium: "cta", utm_campaign: campaign });
  return `${SIGNUP_URL}/?${p.toString()}`;
}

/** Kurzer Seitenschlüssel für UTM-Kampagnen: "/" → "home", "/en/pricing" → "pricing". */
export function pageKey(pathname: string | null | undefined): string {
  const clean = (pathname ?? "/").replace(/^\/(en|fr)(?=\/|$)/, "").replace(/^\/+|\/+$/g, "");
  return clean ? clean.replace(/\//g, "-") : "home";
}
