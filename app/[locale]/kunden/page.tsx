import type { Metadata } from "next";
import Link from "next/link";
import {
  buildMetadata,
  pickLocale,
  type PageCopy,
  type Locale,
} from "@/lib/i18n-metadata";
import { BreadcrumbJsonLd } from "@/components/StructuredData";
import { cases } from "@/lib/seo/cases";
import { isIndexableCase } from "@/lib/seo/helpers";
import { lhref, absoluteUrl } from "@/lib/seo/href";
import { CtaDemo, CtaSignup } from "@/components/site/Cta";
import SkyHero from "@/components/site/SkyHero";
import s from "@/components/site/kunden/kunden.module.css";

const path = "/kunden";

const COPY: PageCopy = {
  de: {
    title: "Kunden von Taskey · Referenzen aus Reinigung und FM | Taskey",
    description:
      "Reinigungs- und Facility-Management-Betriebe, die mit Taskey arbeiten. Kunden-Stories mit Ausgangslage, Umsetzung und Ergebnis. Wir veröffentlichen nur mit ausdrücklicher Freigabe.",
  },
  en: {
    title: "Taskey customers · references from cleaning and FM | Taskey",
    description:
      "Cleaning and facility management operators working with Taskey. Customer stories with situation, execution and outcome. Published only with written consent.",
  },
  fr: {
    title: "Clients Taskey · références nettoyage et FM | Taskey",
    description:
      "Prestataires nettoyage et FM qui travaillent avec Taskey. Récits client avec contexte, mise en œuvre et résultat. Publication uniquement avec accord écrit.",
  },
};

const COPY_PAGE: Record<Locale, { eyebrow: string; h1: string; lead: string; emptyH2: string; emptyBody: string; }> = {
  de: {
    eyebrow: "Kunden",
    h1: "Die Betriebe, die mit Taskey arbeiten",
    lead:
      "Wir veröffentlichen Referenzen erst, wenn der Kunde schriftlich zustimmt und die Zahlen belegbar sind. Aus diesem Grund wächst dieser Bereich nur mit echten Freigaben.",
    emptyH2: "Freigegebene Kunden-Stories folgen hier",
    emptyBody:
      "Sie sind ein Taskey-Kunde und möchten Ihre Erfahrungen teilen? Melden Sie sich, wir bauen die Story gemeinsam auf. Zahlen bleiben belegbar, Zitate freigegeben.",
  },
  en: {
    eyebrow: "Customers",
    h1: "The operators working with Taskey",
    lead:
      "We publish references only when the customer signs off in writing and the numbers can be documented. This section grows only with real approvals.",
    emptyH2: "Approved customer stories will appear here",
    emptyBody:
      "Are you a Taskey customer and open to share your experience? Reach out. We build the story together. Numbers stay documented, quotes stay approved.",
  },
  fr: {
    eyebrow: "Clients",
    h1: "Les prestataires qui travaillent avec Taskey",
    lead:
      "Nous ne publions les références qu'avec accord écrit du client et chiffres documentables. Cette section ne grandit qu'avec des validations réelles.",
    emptyH2: "Les récits client validés apparaîtront ici",
    emptyBody:
      "Vous êtes client Taskey et prêt à partager votre expérience ? Contactez-nous. Nous construisons le récit ensemble. Les chiffres restent documentés, les citations restent validées.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ copyByLocale: COPY, locale: pickLocale(locale), path });
}

export default async function KundenIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = pickLocale(rawLocale);
  const c = COPY_PAGE[locale];
  const visible = cases.filter((x) => isIndexableCase(x.indexable));

  const crumbs = [
    { name: "Home", url: absoluteUrl(locale, "/") },
    { name: c.eyebrow, url: absoluteUrl(locale, path) },
  ];

  const more = { de: "Zur Story", en: "Read the story", fr: "Lire le récit" }[locale];
  const contact = { de: "Kontakt aufnehmen", en: "Contact us", fr: "Nous contacter" }[locale];

  return (
    <div className={s.page} data-flush-end>
      <BreadcrumbJsonLd id="ld-breadcrumb-kunden-index" crumbs={crumbs} />

      <SkyHero eyebrow={c.eyebrow} title={c.h1} text={c.lead} titleId="kunden-hero">
        <CtaDemo position="hero" variant="white" />
        <CtaSignup position="hero" variant="glass" />
      </SkyHero>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="kunden-list">
        {visible.length === 0 ? (
          <div className={s.empty}>
            <h2 id="kunden-list">{c.emptyH2}</h2>
            <p>{c.emptyBody}</p>
            <Link href={lhref(locale, "/support")} className="tks-link-arrow">
              {contact} <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : (
          <>
            <h2 id="kunden-list" className="tks-sr-only">
              {c.eyebrow}
            </h2>
            <ul className={s.cards}>
              {visible.map((cs) => {
                const cp = cs.copy[locale];
                return (
                  <li key={cs.slug}>
                    <Link href={lhref(locale, `${path}/${cs.slug}`)}>
                      <span className={s.kind}>{cs.clientIndustry}</span>
                      <h3>{cp.h1}</h3>
                      <p>{cp.lead}</p>
                      <span className="tks-link-arrow">
                        {more} <span aria-hidden="true">→</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}
