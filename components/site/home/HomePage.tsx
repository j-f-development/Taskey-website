import Image from "next/image";
import LocaleLink from "@/components/LocaleLink";
import { CtaDemo, CtaSignup } from "@/components/site/Cta";
import Faq from "@/components/site/Faq";
import { HOME, type HomeCopy } from "@/components/site/i18n/home";
import { formatEuro, planById, TRIAL_DAYS } from "@/components/site/pricing/plans";
import type { Locale } from "@/lib/i18n-metadata";
import GermanyMap from "./GermanyMap";
import HomeHero from "./HomeHero";
import { LazyFeatureWindow, LazyFloorPlan } from "./LazyDemos";
import PillarTabs from "./PillarTabs";
import s from "./sections.module.css";

/** Kundenstimmen erst einblenden, wenn echte Zitate vorliegen. Keine Zitate erfinden. */
export const SHOW_TESTIMONIALS = false;

/** Sichtbare FAQ mit Preisen aus plans.ts. Einträge ohne bestätigte Antwort (hidden) fallen weg. */
export function homeFaq(locale: Locale) {
  const v: Record<string, string> = {
    beginner: formatEuro(planById("beginner").annual, locale),
    pro: formatEuro(planById("pro").annual, locale),
    business: formatEuro(planById("business").annual, locale),
    beginnerMonthly: formatEuro(planById("beginner").monthly, locale),
    trial: String(TRIAL_DAYS),
  };
  return HOME[locale].faq.items
    .filter((f) => !f.hidden && f.a)
    .map((f) => ({ q: f.q, a: f.a.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? "") }));
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

function Why({ c }: { c: HomeCopy["why"] }) {
  return (
    <section className={`tks-wrap ${s.block}`} aria-labelledby="home-why">
      <h2 id="home-why" className="tks-h-section">
        {c.title}
      </h2>
      <div className={s.whyGrid}>
        {[c.problem, c.solution].map((card, i) => (
          <article key={card.eyebrow} className={`${s.wCard} ${i ? s.wDark : s.wLight}`}>
            <span className={s.wLabel}>{card.eyebrow}</span>
            <h3 className="tks-balance">{card.title}</h3>
            <ul>
              {card.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Dashboard({ c }: { c: HomeCopy["dashboard"] }) {
  return (
    <section className={`tks-wrap ${s.block}`} aria-labelledby="home-dashboard">
      <div className={s.dHead}>
        <div>
          <h2 id="home-dashboard" className="tks-h-section tks-balance">
            {c.title}
          </h2>
          <p className={s.lede}>{c.text}</p>
        </div>
        <div className={s.dLinks}>
          <LocaleLink href="/features" className="tks-link-arrow">
            {c.all} <Arrow />
          </LocaleLink>
          <LocaleLink href="/integrationen" className="tks-link-arrow">
            {c.integrations} <Arrow />
          </LocaleLink>
        </div>
      </div>
      <div id="funktionen" className={s.fwFrame}>
        <LazyFeatureWindow />
      </div>
    </section>
  );
}

function Share({ c }: { c: HomeCopy["share"] }) {
  return (
    <section className={`tks-wrap ${s.block}`} aria-labelledby="home-share">
      <div className={s.shareCard}>
        <div className={s.shareText}>
          <span className={s.eyebrow}>{c.eyebrow}</span>
          <h2 id="home-share" className="tks-h-section tks-balance">
            {c.title}
          </h2>
          <p className={s.lede}>{c.text}</p>
          <ul className={s.checks}>
            {c.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className={s.small}>{c.plan}</p>
          <LocaleLink href="/features#taskey-share" className="tks-link-arrow">
            {c.more} <Arrow />
          </LocaleLink>
        </div>
        <LazyFloorPlan />
      </div>
    </section>
  );
}

function Hosted({ c }: { c: HomeCopy["hosted"] }) {
  return (
    <section className={`tks-wrap ${s.block}`} aria-labelledby="home-hosted">
      <div className={s.eCard}>
        <GermanyMap className={s.eMap} color="#2f5b94" opacity={0.85} ring="rgba(47,91,148,0.35)" label={c.mapLabel} />
        <div>
          <h2 id="home-hosted" className="tks-h-section">
            {c.title}
          </h2>
          <p className={s.lede}>{c.text}</p>
          <LocaleLink href="/datenschutz" className="tks-btn tks-btn--primary" style={{ marginTop: 24 }}>
            {c.privacy}
          </LocaleLink>
          <div className={s.eBack}>
            <span>{c.builtIn}</span>
            <ul>
              {c.builtInItems.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Proofs({ c }: { c: HomeCopy["proofs"] }) {
  const [big, ...rest] = c.items;
  return (
    <section className={`tks-wrap ${s.block}`} aria-labelledby="home-proofs">
      <h2 id="home-proofs" className="tks-h-section">
        {c.title}
      </h2>
      <div className={s.prGrid}>
        <figure className={`${s.prCard} ${s.prBig}`}>
          <span className={s.prTag}>{c.tag}</span>
          <div className={s.prPhoto}>
            <Image src={big.img} alt={big.alt} fill sizes="(max-width: 1023px) 92vw, 680px" />
            <span className={s.prStamp}>
              {big.place}
              <br />
              {big.time}
            </span>
          </div>
          <p className={s.prLead}>{c.lead}</p>
          <figcaption>
            <span className={s.prAv}>{big.by}</span>
            <span className={s.prWho}>
              <b>{c.serviceLabel}</b>
              <span>{big.service}</span>
            </span>
          </figcaption>
        </figure>
        {rest.map((p) => (
          <figure key={p.img} className={`${s.prCard} ${s.prSmall}`}>
            {/* Fotos sind Hochformat (4:5): ganz zeigen statt als Streifen anschneiden */}
            <div className={s.prThumb}>
              <Image src={p.img} alt={p.alt} fill sizes="(max-width: 1023px) 40vw, 200px" />
            </div>
            <div className={s.prText}>
              <p className={s.prPlace}>{p.place}</p>
              <p className={s.prTime}>{p.time}</p>
              <figcaption>
                <span className={s.prAv}>{p.by}</span>
                <span className={s.prWho}>
                  <b>{c.serviceLabel}</b>
                  <span>{p.service}</span>
                </span>
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
      <p className={s.note}>{c.note}</p>
    </section>
  );
}

/**
 * Kundenstimmen: Aufbau steht, Inhalte fehlen bewusst.
 * [PRÜFEN: echte, freigegebene Zitate mit Name, Rolle und Firma einsetzen, dann SHOW_TESTIMONIALS = true]
 */
const TESTIMONIALS: { quote: string; name: string; role: string }[] = [];

function Testimonials({ c }: { c: HomeCopy["testimonials"] }) {
  if (!SHOW_TESTIMONIALS || TESTIMONIALS.length === 0) return null;
  return (
    <section className={`tks-wrap ${s.block}`} aria-labelledby="home-voices">
      <h2 id="home-voices" className="tks-h-section">
        {c.title}
      </h2>
      <div className={s.voices}>
        {TESTIMONIALS.map((t) => (
          <figure key={t.name} className={s.voice}>
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <b>{t.name}</b> · {t.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Start({ c }: { c: HomeCopy["start"] }) {
  return (
    <section className={`tks-wrap ${s.block}`} aria-labelledby="home-start">
      <h2 id="home-start" className="tks-h-section">
        {c.title}
      </h2>
      {/* [PRÜFEN: Dauer je Schritt (z. B. „30 Minuten“, „wenige Tage“) bestätigen, dann ergänzen] */}
      <ol className={s.steps}>
        {c.steps.map((st, i) => (
          <li key={st.title}>
            <span className={s.stepNo} aria-hidden="true">
              {i + 1}
            </span>
            <h3>{st.title}</h3>
            <p>{st.text}</p>
          </li>
        ))}
      </ol>
      <div className={s.stepCtas}>
        <CtaDemo position="start_steps" />
        <CtaSignup position="start_steps" />
      </div>
    </section>
  );
}

function Resources({ c }: { c: HomeCopy["resources"] }) {
  return (
    <section className={`tks-wrap ${s.block}`} aria-labelledby="home-resources">
      <div className={s.dHead}>
        <h2 id="home-resources" className="tks-h-section">
          {c.title}
        </h2>
        <LocaleLink href="/rechner" className="tks-link-arrow">
          {c.more} <Arrow />
        </LocaleLink>
      </div>
      <ul className={s.resGrid}>
        {c.items.map((r) => (
          <li key={r.href}>
            <LocaleLink href={r.href} className={s.resCard}>
              <span className={s.eyebrow}>{r.kicker}</span>
              <b>{r.title}</b>
              <span>{r.text}</span>
              <span className={s.resGo}>
                <Arrow />
              </span>
            </LocaleLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function HomePage({ locale }: { locale: Locale }) {
  const c = HOME[locale];
  const faq = homeFaq(locale);
  return (
    <div className={s.home} data-flush-end>
      <HomeHero c={c.hero} />

      <section className={`tks-wrap ${s.pillars}`} aria-labelledby="home-pillars">
        <h2 id="home-pillars" className="tks-sr-only">
          {c.pillars.title}
        </h2>
        <PillarTabs
          copy={c.pillars}
          map={<GermanyMap color="#fff" opacity={0.92} label={c.pillars.items[0].mapLabel} />}
        />
      </section>

      <Why c={c.why} />
      <Dashboard c={c.dashboard} />
      <Share c={c.share} />
      <Hosted c={c.hosted} />
      <Proofs c={c.proofs} />
      <Testimonials c={c.testimonials} />
      <Start c={c.start} />

      <section className={s.faqSec} aria-labelledby="home-faq">
        <div className={s.faqIn}>
          <h2 id="home-faq" className="tks-h-section">
            {c.faq.title}
          </h2>
          <Faq items={faq} />
        </div>
      </section>

      <Resources c={c.resources} />

      <section className={`tks-wrap ${s.block}`} aria-labelledby="home-closing">
        <div className={s.rCard}>
          <h2 id="home-closing" className="tks-h-section">
            {c.closing.title}
          </h2>
          <p>{c.closing.text}</p>
          <div className={s.rBtns}>
            <CtaDemo position="closing" variant="white" />
            <CtaSignup position="closing" variant="glass" />
          </div>
        </div>
      </section>
    </div>
  );
}
