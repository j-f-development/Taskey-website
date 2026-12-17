import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { FaqJsonLd } from "@/components/StructuredData";
import { CtaDemo, CtaSignup } from "@/components/site/Cta";
import Faq from "@/components/site/Faq";
import { PRICING, fill } from "@/components/site/i18n/pricing";
import CompareTable from "@/components/site/pricing/CompareTable";
import PlanFinder from "@/components/site/pricing/PlanFinder";
import PricingPlans from "@/components/site/pricing/PricingPlans";
import {
  ANNUAL_SAVING_PCT,
  CURRENCY,
  PLANS,
  PRICE_VALID_UNTIL,
  TRIAL_DAYS,
  schemaPrice,
} from "@/components/site/pricing/plans";
import s from "@/components/site/pricing/pricing.module.css";
import { buildMetadata, canonical, pickLocale, type Locale, type PageCopy } from "@/lib/i18n-metadata";

const COPY: PageCopy = {
  de: {
    title: "Preise Gebäudereinigungssoftware | Ab 79,35€/Monat | Taskey",
    description:
      "Transparente Preise für Reinigungssoftware: Beginner ab 79,35€, Pro ab 174,97€, Business ab 286,35€/Monat. Unbegrenzte Mitarbeiter. Jahresvertrag oder monatlich kündbar.",
  },
  en: {
    title: "Cleaning software pricing | From €79.35/month | Taskey",
    description:
      "Transparent pricing for cleaning software: Beginner from €79.35, Pro from €174.97, Business from €286.35/month. Unlimited employees. Annual contract or monthly rolling.",
  },
  fr: {
    title: "Tarifs logiciel de nettoyage | À partir de 79,35 €/mois | Taskey",
    description:
      "Tarifs transparents pour logiciel de nettoyage : Beginner dès 79,35 €, Pro dès 174,97 €, Business dès 286,35 €/mois. Employés illimités. Contrat annuel ou résiliation mensuelle.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    copyByLocale: COPY,
    locale: pickLocale(locale),
    path: "/pricing",
  });
}

const SITE = "https://www.taskeyapp.com";
const LANG: Record<Locale, string> = { de: "de-DE", en: "en-US", fr: "fr-FR" };

/** Product/Offer-Schema je Tarif, beide Preise (Jahresabo und monatlich kündbar) aus plans.ts. */
function productSchema(loc: Locale) {
  const c = PRICING[loc].schema;
  const url = canonical("/pricing", loc);
  return PLANS.map((p) => {
    const offer = (price: number, name: string, id: string) => ({
      "@type": "Offer",
      "@id": `${SITE}/pricing#${p.id}-${id}`,
      name,
      url,
      price: schemaPrice(price),
      priceCurrency: CURRENCY,
      availability: "https://schema.org/InStock",
      priceValidUntil: PRICE_VALID_UNTIL,
      seller: { "@id": `${SITE}#organization` },
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: schemaPrice(price),
        priceCurrency: CURRENCY,
        valueAddedTaxIncluded: false,
        unitText: "MONTH",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
      },
    });
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      "@id": `${SITE}/pricing#${p.id}`,
      name: `Taskey ${p.name}`,
      description: c.descriptions[p.id],
      inLanguage: LANG[loc],
      brand: { "@type": "Brand", name: "Taskey" },
      category: c.category,
      offers: [offer(p.annual, c.annual, "annual"), offer(p.monthly, c.monthly, "monthly")],
    };
  });
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const loc = pickLocale((await params).locale);
  const c = PRICING[loc];
  const v = { trial: TRIAL_DAYS, pct: ANNUAL_SAVING_PCT };
  const faq = c.faq.map((f) => ({ q: fill(f.q, v), a: fill(f.a, v) }));

  return (
    <>
      <BreadcrumbSchema
        crumbs={[
          { name: loc === "fr" ? "Accueil" : "Home", url: canonical("/", loc) },
          { name: c.crumb, url: canonical("/pricing", loc) },
        ]}
      />
      {productSchema(loc).map((p) => (
        <script key={p["@id"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(p) }} />
      ))}
      <FaqJsonLd items={faq} id="ld-pricing-faq" speakable={false} />

      <div className={s.page} data-flush-end>
        <section className={s.plans} aria-labelledby="pricing-title">
          <div className={s.pin}>
            <header className={s.ph}>
              <h1 id="pricing-title" className="tks-balance">
                {c.hero.title}
              </h1>
              <p>{c.hero.text}</p>
            </header>
            <PricingPlans />
          </div>
        </section>

        <section className={s.pin} aria-labelledby="in-every-title">
          <div className={s.every}>
            <h2 id="in-every-title" className={s.wTitle}>
              {c.inEvery.title}
            </h2>
            <ul>
              {c.inEvery.items.map((it) => (
                <li key={it.title}>
                  <b>{it.title}</b>
                  <span>{it.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="vergleich" className={`${s.pin} ${s.compare}`} aria-labelledby="compare-title">
          <div className={s.compareHead}>
            <span className={s.pill}>{c.compare.eyebrow}</span>
            <h2 id="compare-title" className="tks-h-section">
              {c.compare.title}
            </h2>
            <p>{c.compare.text}</p>
          </div>
          <div className={s.wcardTable}>
            <CompareTable c={c.compare} />
          </div>
          <PlanFinder />
        </section>

        <section className={`${s.pin} ${s.pfaq}`} aria-labelledby="pricing-faq-title">
          <h2 id="pricing-faq-title" className="tks-h-section">
            {c.faqTitle}
          </h2>
          <div className={s.pfaqList}>
            <Faq items={faq} />
          </div>
        </section>

        <section className={s.pin} aria-labelledby="pricing-closing-title">
          <div className={s.pcta}>
            <h2 id="pricing-closing-title" className="tks-h-section tks-balance">
              {c.closing.title}
            </h2>
            <p>{fill(c.closing.text, v)}</p>
            <div className={s.pctaBtns}>
              <CtaDemo position="closing" variant="white" />
              <CtaSignup position="closing" variant="glass" />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
