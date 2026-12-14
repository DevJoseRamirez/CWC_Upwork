// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Static output: Vercel serves the built HTML from its CDN, no adapter needed.
export default defineConfig({
  site: "https://convertwithclarity.com",
  output: "static",
  integrations: [sitemap()],
});
