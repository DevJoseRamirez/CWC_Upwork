// Share images (1200×630) for link previews, written to public/og.
// Run: npx node scripts/make-og-images.mjs
import { mkdir, readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const cards = {
  home: [
    "Shopify pages and Klaviyo email",
    "More revenue from the traffic and customers <i>you already have</i>",
  ],
  "estates-liquor": [
    "Case study: Estates Liquor",
    "From a store redesign to <i>+132% email revenue</i>",
  ],
  "simply-revival": [
    "Case study: Simply Revival",
    "Sales up <i>36%</i> in one month",
  ],
  ollie: ["Case study: Ollie", "Five products, <i>five landing pages</i>"],
  anvanda: [
    "Case study: Anvanda",
    "Homepage, product page and landing pages <i>rebuilt</i>",
  ],
};

const font = (await readFile("public/upwork/inter.woff2")).toString("base64");
await mkdir("public/og", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, [label, headline]] of Object.entries(cards)) {
  await page.setContent(`<style>
    @font-face{font-family:Inter;font-weight:100 900;src:url(data:font/woff2;base64,${font})}
    body{margin:0;box-sizing:border-box;width:1200px;height:630px;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between;font-family:Inter;color:#F5F5F2;background:radial-gradient(900px 600px at 85% 110%,#0F4A0A,transparent),#0E1013}
    p{margin:0;font-size:30px;font-weight:600;color:#45D64A}
    h1{margin:0;font-size:80px;line-height:1.08;font-weight:800;letter-spacing:-.04em}
    i{font-style:normal;color:#45D64A}
    footer{display:flex;justify-content:space-between;font-size:28px;font-weight:600}
    span{font-weight:400;color:#E6EAEC}
  </style><p>${label}</p><h1>${headline}</h1><footer>Jose Ramirez<span>Top Rated on Upwork · 100% Job Success</span></footer>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${name}.png` });
}
await browser.close();
