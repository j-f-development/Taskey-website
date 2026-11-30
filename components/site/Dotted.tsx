/**
 * Überschrift mit dem quadratischen Taskey-Punkt am Ende.
 * Der Punkt hängt am letzten Wort (nowrap) und bricht nie allein in eine neue Zeile.
 *   <Dotted>Was Kunden sagen</Dotted>
 *   <Dotted tone="light">Taskey durchklicken</Dotted>   (auf blauem Hero)
 */
export function Dot({ tone = "blue" }: { tone?: "blue" | "light" | "sky" }) {
  const cls = tone === "light" ? " tks-dot--light" : tone === "sky" ? " tks-dot--sky" : "";
  return <span aria-hidden className={`tks-dot${cls}`} />;
}

export default function Dotted({ children, tone = "blue" }: { children: string; tone?: "blue" | "light" | "sky" }) {
  const text = children.trimEnd();
  const i = text.lastIndexOf(" ");
  return (
    <>
      {text.slice(0, i + 1)}
      <span className="tks-nowrap">
        {text.slice(i + 1)}
        <Dot tone={tone} />
      </span>
    </>
  );
}
