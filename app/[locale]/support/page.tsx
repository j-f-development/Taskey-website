import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import HandbookSearch from "@/components/HandbookSearch";
import { CtaDemo, CtaSignup } from "@/components/site/Cta";
import Faq from "@/components/site/Faq";
import SkyHero from "@/components/site/SkyHero";
import s from "@/components/site/support/support.module.css";
import { CONTACT } from "@/lib/contact";
import { buildMetadata, pickLocale, type Locale, type PageCopy } from "@/lib/i18n-metadata";

/*
 * Entfernt, weil nicht bestätigt: Antwortzeiten („innerhalb weniger Stunden“),
 * SLA und Account-Manager, „Done-for-You Setup“, „48 Stunden einsatzbereit“,
 * App-Sprachen, Schulungsvideos, „kostenloser Account“, „Keine Kreditkarte“.
 * [PRÜFEN: Erreichbarkeit (Tage, Uhrzeiten) und typische Antwortzeit bestätigen, dann ergänzen]
 */
const COPY: PageCopy = {
  de: {
    title: "Support & Hilfe | Persönlicher Kontakt zum Taskey-Team | Taskey",
    description:
      "Direkter Draht zum Taskey-Team in Völklingen. Per E-Mail oder Telefon für alle Fragen rund um Ihre Reinigungssoftware.",
  },
  en: {
    title: "Support & help | Talk to the Taskey team | Taskey",
    description: "A direct line to the Taskey team in Völklingen. By email or phone for any question about your cleaning software.",
  },
  fr: {
    title: "Support & aide | Contact direct avec l'équipe Taskey | Taskey",
    description:
      "Ligne directe avec l'équipe Taskey à Völklingen. Par e-mail ou téléphone pour toutes vos questions sur votre logiciel de propreté.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ copyByLocale: COPY, locale: pickLocale(locale), path: "/support" });
}

const BODY: Record<
  Locale,
  {
    home: string;
    hero: { eyebrow: string; title: string; text: string };
    helpCenter: { eyebrow: string; title: string; desc: string; cta: string };
    email: { label: string; text: string };
    phone: { label: string; text: string };
    faqTitle: string;
    faq: { q: string; a: string }[];
    closing: { title: string; text: string };
  }
> = {
  de: {
    home: "Home",
    hero: {
      eyebrow: "Support",
      title: "Persönlicher Support für Reinigungsbetriebe.",
      text: "Direkter Draht zum Team in Völklingen. Keine Warteschlange, keine Hotline aus dem Ausland. Sie schreiben oder rufen an, wir antworten.",
    },
    helpCenter: {
      eyebrow: "Hilfe-Center",
      title: "Antworten im Taskey Hilfe-Center.",
      desc: "Durchsuchbare Anleitungen, Schritt-für-Schritt-Hilfen und Antworten auf häufige Fragen. Bei jeder Frage zuerst dort nachschauen, fast alles ist erklärt.",
      cta: "Zum Hilfe-Center",
    },
    email: { label: "E-Mail", text: "Schreiben Sie uns Ihre Frage, gern mit Screenshot." },
    phone: { label: "Telefon", text: "Lieber direkt sprechen? Rufen Sie uns an." },
    faqTitle: "Häufige Fragen zum Support",
    faq: [
      {
        q: "Wo finde ich Anleitungen und das Handbuch?",
        a: "Im Taskey Hilfe-Center unter help.taskeyapp.com/hilfe. Dort finden Sie durchsuchbare Anleitungen zu allen Funktionen. Bei jeder Frage lohnt sich dort zuerst der Blick.",
      },
      {
        q: "Wie erreiche ich den Taskey-Support?",
        a: `Per E-Mail an ${CONTACT.email} oder telefonisch unter ${CONTACT.phoneDisplay}. Sie sprechen direkt mit dem Team, das Taskey entwickelt.`,
      },
      {
        q: "Bekomme ich Hilfe beim Start?",
        a: "Ja. Im Erstgespräch beraten wir Sie zu Ihren Abläufen und zeigen Ihnen, wie Sie Taskey in Ihrem Betrieb einführen.",
      },
      { q: "Gibt es bevorzugten Support?", a: "Ja. Im Tarif Business ist Priority-Support enthalten." },
      { q: "Wo liegen meine Daten?", a: "Auf Servern in Deutschland. Der Betrieb ist DSGVO-konform." },
    ],
    closing: { title: "Noch kein Taskey-Konto?", text: "Testen Sie Taskey 14 Tage kostenlos oder lassen Sie sich im Erstgespräch beraten." },
  },
  en: {
    home: "Home",
    hero: {
      eyebrow: "Support",
      title: "Personal support for cleaning businesses.",
      text: "A direct line to the team in Völklingen. No queue, no overseas hotline. You write or call, we answer.",
    },
    helpCenter: {
      eyebrow: "Help Center",
      title: "Find answers in the Taskey Help Center.",
      desc: "Searchable guides, step-by-step walkthroughs and answers to common questions. Check here first for any question — most things are explained.",
      cta: "Open the Help Center",
    },
    email: { label: "Email", text: "Send us your question, a screenshot helps." },
    phone: { label: "Phone", text: "Prefer to talk? Give us a call." },
    faqTitle: "Frequently asked support questions",
    faq: [
      {
        q: "Where can I find guides and the handbook?",
        a: "In the Taskey Help Center at help.taskeyapp.com/hilfe. You'll find searchable guides to every feature. For any question, start there.",
      },
      {
        q: "How do I reach Taskey support?",
        a: `By email at ${CONTACT.email} or by phone at ${CONTACT.phoneIntl}. You talk directly to the team that builds Taskey.`,
      },
      { q: "Do I get help getting started?", a: "Yes. In the intro call we advise you on your processes and show you how to roll out Taskey in your business." },
      { q: "Is there priority support?", a: "Yes. Priority support is included in the Business plan." },
      { q: "Where is my data stored?", a: "On servers in Germany. Operation is GDPR compliant." },
    ],
    closing: { title: "No Taskey account yet?", text: "Try Taskey free for 14 days or get advice in an intro call." },
  },
  fr: {
    home: "Accueil",
    hero: {
      eyebrow: "Support",
      title: "Un support humain pour les entreprises de propreté.",
      text: "Ligne directe avec l’équipe à Völklingen. Pas de file d’attente, pas de hotline à l’étranger. Vous écrivez ou appelez, nous répondons.",
    },
    helpCenter: {
      eyebrow: "Centre d'aide",
      title: "Trouvez vos réponses dans le centre d'aide Taskey.",
      desc: "Guides consultables, tutoriels pas à pas et réponses aux questions courantes. Commencez toujours par là — l'essentiel y est expliqué.",
      cta: "Ouvrir le centre d'aide",
    },
    email: { label: "E-mail", text: "Écrivez-nous votre question, une capture d’écran aide." },
    phone: { label: "Téléphone", text: "Vous préférez parler ? Appelez-nous." },
    faqTitle: "Questions fréquentes sur le support",
    faq: [
      {
        q: "Où trouver les guides et le manuel ?",
        a: "Dans le centre d'aide Taskey à help.taskeyapp.com/hilfe. Des guides consultables couvrent toutes les fonctionnalités. Commencez toujours par là.",
      },
      {
        q: "Comment joindre le support Taskey ?",
        a: `Par e-mail à ${CONTACT.email} ou par téléphone au ${CONTACT.phoneIntl}. Vous parlez directement à l’équipe qui développe Taskey.`,
      },
      {
        q: "Suis-je accompagné au démarrage ?",
        a: "Oui. Lors du premier échange, nous vous conseillons sur vos processus et vous montrons comment déployer Taskey dans votre entreprise.",
      },
      { q: "Existe-t-il un support prioritaire ?", a: "Oui. Le support prioritaire est inclus dans la formule Business." },
      { q: "Où sont stockées mes données ?", a: "Sur des serveurs en Allemagne. L’exploitation est conforme au RGPD." },
    ],
    closing: { title: "Pas encore de compte Taskey ?", text: "Essayez Taskey gratuitement pendant 14 jours ou faites-vous conseiller lors d’un premier échange." },
  },
};

export default async function SupportPage({ params }: { params: Promise<{ locale: string }> }) {
  const loc = pickLocale((await params).locale);
  const c = BODY[loc];
  const baseUrl = loc === "de" ? "https://www.taskeyapp.com" : `https://www.taskeyapp.com/${loc}`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className={s.page} data-flush-end>
      <BreadcrumbSchema
        crumbs={[
          { name: c.home, url: baseUrl },
          { name: "Support", url: `${baseUrl}/support` },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <SkyHero eyebrow={c.hero.eyebrow} title={c.hero.title} text={c.hero.text} titleId="support-hero" />

      <section className={`tks-wrap ${s.helpCenter}`} aria-labelledby="support-help-center">
        <div className={s.helpCard}>
          <div className={s.helpText}>
            <span className={s.helpEyebrow}>{c.helpCenter.eyebrow}</span>
            <h2 id="support-help-center" className={s.helpTitle}>
              {c.helpCenter.title}
            </h2>
            <p className={s.helpDesc}>{c.helpCenter.desc}</p>
          </div>
          <a
            className={s.helpBtn}
            href="https://help.taskeyapp.com/hilfe"
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.helpCenter.cta}
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path d="M4 10h12M12 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </section>

      {loc === "de" && (
        <div className={s.handbook}>
          <HandbookSearch />
        </div>
      )}

      <section className={`tks-wrap ${s.block}`} aria-label={`${c.email.label}, ${c.phone.label}`}>
        <ul className={s.contact}>
          <li>
            <a href={`mailto:${CONTACT.email}`}>
              <span className={s.label}>{c.email.label}</span>
              <b>{CONTACT.email}</b>
              <span>{c.email.text}</span>
            </a>
          </li>
          <li>
            <a href={`tel:${CONTACT.phoneTel}`}>
              <span className={s.label}>{c.phone.label}</span>
              <b>{loc === "de" ? CONTACT.phoneDisplay : CONTACT.phoneIntl}</b>
              <span>{c.phone.text}</span>
            </a>
          </li>
        </ul>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="support-faq">
        <h2 id="support-faq" className="tks-h-section">
          {c.faqTitle}
        </h2>
        <div className={s.faq}>
          <Faq items={c.faq} />
        </div>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="support-closing">
        <div className={s.closing}>
          <h2 id="support-closing" className="tks-h-section tks-balance">
            {c.closing.title}
          </h2>
          <p>{c.closing.text}</p>
          <div className={s.btns}>
            <CtaDemo position="closing" variant="white" />
            <CtaSignup position="closing" variant="glass" />
          </div>
        </div>
      </section>
    </div>
  );
}
