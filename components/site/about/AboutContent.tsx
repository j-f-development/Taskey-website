import Image from "next/image";
import SkyHero from "@/components/site/SkyHero";
import { CtaDemo, CtaSignup } from "@/components/site/Cta";
import type { Locale } from "@/lib/i18n-metadata";
import PageClosing from "@/components/site/PageClosing";
import Pill, { DEMO_PATH } from "@/components/site/Pill";
import Dotted from "@/components/site/Dotted";
import Reveal from "./Reveal";
import s from "./about.module.css";

const PRINCIPLES = [
  {
    title: "Substanz statt Show",
    text: "Keine Features, die gut klingen und im Alltag enttäuschen. Erst live, dann sichtbar.",
    dark: false,
  },
  {
    title: "Realer Support",
    text: "Reale Menschen, die Reinigung verstehen. Kein Ticket-System mit Zeile 2.",
    dark: true,
  },
  {
    title: "Made in Germany",
    text: "Server in Deutschland, Entwicklung im Saarland, Datenschutz als Standard.",
    dark: false,
  },
];

type Founder = {
  name: string;
  initials: string;
  /** Rolle wie in den Strukturdaten (app/[locale]/about/page.tsx) */
  role: string;
  photo?: { src: string; position: string; zoom?: number };
};

const FOUNDERS: Founder[] = [
  {
    name: "Fynn-Luca Schulz",
    initials: "FS",
    role: "CEO",
    // Foto ist bereits rund freigestellt: leicht vergrößert, damit der graue Rand verschwindet
    photo: { src: "/ACCD988C-E7FD-4CAE-9A87-E4452122FD80_1_201_a.jpeg", position: "50% 45%", zoom: 1.08 },
  },
  {
    name: "Julian Stosse",
    initials: "JS",
    role: "CTO",
    photo: { src: "/team-julian.png", position: "50% 52%" },
  },
  {
    name: "Yukio Sato",
    initials: "YS",
    role: "Finanzen & Akquise",
    photo: { src: "/team-yukio.jpg", position: "50% 40%" },
  },
];

const HERO: Record<Locale, { eyebrow: string; title: string; text: string }> = {
  de: {
    eyebrow: "Über Taskey",
    title: "Gebaut von Leuten, die in den Objekten standen.",
    text: "Taskey entsteht im Saarland, mit Menschen, die Reinigung aus dem Alltag kennen.",
  },
  en: {
    eyebrow: "About Taskey",
    title: "Built by people who have worked on site.",
    text: "Taskey is made in Saarland, Germany, by people who know cleaning from everyday work.",
  },
  fr: {
    eyebrow: "À propos de Taskey",
    title: "Conçu par des gens qui ont travaillé sur site.",
    text: "Taskey est développé en Sarre, en Allemagne, par des personnes qui connaissent la propreté au quotidien.",
  },
};

export default function AboutContent({ locale = "de" }: { locale?: Locale }) {
  return (
    <div className={`tks ${s.root}`}>
      <SkyHero
        titleId="about-hero"
        eyebrow={HERO[locale].eyebrow}
        title={HERO[locale].title}
        text={HERO[locale].text}
      >
        <CtaDemo position="hero" variant="white" />
        <CtaSignup position="hero" variant="glass" />
      </SkyHero>

      {/* Mission als große Wortliste */}
      <div className="tks-page">
        <section className={`tks-section ${s.mission}`} aria-labelledby="about-mission">
          <Reveal>
            <span className={s.missionLabel}>Mission</span>
            <h2 id="about-mission" className={`tks-display ${s.missionWords}`}>
              <Dotted>Reinigung soll messbar sein</Dotted>
              <span className={s.faint}>
                <span className="tks-nowrap">
                  Ohne Diskussion
                  <span aria-hidden className={`tks-dot ${s.dotFaint}`} />
                </span>
                <br />
                <span className="tks-nowrap">
                  Ohne Papier
                  <span aria-hidden className={`tks-dot ${s.dotFaint}`} />
                </span>
              </span>
            </h2>
          </Reveal>
        </section>
      </div>

      {/* Prinzipien */}
      <div className="tks-page">
        <section className="tks-section" aria-labelledby="about-principles">
          <Reveal>
            <div className="tks-section-head">
              <h2 id="about-principles" className="tks-display tks-h2">
                <Dotted>Wie wir Taskey bauen</Dotted>
              </h2>
            </div>
            <div className={s.grid}>
              {PRINCIPLES.map((p, i) => (
                <article key={p.title} className={`${s.principle}${p.dark ? ` ${s.principleDark}` : ""}`}>
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={s.principleTitle}>
                    <Dotted tone={p.dark ? "sky" : "blue"}>{p.title}</Dotted>
                  </h3>
                  <p className={s.principleText}>{p.text}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </section>
      </div>

      {/* Gründer */}
      <div className="tks-page">
        <section className="tks-section" aria-labelledby="about-founders">
          <Reveal>
            <div className="tks-section-head">
              <h2 id="about-founders" className="tks-display tks-h2">
                <Dotted>Drei Namen hinter jeder Entscheidung</Dotted>
              </h2>
            </div>
            <div className={`${s.grid} ${s.founders}`}>
              {FOUNDERS.map((f) => (
                <article key={f.name} className={s.founder}>
                  <div className={`tks-dots-navy ${s.media}`}>
                    {f.photo ? (
                      <div className={s.portrait}>
                        <Image
                          src={f.photo.src}
                          alt={`Porträt von ${f.name}`}
                          fill
                          sizes="184px"
                          quality={80}
                          style={{
                            objectPosition: f.photo.position,
                            transform: f.photo.zoom ? `scale(${f.photo.zoom})` : undefined,
                          }}
                        />
                      </div>
                    ) : (
                      <span className={s.initials} aria-hidden>
                        {f.initials}
                      </span>
                    )}
                  </div>
                  <div className={s.meta}>
                    <span className={s.kicker}>Mitgründer</span>
                    <h3 className={s.name}>{f.name}</h3>
                    <span className={s.role}>{f.role}</span>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </section>
      </div>

      <PageClosing
        title="Sprechen Sie mit uns."
        text="Keine Vertriebsschleife. Ein direktes Gespräch mit jemandem, der Taskey gebaut hat."
      >
        <Pill href={DEMO_PATH} variant="white">
          Erstgespräch buchen
        </Pill>
        <Pill href="mailto:info@taskeyapp.com" variant="primary">
          info@taskeyapp.com
        </Pill>
      </PageClosing>
    </div>
  );
}
