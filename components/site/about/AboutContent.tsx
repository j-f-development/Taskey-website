import Image from "next/image";
import SkyHero from "@/components/site/SkyHero";
import { CtaDemo, CtaSignup } from "@/components/site/Cta";
import { CONTACT } from "@/lib/contact";
import type { Locale } from "@/lib/i18n-metadata";
import s from "./about2026.module.css";

type Founder = {
  name: string;
  photo: { src: string; position: string; zoom?: number };
  linkedin: string;
};

const FOUNDERS: Founder[] = [
  {
    name: "Fynn-Luca Schulz",
    // Foto ist bereits rund freigestellt: leicht vergrößert, damit der graue Rand verschwindet
    photo: { src: "/ACCD988C-E7FD-4CAE-9A87-E4452122FD80_1_201_a.jpeg", position: "50% 45%", zoom: 1.08 },
    linkedin: "https://www.linkedin.com/in/fynn-luca-schulz-85a029360/",
  },
  {
    name: "Julian Stosse",
    photo: { src: "/team-julian.png", position: "50% 52%" },
    linkedin: "https://www.linkedin.com/in/julian-stosse-792aa6303/",
  },
  {
    name: "Yukio Sato",
    photo: { src: "/team-yukio.jpg", position: "50% 40%" },
    linkedin: "https://www.linkedin.com/in/yukio-sato-075382307/",
  },
];

const COPY: Record<
  Locale,
  {
    hero: { eyebrow: string; title: string; text: string };
    mission: { label: string; title: string; lines: string[] };
    principles: { title: string; items: { title: string; text: string }[] };
    founders: { title: string; kicker: string; alt: string };
    closing: { title: string; text: string };
  }
> = {
  de: {
    hero: {
      eyebrow: "Über Taskey",
      title: "Gebaut von Leuten, die in den Objekten standen.",
      text: "Taskey entsteht im Saarland, mit Menschen, die Reinigung aus dem Alltag kennen.",
    },
    mission: { label: "Mission", title: "Reinigung soll messbar sein.", lines: ["Ohne Diskussion.", "Ohne Papier."] },
    principles: {
      title: "Wie wir Taskey bauen",
      items: [
        { title: "Substanz statt Show", text: "Keine Funktionen, die gut klingen und im Alltag enttäuschen. Erst live, dann sichtbar." },
        { title: "Echter Support", text: "Echte Menschen, die Reinigung verstehen. Kein Ticketsystem, in dem Ihre Frage liegen bleibt." },
        { title: "Made in Germany", text: "Server in Deutschland, Entwicklung im Saarland, Datenschutz als Standard." },
      ],
    },
    founders: { title: "Drei Namen hinter jeder Entscheidung", kicker: "Mitgründer", alt: "Porträt von" },
    closing: {
      title: "Sprechen Sie mit uns.",
      text: "Keine Vertriebsschleife. Ein direktes Gespräch mit jemandem, der Taskey gebaut hat.",
    },
  },
  en: {
    hero: {
      eyebrow: "About Taskey",
      title: "Built by people who have worked on site.",
      text: "Taskey is made in Saarland, Germany, by people who know cleaning from everyday work.",
    },
    mission: { label: "Mission", title: "Cleaning should be measurable.", lines: ["No arguments.", "No paper."] },
    principles: {
      title: "How we build Taskey",
      items: [
        { title: "Substance over show", text: "No features that sound good and disappoint in daily work. Live first, then visible." },
        { title: "Real support", text: "Real people who understand cleaning. No ticket system where your question gets stuck." },
        { title: "Made in Germany", text: "Servers in Germany, development in Saarland, data protection by default." },
      ],
    },
    founders: { title: "Three names behind every decision", kicker: "Co-founder", alt: "Portrait of" },
    closing: {
      title: "Talk to us.",
      text: "No sales loop. A direct conversation with someone who built Taskey.",
    },
  },
  fr: {
    hero: {
      eyebrow: "À propos de Taskey",
      title: "Conçu par des gens qui ont travaillé sur site.",
      text: "Taskey est développé en Sarre, en Allemagne, par des personnes qui connaissent la propreté au quotidien.",
    },
    mission: { label: "Mission", title: "La propreté doit être mesurable.", lines: ["Sans discussion.", "Sans papier."] },
    principles: {
      title: "Comment nous construisons Taskey",
      items: [
        { title: "Du concret, pas de vitrine", text: "Pas de fonctionnalités qui sonnent bien et déçoivent au quotidien. D’abord en service, ensuite visibles." },
        { title: "Un vrai support", text: "De vraies personnes qui comprennent la propreté. Pas de système de tickets où votre question reste en attente." },
        { title: "Made in Germany", text: "Serveurs en Allemagne, développement en Sarre, protection des données par défaut." },
      ],
    },
    founders: { title: "Trois noms derrière chaque décision", kicker: "Cofondateur", alt: "Portrait de" },
    closing: {
      title: "Parlez avec nous.",
      text: "Pas de parcours commercial. Un échange direct avec quelqu’un qui a construit Taskey.",
    },
  },
};

export default function AboutContent({ locale = "de" }: { locale?: Locale }) {
  const c = COPY[locale];
  return (
    <div className={s.page} data-flush-end>
      <SkyHero titleId="about-hero" eyebrow={c.hero.eyebrow} title={c.hero.title} text={c.hero.text}>
        <CtaDemo position="hero" variant="white" />
        <CtaSignup position="hero" variant="glass" />
      </SkyHero>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="about-mission">
        <p className={s.label}>{c.mission.label}</p>
        <h2 id="about-mission" className={s.mission}>
          {c.mission.title}
          {c.mission.lines.map((l) => (
            <span key={l} className={s.faint}>
              {l}
            </span>
          ))}
        </h2>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="about-principles">
        <h2 id="about-principles" className="tks-h-section">
          {c.principles.title}
        </h2>
        <ol className={s.principles}>
          {c.principles.items.map((p, i) => (
            <li key={p.title}>
              <span className={s.num} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="about-founders">
        <h2 id="about-founders" className="tks-h-section">
          {c.founders.title}
        </h2>
        <ul className={s.founders}>
          {FOUNDERS.map((f) => (
            <li key={f.name}>
              <div className={s.portrait}>
                <Image
                  src={f.photo.src}
                  alt={`${c.founders.alt} ${f.name}`}
                  fill
                  sizes="160px"
                  quality={80}
                  style={{
                    objectPosition: f.photo.position,
                    transform: f.photo.zoom ? `scale(${f.photo.zoom})` : undefined,
                  }}
                />
              </div>
              <span className={s.kicker}>{c.founders.kicker}</span>
              <h3>{f.name}</h3>
              <a
                className={s.linkedin}
                href={f.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn: ${f.name}`}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
                  <path
                    fill="currentColor"
                    d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"
                  />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={`tks-wrap ${s.block}`} aria-labelledby="about-closing">
        <div className={s.closing}>
          <h2 id="about-closing" className="tks-h-section tks-balance">
            {c.closing.title}
          </h2>
          <p>{c.closing.text}</p>
          <div className={s.btns}>
            <CtaDemo position="closing" variant="white" />
            <CtaSignup position="closing" variant="glass" />
            <a className="tks-btn tks-btn--glass" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
