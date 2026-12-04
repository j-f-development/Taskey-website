// Client für die zentralen Rechtstexte aus dem payment-service.
// Quelle: https://dashboard.taskeyapp.com/api/payment/rechtliches
// Dieser Code fragt nur ab, speichert nicht, ändert nichts. Veröffentlichte
// Fassungen sind unveränderlich; neue Versionen sind neue Datensätze.

export type LegalKind =
  | "agb"
  | "vertrag"
  | "sla"
  | "avv"
  | "datenschutz"
  | "nutzung_share"
  | "nutzung_mitarbeiter"
  | "datenschutz_app";

export const LEGAL_KINDS: readonly LegalKind[] = [
  "agb",
  "vertrag",
  "sla",
  "avv",
  "datenschutz",
  "nutzung_share",
  "nutzung_mitarbeiter",
  "datenschutz_app",
] as const;

export const LEGAL_LABELS: Record<LegalKind, string> = {
  agb: "Allgemeine Geschäftsbedingungen (B2B)",
  vertrag: "Leistungsbeschreibung und Preisliste",
  sla: "Service Level Agreement",
  avv: "Auftragsverarbeitungsvertrag",
  datenschutz: "Datenschutzerklärung",
  nutzung_share: 'Nutzungsbedingungen „Taskey Share"',
  nutzung_mitarbeiter: "Nutzungsbedingungen für Mitarbeitende",
  datenschutz_app: "Datenschutzerklärung Mitarbeiter-App",
};

export function isLegalKind(v: string): v is LegalKind {
  return (LEGAL_KINDS as readonly string[]).includes(v);
}

export type LegalStatus = "published" | "archived";

export type LegalVersion = {
  kind: LegalKind;
  kind_label: string;
  title: string;
  version: string;
  status: LegalStatus;
  published_at: string;
  archived_at: string | null;
  sha256: string;
};

export type LegalDocument = LegalVersion & {
  body: string;
  versions: LegalVersion[];
};

export type LegalList = {
  documents: LegalVersion[];
};

const BASE_URL =
  process.env.LEGAL_API_URL?.replace(/\/+$/, "") ||
  "https://dashboard.taskeyapp.com/api/payment/rechtliches";

const FETCH_TIMEOUT_MS = 5000;

async function ladeJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/**
 * Lädt die gültige Fassung einer Rechtstext-Art oder eine bestimmte frühere
 * Fassung. Gibt `null` zurück, wenn die Art nicht unterstützt ist, die
 * Schnittstelle nicht erreichbar ist oder einen Fehler liefert.
 */
export async function ladeRechtstext(
  art: string,
  version?: string,
): Promise<LegalDocument | null> {
  if (!isLegalKind(art)) return null;
  const safeVersion =
    version && /^[A-Za-z0-9._-]{1,40}$/.test(version) ? version : null;
  const url = safeVersion
    ? `${BASE_URL}/${art}/${encodeURIComponent(safeVersion)}`
    : `${BASE_URL}/${art}`;
  return ladeJson<LegalDocument>(url);
}

/**
 * Lädt die Liste aller gültigen Dokumente (ohne Volltext). Nützlich für
 * Übersichten und das „Stand"-Datum.
 */
export async function ladeRechtsliste(): Promise<LegalList | null> {
  return ladeJson<LegalList>(BASE_URL);
}
