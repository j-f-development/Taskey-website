import type { ReactNode } from "react";
import Dotted from "./Dotted";

/**
 * Hero der Unterseiten: große Fläche in Hero-Blau mit weißem Punktraster, Radius 32 px.
 * Überschrift in Weiß mit hellblauem Punkt.
 */
export default function PageHero({
  eyebrow,
  title,
  text,
  children,
  titleId,
}: {
  eyebrow: string;
  /** ohne Punkt am Ende, der Punkt wird angehängt */
  title: string;
  text?: ReactNode;
  /** Buttons */
  children?: ReactNode;
  titleId?: string;
}) {
  return (
    <div className="tks-page">
      <section className="tks-hero tks-dots" aria-labelledby={titleId}>
        <span className="tks-eyebrow">{eyebrow}</span>
        <h1 id={titleId} className="tks-display tks-h1" style={{ maxWidth: 900 }}>
          <Dotted tone="light">{title}</Dotted>
        </h1>
        {text && <p className="tks-hero-text">{text}</p>}
        {children && <div className="tks-actions">{children}</div>}
      </section>
    </div>
  );
}
