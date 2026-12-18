// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Static output: Vercel serves the built HTML from its CDN, no adapter needed.
export default defineConfig({
  // Canonical links, share images and the sitemap all use this domain.
  site: "https://www.joseramirez.dev",
  output: "static",
  integrations: [sitemap()],
});
