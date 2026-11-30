import Image from "next/image";
import LocaleLink from "@/components/LocaleLink";
import { CtaDemo, CtaSignup } from "@/components/site/Cta";
import Faq from "@/components/site/Faq";
import { FEATURES_PAGE } from "@/components/site/i18n/features";
import { PRICING } from "@/components/site/i18n/pricing";
import type { Locale } from "@/lib/i18n-metadata";
import { LazyFloorPlan } from "@/components/site/home/LazyDemos";
import s from "./FeaturesPage.module.css";

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

function Shot({ src, alt, note, priority }: { src: string; alt: string; note: string; priority?: boolean }) {
  return (
    <figure className={s.shot}>
      <div className={s.shotBar} aria-hidden="true">
        <i />
        <i />
        <i />
        <span>dashboard.taskeyapp.com</span>
      </div>
      <div className={s.shotImg}>
        <Image src={src} alt={alt} fill sizes="(max-width: 1023px) 92vw, 640px" priority={priority} />
      </div>
      <figcaption className="tks-sr-only">{note}</figcaption>
    </figure>
  );
}

/** Seite /features (Relaunch 2026): Problem, Lösung, echter Screenshot, Link je Funktion. */
export default function FeaturesPage({ locale }: { locale: Locale }) {
  const c = FEATURES_PAGE[locale];
  const every = PRICING[locale].inEvery;

  return (
    <div className={s.page} data-flush-end>
      <section className={`tks-wrap ${s.hero}`} aria-labelledby="features-title">
        <div className={s.heroText}>
          <span className={s.eyebrow}>{c.hero.eyebrow}</span>
          <h1 id="features-title" className="tks-balance">
            {c.hero.title}
          </h1>
          <p>{c.hero.text}</p>
          <div className={s.btns}>
            <CtaDemo position="hero" />
            <CtaSignup position="hero" />
          </div>
        </div>
        <Shot src="/screenshots/web/mitarbeitende.webp" alt={c.hero.shotAlt} note={c.screenshotNote} priority />
      </section>

      <nav className={`tks-wrap ${s.jump}`} aria-label={c.jump}>
        <span>{c.jump}</span>
        <ul>
          {c.main.map((m) => (
            <li key={m.id}>
              <a href={`#${m.id}`}>{m.eyebrow}</a>
            </li>
          ))}
        </ul>
      </nav>

      {c.main.map((m, i) => (
        <section key={m.id} id={m.id} className={`tks-wrap ${s.feature} ${i % 2 ? s.flip : ""}`} aria-labelledby={`${m.id}-title`}>
          <div className={s.fText}>
            <span className={s.eyebrow}>{m.eyebrow}</span>
            <h2 id={`${m.id}-title`} className="tks-h-section tks-balance">
              {m.title}
            </h2>
            <div className={s.problem}>
              <span>{c.problemLabel}</span>
              <p>{m.problem}</p>
            </div>
            <span className={s.solLabel}>{c.solutionLabel}</span>
            <ul className={s.checks}>
              {m.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <LocaleLink href={m.link.href} className="tks-link-arrow">
              {m.link.label} <Arrow />
            </LocaleLink>
          </div>
          {m.img ? (
            <Shot src={m.img} alt={m.alt} note={c.screenshotNote} />
          ) : (
            <div className={s.planWrap}>
              <LazyFloorPlan />
            </div>
          )}
        </section>
      ))}

      <section className={`tks-wrap ${s.block}`} aria-labelledby="features-more">
        <h2 id="features-more" className="tks-h-section">
          {c.more.title}
        </h2>
        <ul className={s.grid}>
          {c.more.items.map((it) => (
            <li key={it.title}>
              <b>{it.title}</b>
              <span>{it.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="features-apps">
        <div className={s.apps}>
          <div>
            <h2 id="features-apps" className="tks-h-section tks-balance">
              {c.apps.title}
            </h2>
            <p>{c.apps.text}</p>
          </div>
          <Shot src="/screenshots/web/abwesenheiten.webp" alt={c.apps.shotAlt} note={c.screenshotNote} />
        </div>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="features-soon">
        <div className={s.soon}>
          <h2 id="features-soon" className="tks-h-section">
            {c.soon.title}
          </h2>
          <p className={s.soonText}>{c.soon.text}</p>
          <ul>
            {c.soon.items.map((it) => (
              <li key={it.title}>
                <span className={s.badge}>{c.soon.badge}</span>
                <b>{it.title}</b>
                <span>{it.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="features-every">
        <div className={s.every}>
          <div className={s.everyHead}>
            <h2 id="features-every" className="tks-h-section">
              {every.title}
            </h2>
            <LocaleLink href="/pricing" className="tks-link-arrow">
              {c.pricingLink} <Arrow />
            </LocaleLink>
          </div>
          <ul>
            {every.items.map((it) => (
              <li key={it.title}>
                <b>{it.title}</b>
                <span>{it.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`tks-wrap ${s.block} ${s.faq}`} aria-labelledby="features-faq">
        <h2 id="features-faq" className="tks-h-section">
          {c.faqTitle}
        </h2>
        <div className={s.faqList}>
          <Faq items={c.faq} />
        </div>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="features-closing">
        <div className={s.closing}>
          <h2 id="features-closing" className="tks-h-section tks-balance">
            {c.closing.title}
          </h2>
          <p>{c.closing.text}</p>
          <div className={s.btnsCenter}>
            <CtaDemo position="closing" variant="white" />
            <CtaSignup position="closing" variant="glass" />
          </div>
        </div>
      </section>
    </div>
  );
}
