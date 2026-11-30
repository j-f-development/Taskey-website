import type { Metadata } from "next";
import LocaleLink from "@/components/LocaleLink";
import LandingSchema from "@/components/landing/LandingSchema";
import { CtaDemo, CtaSignup } from "@/components/site/Cta";
import SkyHero from "@/components/site/SkyHero";
import s from "@/components/site/integrationen/integrationen2026.module.css";
import { buildMetadata, pickLocale, type Locale, type PageCopy } from "@/lib/i18n-metadata";
import { breadcrumbSchema, organizationSchema, webPageSchema } from "@/lib/landing/schema";

const PATH = "/integrationen";

/*
 * Beschreibungen angepasst: Die frühere Aussage „ERP, HR, Payroll, Identity und BI“
 * ist nicht bestätigt (siehe lib/landing/integrationStatus.ts, verified: false).
 */
const COPY: PageCopy = {
  de: {
    title: "Integrationen | Taskey",
    description:
      "Taskey exportiert an DATEV und LexOffice und erfasst Zeiten per NFC-Tag im Objekt. Welche Anbindungen eingebaut sind und was als Nächstes kommt.",
    ogTitle: "Integrationen | Taskey",
    ogDescription: "DATEV- und LexOffice-Export, NFC-Zeiterfassung im Objekt.",
    twitterTitle: "Taskey Integrationen",
    twitterDescription: "DATEV- und LexOffice-Export, NFC-Zeiterfassung im Objekt.",
  },
  en: {
    title: "Integrations | Taskey",
    description:
      "Taskey exports to DATEV and LexOffice and records time with NFC tags on site. Which integrations are built in and what comes next.",
    ogTitle: "Integrations | Taskey",
    ogDescription: "DATEV and LexOffice export, NFC time tracking on site.",
    twitterTitle: "Taskey integrations",
    twitterDescription: "DATEV and LexOffice export, NFC time tracking on site.",
  },
  fr: {
    title: "Intégrations | Taskey",
    description:
      "Taskey exporte vers DATEV et LexOffice et enregistre le temps par tags NFC sur site. Les intégrations disponibles et les prochaines.",
    ogTitle: "Intégrations | Taskey",
    ogDescription: "Export DATEV et LexOffice, pointage NFC sur site.",
    twitterTitle: "Intégrations Taskey",
    twitterDescription: "Export DATEV et LexOffice, pointage NFC sur site.",
  },
};

type Card = { name: string; kind: string; text: string; href?: string; more?: string; plan?: string };

const BODY: Record<
  Locale,
  {
    crumb: string;
    hero: { eyebrow: string; title: string; text: string };
    builtIn: { title: string; text: string; cards: Card[] };
    soon: { title: string; badge: string; items: { name: string; text: string }[] };
    ask: { title: string; text: string };
  }
> = {
  de: {
    crumb: "Integrationen",
    hero: {
      eyebrow: "Integrationen",
      title: "Taskey in Ihrer Systemlandschaft.",
      text: "Zeiten, Belege und Zahlen laufen ohne Abtippen weiter, bis zu Ihrem Steuerberater. Hier sehen Sie, was eingebaut ist.",
    },
    builtIn: {
      title: "Eingebaut",
      text: "Diese Anbindungen nutzen Sie direkt in Taskey.",
      cards: [
        {
          name: "DATEV",
          kind: "Export",
          text: "Rechnungen, Belege und Zahlen gehen sauber an Ihre Buchhaltung und Ihren Steuerberater.",
          href: "/integrationen/datev",
          more: "Mehr zur DATEV-Anbindung",
          plan: "Im Tarif Business enthalten",
        },
        {
          name: "LexOffice",
          kind: "Export",
          text: "Übergabe Ihrer Rechnungen und Zahlen an LexOffice, ohne doppelte Pflege.",
        },
        {
          name: "NFC-Tags",
          kind: "Zeiterfassung",
          text: "Fälschungssichere Tags im Objekt. Ihr Team stempelt mit dem Smartphone ein und aus.",
          href: "/features#zeiterfassung",
          more: "Mehr zur Zeiterfassung",
        },
        {
          name: "E-Rechnung",
          kind: "Format",
          text: "Rechnungen als XRechnung und ZUGFeRD, GoBD-konform archiviert.",
          href: "/features#finanzen",
          more: "Mehr zu den Finanzen",
        },
      ],
    },
    soon: {
      title: "Kommt bald",
      badge: "Kommt bald",
      items: [{ name: "Lohnabrechnung über Partner", text: "Optional zubuchbar ab Pro, gegen Aufpreis. Nicht im Grundpreis enthalten." }],
    },
    ask: {
      title: "Ihr System ist nicht dabei?",
      text: "Sprechen Sie uns an. Im Erstgespräch klären wir, wie Taskey in Ihre Abläufe passt.",
    },
  },
  en: {
    crumb: "Integrations",
    hero: {
      eyebrow: "Integrations",
      title: "Taskey in your system landscape.",
      text: "Hours, receipts and figures flow on without retyping, all the way to your tax adviser. Here is what is built in.",
    },
    builtIn: {
      title: "Built in",
      text: "You use these integrations directly in Taskey.",
      cards: [
        {
          name: "DATEV",
          kind: "Export",
          text: "Invoices, receipts and figures go cleanly to your bookkeeping and your tax adviser.",
          href: "/integrationen/datev",
          more: "More on the DATEV integration",
          plan: "Included in the Business plan",
        },
        { name: "LexOffice", kind: "Export", text: "Hand over your invoices and figures to LexOffice without maintaining them twice." },
        {
          name: "NFC tags",
          kind: "Time tracking",
          text: "Tamper-proof tags on site. Your team clocks in and out with a smartphone.",
          href: "/features#zeiterfassung",
          more: "More on time tracking",
        },
        {
          name: "E-invoicing",
          kind: "Format",
          text: "Invoices as XRechnung and ZUGFeRD, archived in line with GoBD.",
          href: "/features#finanzen",
          more: "More on finance",
        },
      ],
    },
    soon: {
      title: "Coming soon",
      badge: "Coming soon",
      items: [{ name: "Payroll via partner", text: "Optional add-on from Pro, at extra cost. Not included in the base price." }],
    },
    ask: {
      title: "Your system isn’t listed?",
      text: "Get in touch. In an intro call we work out how Taskey fits your processes.",
    },
  },
  fr: {
    crumb: "Intégrations",
    hero: {
      eyebrow: "Intégrations",
      title: "Taskey dans votre environnement.",
      text: "Heures, justificatifs et chiffres circulent sans ressaisie, jusqu’à votre expert-comptable. Voici ce qui est intégré.",
    },
    builtIn: {
      title: "Intégré",
      text: "Vous utilisez ces intégrations directement dans Taskey.",
      cards: [
        {
          name: "DATEV",
          kind: "Export",
          text: "Factures, justificatifs et chiffres partent proprement vers votre comptabilité et votre expert-comptable.",
          href: "/integrationen/datev",
          more: "En savoir plus sur DATEV",
          plan: "Inclus dans la formule Business",
        },
        { name: "LexOffice", kind: "Export", text: "Transmettez factures et chiffres à LexOffice sans double saisie." },
        {
          name: "Tags NFC",
          kind: "Pointage",
          text: "Tags infalsifiables sur site. Votre équipe pointe avec son smartphone.",
          href: "/features#zeiterfassung",
          more: "En savoir plus sur le pointage",
        },
        {
          name: "Facture électronique",
          kind: "Format",
          text: "Factures au format XRechnung et ZUGFeRD, archivées selon GoBD.",
          href: "/features#finanzen",
          more: "En savoir plus sur les finances",
        },
      ],
    },
    soon: {
      title: "Bientôt disponible",
      badge: "Bientôt",
      items: [{ name: "Paie via partenaire", text: "En option à partir de Pro, avec supplément. Non comprise dans le prix de base." }],
    },
    ask: {
      title: "Votre système n’y figure pas ?",
      text: "Contactez-nous. Lors d’un premier échange, nous voyons comment Taskey s’intègre à vos processus.",
    },
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ copyByLocale: COPY, locale: pickLocale(locale), path: PATH, type: "website" });
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

export default async function IntegrationenIndex({ params }: { params: Promise<{ locale: string }> }) {
  const lang = pickLocale((await params).locale) as Locale;
  const c = BODY[lang];
  const canonicalUrl = `https://www.taskeyapp.com${lang === "de" ? "" : `/${lang}`}${PATH}`;

  return (
    <div className={s.page} data-flush-end>
      <LandingSchema
        blocks={[
          organizationSchema(),
          webPageSchema({ name: COPY[lang].title, description: COPY[lang].description, path: PATH, locale: lang }),
          breadcrumbSchema([
            { name: "Taskey", url: "https://www.taskeyapp.com" },
            { name: c.crumb, url: canonicalUrl },
          ]),
        ]}
      />
      <SkyHero eyebrow={c.hero.eyebrow} title={c.hero.title} titleId="integrationen-hero" text={c.hero.text}>
        <CtaDemo position="hero" variant="white" />
        <CtaSignup position="hero" variant="glass" />
      </SkyHero>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="int-built">
        <h2 id="int-built" className="tks-h-section">
          {c.builtIn.title}
        </h2>
        <p className={s.lede}>{c.builtIn.text}</p>
        <ul className={s.cards}>
          {c.builtIn.cards.map((card) => (
            <li key={card.name} className={s.card}>
              <span className={s.kind}>{card.kind}</span>
              <h3>{card.name}</h3>
              <p>{card.text}</p>
              {card.plan && <span className={s.plan}>{card.plan}</span>}
              {card.href && card.more && (
                <LocaleLink href={card.href} className="tks-link-arrow">
                  {card.more} <Arrow />
                </LocaleLink>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="int-soon">
        <div className={s.soon}>
          <h2 id="int-soon" className="tks-h-section">
            {c.soon.title}
          </h2>
          <ul>
            {c.soon.items.map((it) => (
              <li key={it.name}>
                <span className={s.badge}>{c.soon.badge}</span>
                <b>{it.name}</b>
                <span>{it.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="int-ask">
        <div className={s.closing}>
          <h2 id="int-ask" className="tks-h-section tks-balance">
            {c.ask.title}
          </h2>
          <p>{c.ask.text}</p>
          <div className={s.btns}>
            <CtaDemo position="closing" variant="white" />
            <CtaSignup position="closing" variant="glass" />
          </div>
        </div>
      </section>
    </div>
  );
}
