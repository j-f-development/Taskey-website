import type { ReactNode } from "react";

/**
 * Abschluss einer Seite: blaue Fläche mit Punktraster, oben abgerundet.
 * Muss das letzte Element der Seite sein; der Footer (SiteFooter) schließt nahtlos an.
 */
export default function PageClosing({
  title,
  text,
  children,
}: {
  /** inkl. Satzzeichen, z. B. „Bereit für eine Spur?“ */
  title: string;
  text?: ReactNode;
  /** Buttons */
  children?: ReactNode;
}) {
  return (
    <div className="tks-page">
      <section className="tks-closing tks-dots">
        <h2 className="tks-display">{title}</h2>
        {text && <p>{text}</p>}
        {children && <div className="tks-actions">{children}</div>}
      </section>
    </div>
  );
}
