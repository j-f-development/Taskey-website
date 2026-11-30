import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/StructuredData";
import { CtaSignup } from "@/components/site/Cta";
import ErstgespraechForm from "@/components/site/erstgespraech/ErstgespraechForm";
import s from "@/components/site/erstgespraech/erstgespraech.module.css";
import { ERSTGESPRAECH } from "@/components/site/i18n/erstgespraech";
import { CONTACT } from "@/lib/contact";
import { buildMetadata, canonical, pickLocale, type Locale, type PageCopy } from "@/lib/i18n-metadata";

const path = "/erstgespraech";

/* Dauer („30 Min“) aus Titel und Beschreibung entfernt, da noch nicht bestätigt. */
const COPY: PageCopy = {
  de: {
    title: "Erstgespräch Taskey · Beratung und Live-Demo buchen",
    description:
      "Erstgespräch buchen: Wir beraten Ihren Reinigungsbetrieb und zeigen Ihnen Taskey live. NFC-Zeiterfassung, Einsatzplanung, Nachweise, Rechnungen und DATEV-Export.",
  },
  en: {
    title: "Taskey intro call · Book advice and a live demo",
    description:
      "Book an intro call: we advise your cleaning business and show you Taskey live. NFC time tracking, scheduling, proof of service, invoicing and DATEV export.",
  },
  fr: {
    title: "Premier échange Taskey · Conseil et démo en direct",
    description:
      "Réservez un premier échange : nous conseillons votre entreprise de propreté et vous montrons Taskey en direct. Pointage NFC, planning, preuves, factures et export DATEV.",
  },
};

const LANG: Record<Locale, string> = { de: "de-DE", en: "en-US", fr: "fr-FR" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ copyByLocale: COPY, locale: pickLocale(locale), path });
}

function Icon({ d }: { d: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default async function ErstgespraechPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = pickLocale((await params).locale);
  const c = ERSTGESPRAECH[locale];
  const url = canonical(path, locale);

  return (
    <>
      <BreadcrumbJsonLd
        id="ld-crumbs-erstgespraech"
        crumbs={[
          { name: "Taskey", url: canonical("/", locale) },
          { name: c.crumb, url },
        ]}
      />
      <script
        type="application/ld+json"
        id="ld-page-erstgespraech"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: COPY[locale].title,
            description: COPY[locale].description,
            inLanguage: LANG[locale],
            url,
            isPartOf: { "@id": "https://www.taskeyapp.com#website" },
            about: { "@id": "https://www.taskeyapp.com#software" },
            publisher: { "@id": "https://www.taskeyapp.com#organization" },
          }),
        }}
      />

      <div className={s.page} data-flush-end>
        <section className={s.hero} aria-labelledby="eg-title">
          <div className={s.heroCard}>
            <div className={s.heroText}>
              <p className={s.eyebrow}>{c.hero.eyebrow}</p>
              <h1 id="eg-title" className="tks-balance">
                {c.hero.title}
              </h1>
              <p className={s.lead}>{c.hero.text}</p>
              <ul className={s.points}>
                {c.hero.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className={s.formCard}>
              <ErstgespraechForm />
            </div>
          </div>
        </section>

        <section className={`tks-wrap ${s.block}`} aria-labelledby="eg-alt">
          <h2 id="eg-alt" className={s.altTitle}>
            {c.alt.title}
          </h2>
          <ul className={s.alt}>
            <li>
              <a href={CONTACT.calendlyUrl} target="_blank" rel="noopener noreferrer" data-track-position="erstgespraech_alt">
                <Icon d="M8 3v3M16 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
                <span>
                  <b>{c.alt.calendar}</b>
                  <small>{c.alt.calendarText}</small>
                </span>
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT.phoneTel}`} data-track-position="erstgespraech_alt">
                <Icon d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
                <span>
                  <b>{c.alt.phone}</b>
                  <small>{CONTACT.phoneDisplay}</small>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} data-track-position="erstgespraech_alt">
                <Icon d="M4 6h16v12H4zM4 7l8 6 8-6" />
                <span>
                  <b>{c.alt.email}</b>
                  <small>{CONTACT.email}</small>
                </span>
              </a>
            </li>
          </ul>
        </section>

        <section className={`tks-wrap ${s.block}`} aria-labelledby="eg-steps">
          <h2 id="eg-steps" className="tks-h-section">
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

        <section className={`tks-wrap ${s.block}`} aria-labelledby="eg-trial">
          <div className={s.trial}>
            <div>
              <h2 id="eg-trial">{c.trial.title}</h2>
              <p>{c.trial.text}</p>
            </div>
            <CtaSignup position="erstgespraech_trial" />
          </div>
        </section>
      </div>
    </>
  );
}
