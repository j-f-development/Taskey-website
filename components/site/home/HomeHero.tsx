import LocaleLink from "@/components/LocaleLink";
import { CtaDemo, CtaSignup } from "@/components/site/Cta";
import type { HomeCopy } from "@/components/site/i18n/home";
import HeroPixels from "./HeroPixels";
import s from "./sections.module.css";

const ICONS = [
  // NFC / Zeit
  <path key="a" d="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
  // Server / Deutschland
  <path key="b" d="M4 6h16v5H4zM4 13h16v5H4zM8 8.5h.01M8 15.5h.01" />,
  // Export
  <path key="c" d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14" />,
];

export default function HomeHero({ c }: { c: HomeCopy["hero"] }) {
  return (
    <section className={s.hero} aria-labelledby="home-hero-title">
      <div className={s.heroCard}>
        <HeroPixels className={s.heroPixels} />
        <div className={s.heroIn}>
          <p className={s.heroEyebrow}>{c.eyebrow}</p>
          <h1 id="home-hero-title" className={`${s.heroTitle} tks-balance`}>
            {c.title[0]}
            <br />
            {c.title[1]}
          </h1>
          <p className={s.heroSub}>{c.sub}</p>
          <div className={s.heroBtns}>
            <CtaDemo position="hero" variant="white" />
            <CtaSignup position="hero" variant="glass" />
          </div>
          <LocaleLink className={s.explore} href="/features">
            {c.explore}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </LocaleLink>
        </div>
        <ul className={s.facts}>
          {c.facts.map((f, i) => (
            <li key={f}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {ICONS[i]}
              </svg>
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
