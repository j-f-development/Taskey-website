/* ==================================================================
   Punktkarte Deutschland mit Markierung „Server in Deutschland“.
   Bewusst nur Deutschland: Die Karte soll nicht nach europaweitem
   Hosting aussehen. Grobe Umrisslinie (Länge, Breite), von Hand gesetzt.
   Die Markierung sitzt auf Berlin (Serverstandort). Die Beschriftung steht
   links vom Punkt, damit sie nicht über den Ostrand der Karte hinausragt.
   Serverkomponente, die Punkte werden einmal beim Rendern berechnet.
   ================================================================== */

import s from "./sections.module.css";

const OUTLINE: [number, number][] = [
  [7.0, 53.6], [8.0, 53.55], [8.6, 53.9], [8.9, 54.1], [8.6, 54.5], [8.6, 54.9], [9.4, 54.85], [10.0, 54.7],
  [10.2, 54.4], [10.9, 54.05], [11.5, 54.1], [12.3, 54.3], [13.0, 54.45], [13.4, 54.6], [13.7, 54.3], [14.2, 53.95],
  [14.4, 53.3], [14.1, 52.8], [14.6, 52.3], [14.75, 51.8], [15.0, 51.1], [14.8, 50.85], [14.3, 50.9], [13.4, 50.6],
  [12.5, 50.35], [12.1, 50.3], [12.6, 49.9], [13.4, 49.3], [13.8, 48.8], [13.5, 48.55], [13.0, 48.25], [12.9, 47.7],
  [12.2, 47.65], [11.0, 47.4], [10.2, 47.3], [9.6, 47.5], [8.6, 47.7], [7.6, 47.58], [7.6, 48.0], [7.8, 48.6],
  [8.2, 48.97], [7.4, 49.15], [6.4, 49.5], [6.4, 49.8], [6.1, 50.2], [6.0, 50.7], [5.95, 51.0], [6.2, 51.4],
  [5.95, 51.8], [6.7, 51.9], [7.0, 52.25], [7.05, 52.6], [7.2, 53.0], [7.0, 53.3],
];

const LON0 = 5.6;
const LAT_TOP = 55.2;
const KX = 0.63; // cos(51°)
const W = (15.3 - LON0) * KX;
const H = LAT_TOP - 47.1;

const project = (lon: number, lat: number): [number, number] => [(lon - LON0) * KX, LAT_TOP - lat];
const POLY = OUTLINE.map(([lo, la]) => project(lo, la));

function inside(x: number, y: number) {
  let c = false;
  for (let i = 0, j = POLY.length - 1; i < POLY.length; j = i++) {
    const [xi, yi] = POLY[i];
    const [xj, yj] = POLY[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

function dotPath(step: number, size: number) {
  let d = "";
  for (let y = step / 2; y < H; y += step) {
    for (let x = step / 2; x < W; x += step) {
      if (inside(x, y)) d += `M${(x - size / 2).toFixed(3)} ${(y - size / 2).toFixed(3)}h${size}v${size}h-${size}z`;
    }
  }
  return d;
}

const DOTS = dotPath(0.17, 0.1);
const [MX, MY] = project(13.4, 52.52); // Berlin

/* Für die Animation: dieselben Punkte, aufgeteilt in Ringe nach Abstand zu Berlin.
   Ring 0 liegt an Berlin, der letzte Ring am weitesten weg. So reichen wenige
   animierte Pfade statt hunderter einzelner Pixel. */
const BANDS = 14;
function dotBands(step: number, size: number) {
  const pts: [number, number, number][] = [];
  let max = 0;
  for (let y = step / 2; y < H; y += step) {
    for (let x = step / 2; x < W; x += step) {
      if (!inside(x, y)) continue;
      const d = Math.hypot(x - MX, y - MY);
      max = Math.max(max, d);
      pts.push([x, y, d]);
    }
  }
  const out = Array.from({ length: BANDS }, () => "");
  for (const [x, y, d] of pts) {
    const b = Math.min(BANDS - 1, Math.floor((d / max) * BANDS));
    out[b] += `M${(x - size / 2).toFixed(3)} ${(y - size / 2).toFixed(3)}h${size}v${size}h-${size}z`;
  }
  return out;
}
const DOT_BANDS = dotBands(0.17, 0.1);

export default function GermanyMap({
  color = "#fff",
  opacity = 0.9,
  label,
  ring = "rgba(255,255,255,0.3)",
  className,
  animate = false,
}: {
  color?: string;
  /** Ring um die Markierung, muss sich vom Hintergrund abheben */
  ring?: string;
  opacity?: number;
  /** Text der Markierung, z. B. „Server in Deutschland“; ohne Text keine Beschriftung */
  label?: string;
  className?: string;
  /** Bewegung: Pixel sammeln sich in einer Welle Richtung Berlin, Markierung pulsiert, Beschriftung schwebt */
  animate?: boolean;
}) {
  return (
    <div className={className} style={{ position: "relative", aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W.toFixed(3)} ${H.toFixed(3)}`} width="100%" height="100%" aria-hidden="true" style={{ display: "block" }}>
        {animate ? (
          <g
            fill={color}
            fillOpacity={opacity}
            style={{ ["--ox" as string]: `${MX.toFixed(3)}px`, ["--oy" as string]: `${MY.toFixed(3)}px` }}
          >
            {DOT_BANDS.map((d, b) =>
              d ? (
                <path
                  key={b}
                  d={d}
                  className={s.mapBand}
                  style={{ ["--b" as string]: b, ["--r" as string]: BANDS - 1 - b }}
                />
              ) : null,
            )}
          </g>
        ) : (
          <path d={DOTS} fill={color} fillOpacity={opacity} />
        )}
      </svg>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          left: `${((MX / W) * 100).toFixed(2)}%`,
          top: `${((MY / H) * 100).toFixed(2)}%`,
          transform: "translate(calc(-100% + 10px), -50%)", // Punktmitte sitzt auf der Koordinate
          display: "flex",
          flexDirection: "row-reverse",
          alignItems: "center",
          gap: 8,
          whiteSpace: "nowrap",
        }}
      >
        <span
          className={animate ? s.mapPulse : undefined}
          style={{
            width: 20,
            height: 20,
            borderRadius: 999,
            background: "#10233c",
            border: "4px solid #fff",
            boxShadow: `0 0 0 4px ${ring}`,
            flex: "none",
          }}
        />
        {label && (
          <span
            className={animate ? s.mapFloat : undefined}
            style={{
              padding: "5px 10px",
              borderRadius: 999,
              background: "#fff",
              color: "#10233c",
              fontSize: 13,
              fontWeight: 600,
              boxShadow: "0 6px 16px -6px rgba(16,35,60,0.35)",
            }}
          >
            {label}
          </span>
        )}
      </span>
    </div>
  );
}
