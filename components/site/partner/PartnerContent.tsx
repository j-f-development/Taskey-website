import { CtaDemo, CtaSignup } from "@/components/site/Cta";
import SkyHero from "@/components/site/SkyHero";
import type { Locale } from "@/lib/i18n-metadata";
import s from "./partner.module.css";

/*
 * Ausgeblendet, weil nicht bestätigt:
 * [PRÜFEN: Provisionshöhe („20 %“), Laufzeit („12+ Monate, Lifetime möglich“),
 * Partner-Dashboard mit Status, „Wir integrieren beidseitig“, Gesprächsdauer „30 Minuten“]
 */
const PARTNER_MAIL = "partner@taskeyapp.com";

const COPY: Record<
  Locale,
  {
    hero: { eyebrow: string; title: string; text: string; cta: string };
    who: { title: string; items: { kind: string; title: string; text: string }[] };
    how: { title: string; items: { title: string; text: string }[] };
    closing: { title: string; text: string };
  }
> = {
  de: {
    hero: {
      eyebrow: "Partnerprogramm",
      title: "Empfehlen Sie Taskey. Verdienen Sie dauerhaft.",
      text: "Für Berater, Verbände, IT-Dienstleister und Softwareanbieter im Umfeld der Gebäudereinigung. Transparente Provisionen, faire Laufzeiten.",
      cta: "Partner werden",
    },
    who: {
      title: "Drei Wege, Taskey weiterzugeben",
      items: [
        { kind: "Beratung", title: "Berater und Interim-Manager", text: "Sie begleiten Reinigungs- oder FM-Betriebe in Veränderung. Taskey ist ein nachweisbarer Baustein in Ihrem Ergebnis." },
        { kind: "Verband", title: "Innungen und Verbände", text: "Sie empfehlen Ihren Mitgliedern Werkzeuge, die den Alltag tragen. Wir bauen Einführungsformate mit Ihnen." },
        { kind: "Software", title: "Software-Partner", text: "Anbieter mit eigener Kundenbasis in angrenzenden Prozessen, zum Beispiel ERP oder Facility Management." },
      ],
    },
    how: {
      title: "Transparent in drei Schritten",
      items: [
        { title: "Empfehlung", text: "Sie empfehlen Taskey, wir halten die Herkunft nachvollziehbar fest." },
        { title: "Start", text: "Der Betrieb startet mit Taskey, wir begleiten die Einführung, Sie bleiben über den Stand informiert." },
        { title: "Provision", text: "Für jeden gewonnenen Kunden erhalten Sie eine faire Provision." },
      ],
    },
    closing: { title: "Sprechen wir über eine Partnerschaft.", text: "In einem Gespräch klären wir Modell, Zielgruppe und Konditionen." },
  },
  en: {
    hero: {
      eyebrow: "Partner programme",
      title: "Recommend Taskey. Earn continuously.",
      text: "For consultants, associations, IT service providers and software vendors around commercial cleaning. Transparent commissions, fair terms.",
      cta: "Become a partner",
    },
    who: {
      title: "Three ways to pass Taskey on",
      items: [
        { kind: "Consulting", title: "Consultants and interim managers", text: "You support cleaning or FM businesses through change. Taskey is a measurable part of your result." },
        { kind: "Association", title: "Guilds and associations", text: "You recommend tools to your members that carry daily work. We build onboarding formats with you." },
        { kind: "Software", title: "Software partners", text: "Vendors with their own customer base in adjacent processes, for example ERP or facility management." },
      ],
    },
    how: {
      title: "Transparent in three steps",
      items: [
        { title: "Referral", text: "You recommend Taskey, we keep the origin on record." },
        { title: "Start", text: "The business starts with Taskey, we support the rollout, you stay informed about the status." },
        { title: "Commission", text: "For every customer won you receive a fair commission." },
      ],
    },
    closing: { title: "Let’s talk about a partnership.", text: "In one conversation we clarify model, audience and terms." },
  },
  fr: {
    hero: {
      eyebrow: "Programme partenaire",
      title: "Recommandez Taskey. Gagnez durablement.",
      text: "Pour consultants, fédérations, prestataires informatiques et éditeurs de logiciels autour de la propreté. Commissions transparentes, durées équitables.",
      cta: "Devenir partenaire",
    },
    who: {
      title: "Trois façons de recommander Taskey",
      items: [
        { kind: "Conseil", title: "Consultants et managers de transition", text: "Vous accompagnez des entreprises de propreté ou de FM dans leur transformation. Taskey est un élément mesurable de votre résultat." },
        { kind: "Fédération", title: "Fédérations et organisations", text: "Vous recommandez à vos membres des outils qui portent le quotidien. Nous construisons avec vous des formats de prise en main." },
        { kind: "Logiciel", title: "Partenaires logiciels", text: "Éditeurs avec leur propre clientèle dans des processus voisins, par exemple ERP ou facility management." },
      ],
    },
    how: {
      title: "Transparent en trois étapes",
      items: [
        { title: "Recommandation", text: "Vous recommandez Taskey, nous enregistrons l’origine de façon traçable." },
        { title: "Démarrage", text: "L’entreprise démarre avec Taskey, nous accompagnons le déploiement, vous restez informé de l’avancement." },
        { title: "Commission", text: "Pour chaque client gagné, vous recevez une commission équitable." },
      ],
    },
    closing: { title: "Parlons d’un partenariat.", text: "En un échange, nous clarifions le modèle, la cible et les conditions." },
  },
};

export default function PartnerContent({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <div className={s.page} data-flush-end>
      <SkyHero eyebrow={c.hero.eyebrow} title={c.hero.title} text={c.hero.text} titleId="partner-hero">
        <a className="tks-btn tks-btn--white" href={`mailto:${PARTNER_MAIL}`}>
          {c.hero.cta}
        </a>
      </SkyHero>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="partner-who">
        <h2 id="partner-who" className="tks-h-section">
          {c.who.title}
        </h2>
        <ul className={s.cards}>
          {c.who.items.map((it) => (
            <li key={it.title}>
              <span className={s.kind}>{it.kind}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="partner-how">
        <h2 id="partner-how" className="tks-h-section">
          {c.how.title}
        </h2>
        <ol className={s.cards}>
          {c.how.items.map((it, i) => (
            <li key={it.title}>
              <span className={s.stepNo} aria-hidden="true">
                {i + 1}
              </span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="partner-closing">
        <div className={s.closing}>
          <h2 id="partner-closing" className="tks-h-section tks-balance">
            {c.closing.title}
          </h2>
          <p>{c.closing.text}</p>
          <div className={s.btns}>
            <a className="tks-btn tks-btn--white" href={`mailto:${PARTNER_MAIL}`}>
              {PARTNER_MAIL}
            </a>
            <CtaDemo position="closing" variant="glass" />
            <CtaSignup position="closing" variant="glass" />
          </div>
        </div>
      </section>
    </div>
  );
}
