import type { Metadata } from "next";
import LocaleLink from "@/components/LocaleLink";
import { BreadcrumbJsonLd, FaqJsonLd, HowToJsonLd } from "@/components/StructuredData";
import { CtaDemo, CtaSignup } from "@/components/site/Cta";
import Faq from "@/components/site/Faq";
import SkyHero from "@/components/site/SkyHero";
import { START } from "@/components/site/i18n/start";
import { fill } from "@/components/site/i18n/pricing";
import { FROM_PRICE, TRIAL_DAYS, formatEuro } from "@/components/site/pricing/plans";
import s from "@/components/site/start/start.module.css";
import { buildMetadata, canonical, pickLocale, type Locale, type PageCopy } from "@/lib/i18n-metadata";

const path = "/kostenlos-starten";

/* „kostenloser Account“ und „Keine Kreditkarte“ entfernt: Es gibt eine Testphase von 14 Tagen. */
const COPY: PageCopy = {
  de: {
    title: "Gebäudereinigungs-Software 14 Tage kostenlos testen | Taskey",
    description:
      "Taskey 14 Tage kostenlos testen: NFC-Zeiterfassung, Einsatzplanung, Nachweise, Angebote und Rechnungen. Im Browser und in der App, Server in Deutschland.",
  },
  en: {
    title: "Try cleaning operations software free for 14 days | Taskey",
    description:
      "Try Taskey free for 14 days: NFC time tracking, scheduling, proof of service, quotes and invoices. In the browser and in the app, servers in Germany.",
  },
  fr: {
    title: "Logiciel de propreté : 14 jours d’essai gratuit | Taskey",
    description:
      "Essayez Taskey gratuitement pendant 14 jours : pointage NFC, planning, preuves, devis et factures. Dans le navigateur et dans l’app, serveurs en Allemagne.",
  },
};

const LANG: Record<Locale, string> = { de: "de-DE", en: "en-US", fr: "fr-FR" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ copyByLocale: COPY, locale: pickLocale(locale), path });
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

export default async function KostenlosStartenPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = pickLocale((await params).locale);
  const c = START[locale];
  const vars = { days: String(TRIAL_DAYS), price: formatEuro(FROM_PRICE, locale) };
  const t = (text: string) => fill(text, vars);
  const url = canonical(path, locale);
  const faq = c.faq.items.map((f) => ({ q: t(f.q), a: t(f.a) }));

  return (
    <div className={s.page} data-flush-end>
      <BreadcrumbJsonLd
        id="ld-crumbs-kostenlos"
        crumbs={[
          { name: "Taskey", url: canonical("/", locale) },
          { name: c.crumb, url },
        ]}
      />
      <FaqJsonLd items={faq} id="ld-faq-kostenlos" />
      <HowToJsonLd
        name={c.steps.title}
        description={c.hero.text}
        steps={c.steps.items.map((st) => ({ title: st.title, body: st.text }))}
        inLanguage={LANG[locale]}
        url={url}
        id="ld-howto-kostenlos"
      />

      <SkyHero eyebrow={t(c.hero.eyebrow)} title={c.hero.title} text={c.hero.text} titleId="start-hero">
        <CtaSignup position="hero" variant="white" />
        <CtaDemo position="hero" variant="glass" />
      </SkyHero>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="start-steps">
        <h2 id="start-steps" className="tks-h-section">
          {c.steps.title}
        </h2>
        <ol className={s.steps}>
          {c.steps.items.map((st, i) => (
            <li key={st.title}>
              <span className={s.stepNo} aria-hidden="true">
                {i + 1}
              </span>
              <h3>{st.title}</h3>
              <p>{st.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="start-value">
        <h2 id="start-value" className="tks-h-section">
          {c.value.title}
        </h2>
        <ul className={s.value}>
          {c.value.items.map((v) => (
            <li key={v.title}>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
              <LocaleLink href={v.href} className="tks-link-arrow">
                {c.value.more} <Arrow />
              </LocaleLink>
            </li>
          ))}
        </ul>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="start-price">
        <div className={s.price}>
          <div>
            <h2 id="start-price">{t(c.price.title)}</h2>
            <p>{t(c.price.text)}</p>
          </div>
          <LocaleLink href="/pricing" className="tks-btn tks-btn--secondary">
            {c.price.link}
          </LocaleLink>
        </div>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="start-faq">
        <h2 id="start-faq" className="tks-h-section">
          {c.faq.title}
        </h2>
        <div className={s.faq}>
          <Faq items={faq} />
        </div>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="start-closing">
        <div className={s.closing}>
          <h2 id="start-closing" className="tks-h-section tks-balance">
            {c.closing.title}
          </h2>
          <p>{t(c.closing.text)}</p>
          <div className={s.btns}>
            <CtaSignup position="closing" variant="white" />
            <CtaDemo position="closing" variant="glass" />
          </div>
        </div>
      </section>
    </div>
  );
}
