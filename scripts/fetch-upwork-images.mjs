// Downloads the full-size page screenshots, crops the top of each page and saves them as webp.
//   node scripts/fetch-upwork-images.mjs           writes to .upwork-preview/ so you can compare first
//   node scripts/fetch-upwork-images.mjs --apply   replaces the files in public/upwork/
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const BASE = process.env.UPWORK_IMG_BASE ?? "https://cdn.shopify.com/s/files/1/0716/4624/9013/files/";
const OUT = process.argv.includes("--apply") ? "public/upwork" : ".upwork-preview";

// [file in public/upwork, original, output width, output height, share of the width to trim off the top and off each side]
const IMAGES = [
  ["ollie-toothpaste", "toothpaste-pdp-min.png", 1200, 1500],
  ["ollie-sensitive", "dual-action-formula-min.png", 1200, 1500],
  ["ollie-kids-page", "ollie-kids-toothpaste-min.png", 1200, 1500, 0.117, 0.015], // trims a leftover banner from another brand
  ["ollie-whitening", "enzy-strips-pdp-min.png", 1200, 1500],
  ["ollie-mouthwash", "mouthwash-pdp-min.png", 1200, 1500],
  ["anvanda-home", "anvanda-home-min.png", 1200, 1500],
  ["anvanda-pdp", "anvanda-pdp-min.png", 1200, 1500],
  ["simply-home", "simplyhomemin.png", 1200, 1500],
  ["simply-bundle", "blocker-serum-bundle-offer-min.png", 1200, 1500],
  ["simply-serum", "serumpdpmini.png", 1200, 1500],
  ["simply-7signs", "7-signs-your-hair-loss-min.png", 1200, 1500],
  ["simply-product", "blocker-pdp-min.png", 1600, 1189],
  ["yoyo-home", "yoyo-home-min.png", 1200, 1500],
  ["brio-pdp", "briopdpmin.png", 1200, 1500],
  ["enrichd-pdp", "enrich-pdp-min.png", 1200, 1500],
];

await mkdir(OUT, { recursive: true });
let failed = 0;
for (const [name, file, w, h, trimTop = 0, trimSide = 0] of IMAGES) {
  try {
    const res = await fetch(BASE + file);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const input = Buffer.from(await res.arrayBuffer());
    const meta = await sharp(input, { limitInputPixels: false }).metadata();
    const left = Math.round(meta.width * trimSide);
    const top = Math.round(meta.width * trimTop);
    const width = meta.width - left * 2;
    const height = Math.min(Math.round((width * h) / w), meta.height - top);
    const outWidth = Math.min(w, width); // never enlarge
    await sharp(input, { limitInputPixels: false })
      .extract({ left, top, width, height })
      .resize({ width: outWidth })
      .flatten({ background: "#ffffff" })
      .webp({ quality: 82 })
      .toFile(path.join(OUT, `${name}.webp`));
    console.log(`ok    ${name}.webp  ${outWidth}px wide, from ${meta.width}x${meta.height}`);
  } catch (err) {
    failed++;
    console.log(`FAIL  ${name}  ${file}  ${err.message}`);
  }
}
console.log(`\n${IMAGES.length - failed} of ${IMAGES.length} saved to ${OUT}`);
if (failed) process.exit(1);
