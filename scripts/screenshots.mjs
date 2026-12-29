// Ganzseitige Screenshots über Chrome DevTools (ohne Zusatzpakete).
// Nutzung:
//   node scripts/screenshots.mjs <baseUrl> <outDir> <pfad>[@breite][#aktion] ...
// Beispiele:
//   node scripts/screenshots.mjs http://localhost:3100 relaunch/screenshots /@1440 /pricing@390 "/@1440#click:[aria-controls=tks-menu-features]"
// Aktionen: click:<css-selector> (klickt vor dem Screenshot), viewport (nur sichtbarer Bereich), scroll:<px>
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const [base, outDir, ...targets] = process.argv.slice(2);
if (!base || !outDir || targets.length === 0) {
  console.error("Nutzung: node scripts/screenshots.mjs <baseUrl> <outDir> <pfad>[@breite][#aktion] ...");
  process.exit(1);
}
await mkdir(outDir, { recursive: true });

const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  "--disable-gpu",
  "--hide-scrollbars",
  "--no-first-run",
  `--user-data-dir=/tmp/tks-shot-${port}`,
  "about:blank",
]);

let ws;
for (let i = 0; i < 50 && !ws; i++) {
  await new Promise((r) => setTimeout(r, 200));
  try {
    const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    const page = list.find((t) => t.type === "page");
    if (page) ws = new WebSocket(page.webSocketDebuggerUrl);
  } catch {}
}
await new Promise((r) => ws.addEventListener("open", r, { once: true }));

let id = 0;
const pending = new Map();
const listeners = [];
ws.addEventListener("message", (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  } else if (msg.method) listeners.forEach((l) => l(msg));
});
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const n = ++id;
    pending.set(n, resolve);
    ws.send(JSON.stringify({ id: n, method, params }));
  });
const waitFor = (method) => new Promise((r) => listeners.push((m) => m.method === method && r(m)));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await send("Page.enable");
await send("Runtime.enable");

for (const t of targets) {
  const [main, action = ""] = t.split("#");
  const [p, w = "1440"] = main.split("@");
  const width = Number(w);
  const mobile = width < 768;
  await send("Emulation.setDeviceMetricsOverride", { width, height: mobile ? 844 : 900, deviceScaleFactor: 1, mobile });
  // Cookie-Banner für Übersichtsbilder vorab schließen (nur notwendige), außer bei Aktion "cookie"
  const loaded = waitFor("Page.loadEventFired");
  await send("Page.navigate", { url: base + p });
  await loaded;
  if (!action.includes("cookie")) {
    await send("Runtime.evaluate", {
      expression: `localStorage.setItem("taskey-cookie-consent", JSON.stringify({necessary:true,functional:false,analytics:false,marketing:false,external:false,version:2})); localStorage.setItem("taskey-cookie-consent-date", new Date().toISOString());`,
    });
    const again = waitFor("Page.loadEventFired");
    await send("Page.reload");
    await again;
  }
  await sleep(900);
  let viewportOnly = false;
  for (const a of action.split(";").filter(Boolean)) {
    if (a.startsWith("click:")) {
      const sel = a.slice(6);
      await send("Runtime.evaluate", { expression: `document.querySelector(${JSON.stringify(sel)})?.click()` });
      await sleep(900);
    } else if (a.startsWith("scroll:")) {
      await send("Runtime.evaluate", { expression: `window.scrollTo(0, ${Number(a.slice(7))})` });
      await sleep(900);
    } else if (a === "viewport") viewportOnly = true;
  }
  // Alles einmal durchscrollen, damit Scroll-Einblendungen auslösen, dann zurück
  if (!viewportOnly) {
    await send("Runtime.evaluate", {
      expression: `(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}window.scrollTo(0,0);})()`,
      awaitPromise: true,
    });
    await sleep(1000);
  }
  const { result } = await send("Page.getLayoutMetrics");
  const scrollY = viewportOnly
    ? (await send("Runtime.evaluate", { expression: "window.scrollY", returnByValue: true })).result.result.value
    : 0;
  const height = viewportOnly ? (mobile ? 844 : 900) : Math.ceil(result.cssContentSize.height);
  const shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { x: 0, y: scrollY, width, height, scale: 1 },
  });
  const name = `${(p.replace(/^\//, "").replace(/\//g, "_") || "home")}-${width}${action ? "-" + action.replace(/[^a-z0-9]+/gi, "_").slice(0, 40) : ""}.png`;
  await writeFile(path.join(outDir, name), Buffer.from(shot.result.data, "base64"));
  console.log(path.join(outDir, name), `${width}x${height}`);
}

ws.close();
chrome.kill();
