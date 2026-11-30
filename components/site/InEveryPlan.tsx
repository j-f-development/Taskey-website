import Dotted from "./Dotted";

const ITEMS = [
  { title: "Unbegrenzt Mitarbeitende", text: "Preis pro Betrieb, nicht pro Kopf." },
  { title: "Server in Deutschland", text: "DSGVO, AV-Vertrag, dokumentierte Prozesse." },
  { title: "Automatische Updates", text: "Neue Funktionen sofort, ohne Wartungsfenster." },
  { title: "Realer Support", text: "Antwort typisch am selben Tag, kein Chatbot-Labyrinth." },
];

/** „In jedem Tarif enthalten.“ (Features und Abonnements): vier graue Karten. */
export default function InEveryPlan() {
  return (
    <section className="tks-section">
      <div className="tks-section-head">
        <h2 className="tks-display tks-h2">
          <Dotted>In jedem Tarif enthalten</Dotted>
        </h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
        {ITEMS.map((it) => (
          <div key={it.title} className="tks-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span
              aria-hidden
              style={{
                width: 36,
                height: 36,
                borderRadius: 12,
                background: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--tks-blue)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3.5 8.2l3 3L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <b style={{ fontSize: 18, marginTop: 8 }}>{it.title}</b>
            <span style={{ fontSize: 15, lineHeight: 1.55, color: "var(--tks-muted)" }}>{it.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
