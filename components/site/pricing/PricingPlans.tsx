"use client";

import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import LocaleLink from "@/components/LocaleLink";
import { CtaDemo, CtaSignup } from "@/components/site/Cta";
import { PRICING, fill } from "@/components/site/i18n/pricing";
import { useLocale } from "@/components/site/useCopy";
import {
  ANNUAL_SAVING_PCT,
  PLANS,
  PROMO,
  TRIAL_DAYS,
  formatEuro,
  isPromoActive,
  priceFor,
  promoPrice,
  type Billing,
} from "./plans";
import s from "./pricing.module.css";

const ORDER: Billing[] = ["monthly", "annual"];

const noopSubscribe = () => () => {};
/** Server rendert die Aktion, der Browser prüft danach das echte Datum. */
function usePromoActive() {
  return useSyncExternalStore(noopSubscribe, () => isPromoActive(), () => true);
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8.2l3 3L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Umschalter monatlich/jährlich als Radiogruppe (Pfeiltasten wechseln). */
export function BillingToggle({
  value,
  onChange,
  label,
  labels,
  tone = "dark",
}: {
  value: Billing;
  onChange: (b: Billing) => void;
  label: string;
  labels: Record<Billing, string>;
  tone?: "dark" | "light";
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const next = ORDER[(ORDER.indexOf(value) + 1) % 2];
    onChange(next);
    refs.current[ORDER.indexOf(next)]?.focus();
  };
  return (
    <div className={`${s.toggle} ${tone === "light" ? s.toggleLight : ""}`} role="radiogroup" aria-label={label}>
      <span className={s.toggleThumb} data-pos={ORDER.indexOf(value)} aria-hidden="true" />
      {ORDER.map((b, i) => (
        <button
          key={b}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={value === b}
          tabIndex={value === b ? 0 : -1}
          className={value === b ? s.toggleOn : undefined}
          onClick={() => onChange(b)}
          onKeyDown={onKey}
        >
          {labels[b]}
        </button>
      ))}
    </div>
  );
}

export default function PricingPlans() {
  const locale = useLocale();
  const c = PRICING[locale];
  const [billing, setBilling] = useState<Billing>("annual");
  const v = { trial: TRIAL_DAYS, pct: ANNUAL_SAVING_PCT };
  const labels = { monthly: c.billing.monthly, annual: fill(c.billing.annual, v) };
  const promo = usePromoActive();
  const pv = { pct: PROMO.pct, months: PROMO.months, end: c.promo.end };

  return (
    <div className={s.plansIn}>
      {promo && (
        <aside className={s.promo} aria-label={c.promo.eyebrow}>
          <span className={s.promoEyebrow}>{c.promo.eyebrow}</span>
          <p className={s.promoTitle}>{fill(c.promo.title, pv)}</p>
          <p className={s.promoText}>{fill(c.promo.text, pv)}</p>
        </aside>
      )}
      <BillingToggle value={billing} onChange={setBilling} label={c.billing.label} labels={labels} />

      <div className={s.cards}>
        {PLANS.map((p) => {
          const pc = c.plans[p.id];
          const price = priceFor(p, billing);
          return (
            <article key={p.id} className={`${s.plan} ${p.featured ? s.planPro : ""}`} aria-labelledby={`plan-${p.id}`}>
              <div className={s.planTop}>
                <h3 id={`plan-${p.id}`}>{p.name}</h3>
                {p.featured && <span className={s.best}>{c.popular}</span>}
              </div>
              <p className={s.psub}>{pc.sub}</p>
              <div className={s.price} aria-live="polite">
                {promo ? (
                  <s className={s.priceOld}>
                    <span className="tks-sr-only">{c.promo.regular}: </span>
                    {formatEuro(price, locale)}
                  </s>
                ) : (
                  billing === "annual" && (
                    <s className={s.priceOld}>
                      <span className="tks-sr-only">{c.billing.monthly}: </span>
                      {formatEuro(p.monthly, locale)}
                    </s>
                  )
                )}
                <strong>{formatEuro(promo ? promoPrice(price) : price, locale)}</strong>
                <span>{c.perMonth}</span>
                {promo && <em className={s.promoTag}>{fill(c.promo.tag, pv)}</em>}
              </div>
              <p className={s.priceNote}>
                {promo && `${fill(c.promo.then, { ...pv, regular: formatEuro(price, locale) })} `}
                {billing === "annual" ? c.annualNote : c.monthlyNote}
              </p>
              <p className={s.badge}>{pc.badge}</p>
              <ul className={s.feat}>
                {pc.features.map((f) => (
                  <li key={f}>
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
              <a className={s.more} href="#vergleich">
                {c.compareLink}
              </a>
              <CtaSignup
                position={`plan_${p.id}`}
                variant={p.featured ? "white" : "glass"}
                className={s.planCta}
              />
              <p className={s.trial}>{fill(c.trialRibbon, v)}</p>
            </article>
          );
        })}
      </div>

      <article className={s.enterprise} aria-labelledby="plan-share-addon">
        <div>
          <h3 id="plan-share-addon">
            {c.shareAddon.name} <span>{c.shareAddon.badge}</span>
          </h3>
          <p>{c.shareAddon.text}</p>
        </div>
        <LocaleLink href="/features#taskey-share" className="tks-btn tks-btn--glass">
          {c.shareAddon.cta}
        </LocaleLink>
      </article>

      <article className={s.enterprise} aria-labelledby="plan-enterprise">
        <div>
          <h3 id="plan-enterprise">
            {c.enterprise.name} <span>{c.enterprise.price}</span>
          </h3>
          <p>{c.enterprise.text}</p>
          {/* [PRÜFEN: Leistungsumfang Enterprise (z. B. SSO, API, SLA) bestätigen. Bis dahin keine Liste anzeigen.] */}
        </div>
        <LocaleLink href="/erstgespraech" className="tks-btn tks-btn--glass">
          {c.enterprise.cta}
        </LocaleLink>
      </article>

      <p className={s.guar}>
        <strong>{fill(c.guarantee.strong, v)}</strong> {c.guarantee.text}
      </p>
      <div className={s.guarCta}>
        <CtaDemo position="pricing_plans" variant="white" />
        <CtaSignup position="pricing_plans" variant="glass" />
      </div>
      {promo && <p className={s.fine}>{fill(c.promo.fine, pv)}</p>}
      {c.fine.map((f) => (
        <p key={f} className={s.fine}>
          {f}
        </p>
      ))}
    </div>
  );
}
