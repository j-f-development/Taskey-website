"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "motion/react";
import { CLOSE_FACTOR, EASE_IN_OUT, EASE_OUT, durations } from "@/lib/motion";
import Pill from "@/components/site/Pill";
import Dotted from "@/components/site/Dotted";
import {
  ANNUAL_DISCOUNT,
  BASE_PLANS,
  ENTERPRISE_PLAN,
  formatEuro,
  pricePlan,
  type Cadence,
  type PricedPlan,
} from "./plans";
import s from "./pricing.module.css";

/** Umschalter, drei Tarifkarten und Enterprise-Karte. */
export default function PricingPlans() {
  const [cadence, setCadence] = useState<Cadence>("monthly");
  const plans = BASE_PLANS.map((p) => pricePlan(p, cadence));
  const annual = cadence === "annual";
  const discountPct = Math.round(ANNUAL_DISCOUNT * 100);

  return (
    <section className={s.plans} aria-label="Tarife">
      <div className={s.toggleWrap}>
        <div className={s.toggle} role="group" aria-label="Zahlungsweise">
          <ToggleButton active={!annual} onClick={() => setCadence("monthly")}>
            Monatlich
          </ToggleButton>
          <ToggleButton active={annual} onClick={() => setCadence("annual")}>
            Jährlich · {discountPct} % sparen
          </ToggleButton>
        </div>
        <div className={s.hintSlot} aria-live="polite">
          <Reveal show={annual} id="hint">
            <span className={s.hint}>Sie zahlen bequem monatlich, die Laufzeit beträgt 12 Monate.</span>
          </Reveal>
        </div>
      </div>

      <div className={s.grid}>
        {plans.map((p) => (
          <PlanCard key={p.id} plan={p} annual={annual} />
        ))}
      </div>

      <div className={`${s.enterprise} tks-dots-navy`}>
        <div className={s.enterpriseText}>
          <span className={s.planName}>{ENTERPRISE_PLAN.name}</span>
          <h3 className={`tks-display ${s.enterpriseTitle}`}>
            <Dotted>{ENTERPRISE_PLAN.tagline}</Dotted>
          </h3>
          <p className={s.enterpriseCopy}>{ENTERPRISE_PLAN.description}</p>
        </div>
        <ul className={s.chips}>
          {ENTERPRISE_PLAN.features.map((f) => (
            <li key={f} className={s.chip}>
              {f}
            </li>
          ))}
        </ul>
        <Pill href={ENTERPRISE_PLAN.ctaHref} variant="primary">
          {ENTERPRISE_PLAN.ctaLabel}
        </Pill>
      </div>
    </section>
  );
}

function ToggleButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <button
      type="button"
      className={s.toggleBtn}
      aria-pressed={active}
      data-active={active || undefined}
      onClick={onClick}
    >
      {/* Die Navy-Markierung gleitet zwischen den Optionen (Press). */}
      {active && (
        <motion.span
          layoutId="pricing-cadence-marker"
          className={s.toggleMarker}
          transition={{ duration: durations(reduced).PRESS, ease: EASE_OUT }}
          aria-hidden
        />
      )}
      <span className={s.toggleLabel}>{children}</span>
    </button>
  );
}

/** Klappt Inhalt mit Reveal auf und schneller wieder zu. */
function Reveal({ show, id, children }: { show: boolean; id: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  const { REVEAL } = durations(reduced);
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.div
          key={id}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1, transition: { duration: REVEAL, ease: EASE_OUT } }}
          exit={{ height: 0, opacity: 0, transition: { duration: REVEAL * CLOSE_FACTOR, ease: EASE_IN_OUT } }}
          style={{ overflow: "hidden" }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Preis zählt beim Umschalten in Reveal zum neuen Wert. */
function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  const [initial] = useState(value);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || shown.current === value) return;
    const controls = animate(shown.current, value, {
      duration: durations(reduced).REVEAL,
      ease: EASE_OUT,
      onUpdate: (v) => {
        shown.current = v;
        el.textContent = Math.round(v).toString();
      },
      onComplete: () => {
        shown.current = value;
        el.textContent = value.toString();
      },
    });
    return () => controls.stop();
  }, [value, reduced]);
  return <span ref={ref}>{initial}</span>;
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className={s.check}>
      <path d="M3.5 8.2l3 3L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlanCard({ plan, annual }: { plan: PricedPlan; annual: boolean }) {
  const dark = !!plan.featured;
  return (
    <div className={`${s.card} ${dark ? s.cardDark : ""}`} data-plan={plan.id}>
      <div className={s.cardHead}>
        <span className={s.planName}>{plan.name}</span>
        {dark && <span className={s.badge}>BELIEBT</span>}
      </div>
      <div className={s.priceRow}>
        <span className={s.price} data-price>
          €<CountUp value={plan.monthly} />
        </span>
        <span className={s.priceSuffix}>{plan.priceSuffix}</span>
      </div>
      <Reveal show={annual} id="annual">
        <span className={s.annual} data-annual>
          Jahresabo · gesamt {formatEuro(plan.yearlyTotal)} pro Jahr
          <br />
          <span className={s.save}>Sie sparen {formatEuro(plan.yearlySavings)} gegenüber monatlich</span>
        </span>
      </Reveal>
      <p className={s.tagline}>{plan.tagline}</p>
      <ul className={s.features}>
        {plan.features.map((f) => (
          <li key={f}>
            <Check />
            {f}
          </li>
        ))}
      </ul>
      <Pill href={plan.ctaHref} variant={dark ? "white" : "primary"} className={s.cta}>
        {plan.ctaLabel}
      </Pill>
    </div>
  );
}
