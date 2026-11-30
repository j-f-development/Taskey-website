"use client";

import { useState } from "react";
import { PRICING, fill } from "@/components/site/i18n/pricing";
import { useLocale } from "@/components/site/useCopy";
import { BillingToggle } from "./PricingPlans";
import { ANNUAL_SAVING_PCT, formatEuro, priceFor, recommend, type Billing, type FinderNeeds } from "./plans";
import s from "./pricing.module.css";

type Need = Exclude<keyof FinderNeeds, "objects">;
const NEEDS: Need[] = ["planning", "share", "margins", "datev", "locations"];

/** Tarifrechner: Objekte und Funktionen rein, Empfehlung mit Listenpreis raus. */
export default function PlanFinder() {
  const locale = useLocale();
  const c = PRICING[locale];
  const f = c.finder;
  const [billing, setBilling] = useState<Billing>("annual");
  const [objects, setObjects] = useState(30);
  const [needs, setNeeds] = useState<Record<Need, boolean>>({
    planning: true,
    share: false,
    margins: false,
    datev: false,
    locations: false,
  });

  const { plan, reasons } = recommend({ objects, ...needs });
  const price = priceFor(plan, billing);
  const labels = {
    monthly: c.billing.monthly,
    annual: fill(c.billing.annual, { pct: ANNUAL_SAVING_PCT }),
  };

  return (
    <div className={s.wcard} aria-labelledby="plan-finder-title">
      <h3 id="plan-finder-title" className={s.wTitle}>
        {f.title}
      </h3>
      <p className={s.wSub}>{f.text}</p>
      <div className={s.cgrid}>
        <form className={s.cform} onSubmit={(e) => e.preventDefault()}>
          <span className={s.lab}>
            {f.billing}
          </span>
          <BillingToggle value={billing} onChange={setBilling} label={f.billing} labels={labels} tone="light" />

          <label className={s.lab} htmlFor="finder-objects">
            {f.objects}
          </label>
          <div className={s.numRow}>
            <input
              id="finder-objects"
              className={s.range}
              type="range"
              min={1}
              max={150}
              value={Math.min(objects, 150)}
              onChange={(e) => setObjects(Number(e.target.value))}
              style={{ ["--p" as string]: `${((Math.min(objects, 150) - 1) / 149) * 100}%` }}
              aria-describedby="finder-objects-value"
            />
            <div className={s.num}>
              <input
                type="number"
                min={1}
                inputMode="numeric"
                value={objects}
                aria-label={f.objects}
                onChange={(e) => setObjects(Math.max(1, Math.floor(Number(e.target.value) || 1)))}
              />
              <span id="finder-objects-value">{f.objectsUnit}</span>
            </div>
          </div>

          <fieldset className={s.needs}>
            <legend className={s.lab}>{f.needs}</legend>
            {NEEDS.map((n) => (
              <label key={n}>
                <input type="checkbox" checked={needs[n]} onChange={(e) => setNeeds({ ...needs, [n]: e.target.checked })} />
                {f[n]}
              </label>
            ))}
          </fieldset>
        </form>

        <div className={s.sum} aria-live="polite">
          <span className={s.lab}>
            {f.result}: <b>{plan.name}</b>
          </span>
          <p className={s.tot}>
            {formatEuro(price, locale)}
            <small> {c.perMonth}</small>
          </p>
          <dl className={s.lines}>
            <div>
              <dt>{f.contract}</dt>
              <dd>{billing === "annual" ? f.contractAnnual : f.contractMonthly}</dd>
            </div>
            <div>
              <dt>{f.objectsIn}</dt>
              <dd>{plan.objects === null ? f.unlimited : fill(f.upTo, { n: plan.objects })}</dd>
            </div>
            <div>
              <dt>{f.staff}</dt>
              <dd>{f.staffNote}</dd>
            </div>
          </dl>
          <p className={s.disc}>
            {reasons.length > 0 && `${f.because}: ${reasons.map((r) => f.reasons[r]).join(", ")}. `}
            {f.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
