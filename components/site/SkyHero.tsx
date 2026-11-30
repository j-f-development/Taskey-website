import type { ReactNode } from "react";
import HeroPixels from "@/components/site/home/HeroPixels";
import s from "./SkyHero.module.css";

/**
 * Hero der Unterseiten im Stil der Startseite: Himmel-Verlauf mit der
 * Pixel-Animation (Objekte, NFC-Check-in). Ab 1024 px sichtbar, darunter
 * ausgeblendet, damit der Text lesbar bleibt.
 */
export default function SkyHero({
  eyebrow,
  title,
  text,
  children,
  titleId,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  /** Buttons (CtaDemo / CtaSignup) */
  children?: ReactNode;
  titleId: string;
}) {
  return (
    <section className={s.hero} aria-labelledby={titleId}>
      <div className={s.card}>
        <HeroPixels className={s.pixels} />
        <div className={s.inner}>
          <p className={s.eyebrow}>{eyebrow}</p>
          <h1 id={titleId} className={`${s.title} tks-balance`}>
            {title}
          </h1>
          {text && <p className={s.text}>{text}</p>}
          {children && <div className={s.btns}>{children}</div>}
        </div>
      </div>
    </section>
  );
}
