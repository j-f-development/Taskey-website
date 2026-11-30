// Gibt alle URLs aus app/sitemap.ts sortiert aus (ohne Build).
// Nutzung: node scripts/sitemap-urls.mjs > relaunch/sitemap-urls-after.txt
import { createJiti } from "jiti";
import path from "node:path";

const root = process.cwd();
const jiti = createJiti(import.meta.url, { alias: { "@": root }, interopDefault: true });
const mod = await jiti.import(path.join(root, "app/sitemap.ts"));
const sitemap = mod.default ?? mod;
console.log(sitemap().map((e) => e.url).sort().join("\n"));
