/* Echtes Taskey-Logo: Symbol + Wortmarke aus public/brand (keine Text-Nachbildung). */
export default function Logo({ height = 26, tone = "navy" }: { height?: number; tone?: "navy" | "white" }) {
  const symbolW = Math.round(height * 1.29); // Symbol 196.4 × 152
  const wordH = Math.round(height * 0.86);
  const wordW = Math.round(wordH * 3.65); // Wortmarke 846 × 232
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: Math.round(height * 0.28) }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/brand/logo/taskey-symbol-${tone}.svg`} alt="" width={symbolW} height={height} style={{ display: "block" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/brand/wordmark/taskey-wortmarke-${tone}.svg`} alt="Taskey" width={wordW} height={wordH} style={{ display: "block" }} />
    </span>
  );
}
