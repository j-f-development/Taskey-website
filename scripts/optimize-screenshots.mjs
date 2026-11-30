// Erzeugt aus public/screenshots/*.png verkleinerte WebP- und AVIF-Dateien in public/screenshots/web/.
// Nutzung: node scripts/optimize-screenshots.mjs
import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

const SRC = "public/screenshots";
const OUT = path.join(SRC, "web");
const WIDTH = 1600;

for (const file of (await readdir(SRC)).filter((f) => f.endsWith(".png"))) {
  const name = file.replace(/\.png$/, "");
  const img = sharp(path.join(SRC, file)).resize({ width: WIDTH, withoutEnlargement: true });
  await img.clone().webp({ quality: 82 }).toFile(path.join(OUT, `${name}.webp`));
  await img.clone().avif({ quality: 60 }).toFile(path.join(OUT, `${name}.avif`));
  console.log(name);
}
