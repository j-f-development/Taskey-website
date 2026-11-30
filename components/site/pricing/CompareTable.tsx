import type { PricingCopy } from "@/components/site/i18n/pricing";
import { FEATURE_GROUPS, PLANS, type Cell } from "./plans";
import s from "./pricing.module.css";

function Value({ v, c }: { v: Cell; c: PricingCopy["compare"] }) {
  if (v === true)
    return (
      <span className={s.cYes}>
        <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3.5 8.2l3 3L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="tks-sr-only">{c.yes}</span>
      </span>
    );
  if (v === false)
    return (
      <span className={s.cNo}>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M3.5 7h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <span className="tks-sr-only">{c.no}</span>
      </span>
    );
  if (v === "addon") return <span className={s.cAddon}>{c.addon}</span>;
  if (v === "option") return <span className={s.cAddon}>{c.option}</span>;
  return <span className={s.cText}>{c.values[v]}</span>;
}

/** Vergleichstabelle: echte <table> mit Gruppenzeilen, auf dem Handy horizontal scrollbar mit fixierter erster Spalte. */
export default function CompareTable({ c }: { c: PricingCopy["compare"] }) {
  return (
    <div className={s.tableWrap} tabIndex={0} role="region" aria-labelledby="compare-title">
      <table className={s.table}>
        <caption className="tks-sr-only">{c.title}</caption>
        <thead>
          <tr>
            <th scope="col">{c.feature}</th>
            {PLANS.map((p) => (
              <th key={p.id} scope="col">
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        {FEATURE_GROUPS.map((g) => (
          <tbody key={g.id}>
            <tr className={s.groupRow}>
              <th scope="colgroup" colSpan={PLANS.length + 1}>
                {c.groups[g.id]}
              </th>
            </tr>
            {g.rows.map((r) => (
              <tr key={r.id}>
                <th scope="row">{c.rows[r.id]}</th>
                {PLANS.map((p) => (
                  <td key={p.id}>
                    <Value v={r.values[p.id]} c={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
