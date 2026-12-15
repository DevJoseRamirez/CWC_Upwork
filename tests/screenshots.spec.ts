import { test, expect } from "@playwright/test";

/**
 * Screenshot check: full-page captures at the three review widths.
 * Output: screenshots/<width>.png (git-ignored). Look at every one before calling a change done.
 * Run: npm run screenshots   (or BASE_URL=https://<preview-url> npm run screenshots)
 */
const viewports = [
  { name: "small-mobile", width: 360, height: 740 },
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
];

for (const vp of viewports) {
  test(`${vp.name} ${vp.width}px`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    // No horizontal scroll at any width.
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow, "page should not scroll horizontally").toBeLessThanOrEqual(
      0,
    );

    await page.screenshot({
      path: `screenshots/${vp.width}.png`,
      fullPage: true,
    });
  });
}
