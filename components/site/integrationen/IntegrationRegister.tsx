import Link from "@/components/LocaleLink";
import {
  VERIFIED_INTEGRATIONS as INTEGRATIONS,
  STATUS_LABEL_DE,
  DIRECTION_LABEL_DE,
  type IntegrationRecord,
  type IntegrationStatus,
} from "@/lib/landing/integrationStatus";
import s from "./integrationen.module.css";

/** Systeme mit eigener Detailseite unter /integrationen/<slug>. */
const DETAIL_PAGES = new Set(["datev"]);

const CATEGORY_DE: Record<IntegrationRecord["category"], string> = {
  erp: "ERP",
  hcm: "HR / HCM",
  payroll: "Payroll",
  identity: "Identity",
  bi: "BI",
  communication: "Kommunikation",
  storage: "Datenhaltung",
};

/**
 * Farbe der Status-Pill. Native (navy), API (grün) und Standard-Export (blau) wie in der Referenz.
 * Auf der Roadmap ist neutral: noch nicht verfügbar, aber kein Fehler.
 */
const STATUS_TONE: Record<IntegrationStatus, string> = {
  native: s.statusNative,
  api: s.statusOk,
  connector: s.statusOk,
  export: s.statusInfo,
  custom: s.statusInfo,
  planned: s.statusNeutral,
};

/** 2026-09-26 → 26.09.2026 */
function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}.${m}.${y}` : iso;
}

export default function IntegrationRegister() {
  return (
    <div className={s.registerFrame}>
      <div
        className={s.registerCard}
        role="region"
        aria-label="Register der Integrationen, horizontal scrollbar"
        tabIndex={0}
      >
        <table className={s.table}>
          <colgroup>
            <col className={s.colSystem} />
            <col className={s.colCategory} />
            <col className={s.colStatus} />
            <col className={s.colDirection} />
            <col className={s.colDate} />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">System</th>
              <th scope="col">Kategorie</th>
              <th scope="col">Status</th>
              <th scope="col">Richtung</th>
              <th scope="col">Zuletzt geprüft</th>
            </tr>
          </thead>
          <tbody>
            {INTEGRATIONS.map((r) => (
              <tr key={r.slug}>
                <th scope="row" className={s.system}>
                  {DETAIL_PAGES.has(r.slug) ? (
                    <Link href={`/integrationen/${r.slug}`} className={s.systemLink}>
                      {r.name}
                    </Link>
                  ) : (
                    r.name
                  )}
                </th>
                <td>{CATEGORY_DE[r.category]}</td>
                <td>
                  <span className={`${s.status} ${STATUS_TONE[r.status]}`}>{STATUS_LABEL_DE[r.status]}</span>
                </td>
                <td>{DIRECTION_LABEL_DE[r.direction]}</td>
                <td className={s.date}>
                  <time dateTime={r.lastReviewed}>{formatDate(r.lastReviewed)}</time>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
