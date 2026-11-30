"use client";

import { useEffect, useRef } from "react";

/* ==================================================================
   Pixel-Animation im Hero: eine Reihe Objekte (Gebäude) aus Pixeln.
   Eine Reinigungskraft läuft als heller Punkt die „Spur“ am Boden entlang,
   stempelt per NFC am Eingang ein (Ping), reinigt das Objekt Etage für Etage
   (flackernde, „staubige“ Fenster werden ruhig und hell), stempelt aus und
   läuft zum nächsten Objekt.
   - Läuft nur, solange der Hero sichtbar ist (IntersectionObserver).
   - Nach zwei Durchläufen bleibt ein ruhiges Standbild stehen (alles sauber).
   - Bei reduzierter Bewegung sofort das Standbild.
   ================================================================== */

const P = 10; // Rasterabstand in CSS-px
const S = 6; // Kantenlänge eines Pixels
const SPEED = 16; // Zellen pro Sekunde
const PING = 0.9; // Dauer eines NFC-Pings
const FLOOR = 0.17; // Sekunden pro Etage
const REDUST = 2.6; // Wieder-Verstauben am Zyklusanfang
const HOLD = 2.4; // alles sauber, bevor der Zyklus neu beginnt
const CYCLES = 2; // danach Standbild

type Roof = "flat" | "antenna" | "step";
const OBJEKTE: { w: number; h: number; roof: Roof }[] = [
  { w: 17, h: 20, roof: "flat" }, // Schule
  { w: 10, h: 47, roof: "antenna" }, // Büroturm
  { w: 14, h: 32, roof: "step" }, // Klinik
  { w: 9, h: 39, roof: "flat" }, // Wohnblock
];

type Cell = { c: number; r: number; kind: "wall" | "win" | "fill" | "beacon"; b: number; floor?: number };
type Building = {
  x: number;
  w: number;
  h: number;
  door: number;
  floors: number;
  checkIn: number;
  cleanStart: number;
  cleanEnd: number;
  checkOut: number;
};
type Layout = {
  cells: Cell[];
  buildings: Building[];
  legs: { t0: number; t1: number; from: number; to: number }[];
  cycle: number;
  ground: number;
  track: number[];
  sky: { c: number; r: number; ph: number }[];
  startC: number;
  endC: number;
};

function hash(a: number, b: number) {
  let h = (a * 374761393 + b * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function layout(W: number, H: number): Layout {
  const narrow = W < 1024;
  const right = narrow ? 24 : 48;
  const left = narrow ? 24 : Math.max(W * 0.56, W - 720);
  const c0 = Math.ceil(left / P);
  const c1 = Math.floor((W - right) / P);
  const ground = Math.floor((H - (narrow ? 150 : 120)) / P);
  const top = Math.ceil((narrow ? 40 : 60) / P);

  const gap = 3;
  const need = OBJEKTE.reduce((s, o) => s + o.w, 0) + gap * (OBJEKTE.length - 1) + 4;
  const fx = Math.min(1, (c1 - c0) / need);
  const fy = Math.min(1, (ground - top - 5) / Math.max(...OBJEKTE.map((o) => o.h)));

  const cells: Cell[] = [];
  const buildings: Building[] = [];
  let x = c0 + 4;
  OBJEKTE.forEach((o, i) => {
    const w = Math.max(5, Math.round(o.w * fx));
    const h = Math.max(8, Math.round(o.h * fy));
    const door = x + Math.floor(w / 2) - 1;
    buildings.push({ x, w, h, door, floors: Math.floor((h - 2) / 3), checkIn: 0, cleanStart: 0, cleanEnd: 0, checkOut: 0 });
    for (let bx = 0; bx < w; bx++) {
      for (let by = 0; by < h; by++) {
        const c = x + bx;
        const r = ground - 1 - by;
        const edge = bx === 0 || bx === w - 1 || by === h - 1;
        const inDoor = by < 3 && (c === door || c === door + 1);
        if (inDoor) {
          if (by === 2) cells.push({ c, r, kind: "wall", b: i });
          continue;
        }
        if (edge) {
          cells.push({ c, r, kind: "wall", b: i });
          continue;
        }
        const wx = (bx - 1) % 3;
        const wy = (by - 1) % 3;
        if (by >= 1 && wx < 2 && wy < 2) cells.push({ c, r, kind: "win", b: i, floor: Math.floor((by - 1) / 3) });
        else if ((bx + by) % 2 === 0) cells.push({ c, r, kind: "fill", b: i });
      }
    }
    const roofR = ground - 1 - h;
    if (o.roof === "antenna") {
      const mid = x + Math.floor(w / 2);
      for (let k = 0; k < 5; k++) cells.push({ c: mid, r: roofR - k, kind: "wall", b: i });
      cells.push({ c: mid, r: roofR - 5, kind: "beacon", b: i });
    } else if (o.roof === "step") {
      for (let bx = 2; bx < w - 2; bx++) cells.push({ c: x + bx, r: roofR, kind: "wall", b: i });
      for (let bx = 4; bx < w - 4; bx++) cells.push({ c: x + bx, r: roofR - 1, kind: "wall", b: i });
    }
    x += w + gap;
  });

  const startC = c0 - 2;
  const endC = c1 + 2;
  let t = REDUST;
  let pos = startC;
  const legs: Layout["legs"] = [];
  for (const b of buildings) {
    const d = b.door + 0.5;
    legs.push({ t0: t, t1: t + Math.abs(d - pos) / SPEED, from: pos, to: d });
    t += Math.abs(d - pos) / SPEED;
    b.checkIn = t;
    b.cleanStart = t + PING * 0.6;
    b.cleanEnd = b.cleanStart + b.floors * FLOOR;
    b.checkOut = b.cleanEnd + 0.15;
    t = b.checkOut + PING * 0.5;
    pos = d;
  }
  legs.push({ t0: t, t1: t + Math.abs(endC - pos) / SPEED, from: pos, to: endC });
  t += Math.abs(endC - pos) / SPEED;
  const cycle = t + HOLD;

  const track: number[] = [];
  for (let c = startC + 2; c <= endC - 2; c++) track.push(c);
  const sky: Layout["sky"] = [];
  for (let c = c0; c <= c1; c++) {
    for (let r = top; r < ground - 2; r++) {
      if (hash(c, r) < 0.035) sky.push({ c, r, ph: hash(r, c) * 6.28 });
    }
  }
  return { cells, buildings, legs, cycle, ground, track, sky, startC, endC };
}

function walkerAt(L: Layout, tc: number) {
  for (const g of L.legs) {
    if (tc >= g.t0 && tc <= g.t1) return g.from + ((g.to - g.from) * (tc - g.t0)) / (g.t1 - g.t0 || 1);
  }
  for (const b of L.buildings) {
    if (tc >= b.checkIn && tc <= b.checkOut + PING * 0.5) return b.door + 0.5;
  }
  return null;
}

function draw(ctx: CanvasRenderingContext2D, L: Layout, tc: number, now: number) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillStyle = "#fff";
  const off = (P - S) / 2;
  const px = (c: number, r: number, a: number) => {
    if (a <= 0.01) return;
    ctx.globalAlpha = Math.min(1, a);
    ctx.fillRect(c * P + off, r * P + off, S, S);
  };

  for (const s of L.sky) px(s.c, s.r, 0.07 + 0.07 * Math.sin(now * 0.8 + s.ph));

  const w = walkerAt(L, tc);
  const reached = w ?? (tc > REDUST ? L.endC : L.startC);
  const fade = tc < REDUST ? 1 - tc / REDUST : 1;
  for (const c of L.track) {
    const walked = tc < REDUST ? 1 : c <= reached ? 1 : 0;
    const base = c % 2 === 0 ? 0.16 : 0;
    px(c, L.ground + 1, Math.max(base, walked * 0.42 * fade));
  }

  for (const cell of L.cells) {
    const b = L.buildings[cell.b];
    if (cell.kind === "wall") px(cell.c, cell.r, 0.34);
    else if (cell.kind === "fill") px(cell.c, cell.r, 0.1);
    else if (cell.kind === "beacon") px(cell.c, cell.r, 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(now * 3)));
    else {
      const rnd = hash(cell.c, cell.r);
      const cleanAt = b.cleanStart + ((cell.floor ?? 0) + 0.3 + rnd * 0.5) * FLOOR;
      const dustAt = rnd * (REDUST - 0.4) + 0.2;
      const clean = tc >= cleanAt || tc < dustAt;
      if (clean) {
        const since = tc - cleanAt;
        const flash = since >= 0 && since < 0.5 ? (1 - since / 0.5) * 0.3 : 0;
        px(cell.c, cell.r, 0.66 + 0.06 * Math.sin(now * 1.3 + rnd * 9) + flash);
      } else {
        const n = hash(cell.c * 7 + Math.floor(now * 2.5 + rnd * 5), cell.r);
        px(cell.c, cell.r, 0.07 + n * 0.2);
      }
    }
  }

  for (const b of L.buildings) {
    for (const t0 of [b.checkIn, b.checkOut]) {
      const p = (tc - t0) / PING;
      if (p < 0 || p > 1) continue;
      const cx = b.door + 0.5;
      const cy = L.ground - 1.5;
      const rad = 1.5 + p * 7;
      const a = (1 - p) * 0.85;
      for (let c = Math.floor(cx - rad - 1); c <= cx + rad + 1; c++) {
        for (let r = Math.floor(cy - rad - 1); r <= L.ground + 1; r++) {
          const d = Math.hypot(c + 0.5 - cx, r + 0.5 - cy);
          if (Math.abs(d - rad) < 0.55) px(c, r, a);
        }
      }
    }
  }

  if (w !== null) {
    const c = Math.floor(w);
    const atDoor = L.buildings.some((b) => tc >= b.checkIn && tc <= b.checkOut + PING * 0.5);
    if (atDoor) {
      px(c, L.ground - 1, 0.75 + 0.25 * Math.sin(now * 8));
      px(c + 1, L.ground - 1, 0.75 + 0.25 * Math.sin(now * 8));
    } else {
      for (let k = 0; k < 5; k++) px(c - k, L.ground + 1, 1 - k * 0.2);
      px(c, L.ground, 0.9);
    }
  }
  ctx.globalAlpha = 1;
}

export default function HeroPixels({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let L: Layout | null = null;
    let raf = 0;
    let visible = true;
    // Startet beim sauberen Standbild und verstaubt dann langsam (tc = 0); zählt nur, wenn sichtbar
    let elapsed = -REDUST;
    let last = 0;

    const size = () => {
      const r = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      L = layout(r.width, r.height);
    };

    // Standbild: alles gereinigt, ruhig
    const still = () => L && draw(ctx, L, L.cycle - HOLD / 2, 0);

    const frame = (ms: number) => {
      if (!L) return;
      const now = ms / 1000;
      elapsed += last ? now - last : 0;
      last = now;
      if (elapsed + REDUST >= L.cycle * CYCLES - HOLD / 2) {
        raf = 0;
        return still();
      }
      draw(ctx, L, (elapsed + REDUST) % L.cycle, now);
      raf = visible && !reduce.matches ? requestAnimationFrame(frame) : 0;
      if (!raf) last = 0;
    };

    const start = () => {
      if (reduce.matches) return still();
      if (L && elapsed + REDUST >= L.cycle * CYCLES - HOLD / 2) return still();
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    // Ausgeblendet (Tablet/Handy): gar nicht erst zeichnen
    if (canvas.offsetParent === null) return;
    size();
    still();
    // Erst starten, wenn der Browser Luft hat (LCP ist die Überschrift, nicht das Canvas)
    const w = window as Window & typeof globalThis;
    const hasIdle = typeof w.requestIdleCallback === "function";
    const idle = hasIdle ? w.requestIdleCallback(start, { timeout: 1200 }) : w.setTimeout(start, 300);

    const ro = new ResizeObserver(() => {
      size();
      if (!raf) still();
    });
    ro.observe(parent);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    const onReduce = () => (reduce.matches ? still() : start());
    reduce.addEventListener("change", onReduce);

    return () => {
      if (hasIdle) w.cancelIdleCallback(idle);
      else w.clearTimeout(idle);
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      reduce.removeEventListener("change", onReduce);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
