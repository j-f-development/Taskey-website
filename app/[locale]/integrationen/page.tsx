import type { Metadata } from "next";
import {
  buildMetadata,
  pickLocale,
  type Locale,
  type PageCopy,
} from "@/lib/i18n-metadata";
import LandingSchema from "@/components/landing/LandingSchema";
import {
  breadcrumbSchema,
  organizationSchema,
  webPageSchema,
} from "@/lib/landing/schema";
import { CONTACT } from "@/lib/contact";
import SkyHero from "@/components/site/SkyHero";
import { CtaDemo, CtaSignup } from "@/components/site/Cta";
import PageClosing from "@/components/site/PageClosing";
import Pill, { DEMO_PATH } from "@/components/site/Pill";
import Dotted from "@/components/site/Dotted";
import IntegrationRegister from "@/components/site/integrationen/IntegrationRegister";
import SolutionCards from "@/components/site/integrationen/SolutionCards";
import s from "@/components/site/integrationen/integrationen.module.css";

const PATH = "/integrationen";

const COPY: PageCopy = {
  de: {
    title: "Integrationen | Taskey",
    description:
      "Anbindungen an ERP, HR, Payroll, Identity und BI. Statusübersicht, führende Systeme und Datenrichtungen aller aktuellen Taskey-Integrationen.",
    ogTitle: "Integrationen | Taskey",
    ogDescription: "Anbindungen an bestehende Enterprise-Systeme, mit klarem Statusausweis.",
    twitterTitle: "Taskey Integrationen",
    twitterDescription: "Klarer Status je System, kein Wunschdenken.",
  },
  en: {
    title: "Integrations | Taskey",
    description:
      "Connections to ERP, HR, payroll, identity and BI systems. Status, master system and data direction for every current Taskey integration.",
    ogTitle: "Integrations | Taskey",
    ogDescription: "Connections into existing enterprise systems.",
    twitterTitle: "Taskey integrations",
    twitterDescription: "Clear status per system.",
  },
  fr: {
    title: "Intégrations | Taskey",
    description:
      "Connexions à l'ERP, RH, paie, identité et BI. Statut clair par système.",
    ogTitle: "Intégrations | Taskey",
    ogDescription: "Connexions dans les systèmes existants.",
    twitterTitle: "Intégrations Taskey",
    twitterDescription: "Statut clair par système.",
  },
};

const HERO: Record<Locale, { eyebrow: string; title: string; text: string }> = {
  de: {
    eyebrow: "Integrationen",
    title: "Taskey in Ihrer Systemlandschaft.",
    text: "Klarer Statusausweis je System, keine impliziten Versprechen. Native, API, Export oder auf der Roadmap.",
  },
  en: {
    eyebrow: "Integrations",
    title: "Taskey in your system landscape.",
    text: "A clear status for every system, no implied promises. Native, API, export or on the roadmap.",
  },
  fr: {
    eyebrow: "Intégrations",
    title: "Taskey dans votre environnement.",
    text: "Un statut clair pour chaque système, sans promesses implicites. Natif, API, export ou sur la feuille de route.",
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
    path: PATH,
    type: "website",
  });
}

export default async function IntegrationenIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = pickLocale(locale) as Locale;
  const canonicalUrl = `https://www.taskeyapp.com${lang === "de" ? "" : `/${lang}`}${PATH}`;

  return (
    <div className={`tks ${s.root}`}>
      <LandingSchema
        blocks={[
          organizationSchema(),
          webPageSchema({
            name: COPY[lang].title,
            description: COPY[lang].description,
            path: PATH,
            locale: lang,
          }),
          breadcrumbSchema([
            { name: "Taskey", url: "https://www.taskeyapp.com" },
            { name: "Integrationen", url: canonicalUrl },
          ]),
        ]}
      />

      <SkyHero
        eyebrow={HERO[lang].eyebrow}
        title={HERO[lang].title}
        titleId="integrationen-hero"
        text={HERO[lang].text}
      >
        <CtaDemo position="hero" variant="white" />
        <CtaSignup position="hero" variant="glass" />
      </SkyHero>

      <div className="tks-page">
        <section className="tks-section" aria-labelledby="integrationen-register">
          <div className="tks-section-head">
            <h2 id="integrationen-register" className="tks-display tks-h2">
              <Dotted>Aktuelle Integrationen und ihr Stand</Dotted>
            </h2>
            <p className="tks-lede" style={{ maxWidth: 620 }}>
              Jede Zeile liest aus einem zentralen Register. Widersprüchliche Aussagen entstehen so an keiner Stelle.
            </p>
          </div>
          <IntegrationRegister />
        </section>
      </div>

      <div className="tks-page">
        <section className="tks-section" aria-labelledby="integrationen-loesungen">
          <div className="tks-section-head">
            <h2 id="integrationen-loesungen" className="tks-display tks-h2">
              <Dotted>Lösungen rund um Integrationen</Dotted>
            </h2>
          </div>
          <SolutionCards />
        </section>
      </div>

      <PageClosing
        title="Integrationen konkret besprechen."
        text="Für ein präzises Gespräch reichen Zielsystem, Datenrichtung und Freigabeanforderung."
      >
        <Pill href={DEMO_PATH} variant="white">
          Beratung anfragen
        </Pill>
        <Pill href={`mailto:${CONTACT.email}`} variant="primary">
          {CONTACT.email}
        </Pill>
      </PageClosing>
    </div>
  );
}
