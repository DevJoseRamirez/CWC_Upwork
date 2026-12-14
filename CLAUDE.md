# Convert With Clarity — 60-Day Email Engine landing page

## Purpose

One long-form landing page that hosts a VSL and drives **booked calls**. Every section exists to move the
reader toward "Book a call". Nothing else ships on this site without a reason tied to that goal.

## Stack

- **Astro** (static output, `output: "static"`), deployed on **Vercel Pro**. No adapter needed.
- Plain `.astro` components + scoped `<style>`; global tokens in `src/styles/global.css`.
- Node ≥ 22.23.4 (`.nvmrc`). Domain `convertwithclarity.com` is connected later; `site` in `astro.config.mjs` is already set to it.
- Vercel Web Analytics + Speed Insights are mounted in `src/layouts/Base.astro`.

## Rules

- **Mobile-first.** Write base styles for 390px, then layer `min-width` media queries (768px, 1024px+).
- **Fast, minimal JS.** Zero JS by default. The only expected client JS: the calculator (small inline
  `<script>`), and lazily loaded VSL / booking embeds. No framework islands unless discussed first.
- **No UI libraries** (no Tailwind, Bootstrap, component kits, icon fonts, animation libs).
- **Font: Inter only**, for headings and body, self-hosted via `@fontsource-variable/inter`. No other families.
- **Colours: tokens only.** Never hard-code a colour that isn't one of these:

  | Token            | Hex       | Use                             |
  | ---------------- | --------- | ------------------------------- |
  | `--color-bg`     | `#FBFBF8` | Page background                 |
  | `--color-bg-alt` | `#EEF1F3` | Alternate section background    |
  | `--color-ink`    | `#14181D` | Headings, strong text           |
  | `--color-text`   | `#4A5568` | Body text                       |
  | `--color-accent` | `#C62D1E` | CTAs, eyebrows, focus, emphasis |
  | `--color-rule`   | `#CDD3D8` | Dividers, borders               |

  (White text on the accent button and a darker accent hover are the only derived values.)

- **Clean and legible:** no gradients, no decorative curves/blobs/waves, no busy or textured backgrounds,
  no shadows used as decoration. Separate sections with whitespace, `--color-bg-alt`, and 1px rules.
- Accessible by default: semantic landmarks, one `h1`, labelled sections, visible focus, AA contrast,
  respect `prefers-reduced-motion`.

## Section order (`src/pages/index.astro`)

Components live in `src/components/sections/`.

1. Header — logo, nav, "Book a call" button (`Header.astro`)
2. Hero — headline, subline, VSL embed, Book a call CTA (`Hero.astro`)
3. Stats bar — 3–4 key numbers (`StatsBar.astro`)
4. Problem (`Problem.astro`)
5. Benchmark — email should drive ~30% of revenue (`Benchmark.astro`)
6. Calculator — email revenue projector, interactive (`CalculatorSection.astro`)
7. Case study — results + Klaviyo screenshots (`CaseStudy.astro`)
8. How it works — Cohort-Triggered Email (`HowItWorks.astro`)
9. What you get (`WhatYouGet.astro`)
10. How the 60 days run (`Timeline.astro`)
11. Guarantee (`Guarantee.astro`)
12. Testimonials (`Testimonials.astro`)
13. Who we are (`WhoWeAre.astro`)
14. Flow Rebuild — smaller offer (`FlowRebuild.astro`)
15. FAQ (`Faq.astro`)
16. Final CTA / booking embed (`FinalCta.astro`, anchor `#book`)
17. Footer (`Footer.astro`)

All "Book a call" buttons link to `#book`.

## Placeholders still to fill

In `src/components/placeholders/`, each marked `PLACEHOLDER` at the top:

- `VslEmbed.astro` — VSL video player (16:9, click-to-load)
- `BookingEmbed.astro` — booking calendar (lazy-load its script)
- `Calculator.astro` — email revenue projector (plain form + small script)

The `.placeholder` class, the numbered eyebrows ("04 · Problem") and the placeholder copy are scaffold-only:
remove them as real content lands.

## Definition of done

Before calling any change done:

1. `npm run build` passes, `npm run check` is clean, `npm run format:check` passes.
2. `npm run screenshots` — writes full-page shots at **390px, 768px and 1440px** to `screenshots/`
   (also fails on horizontal overflow). **Open and look at all three**; check spacing, wrapping, alignment,
   tap targets and that nothing breaks the rules above.

## Deploys

- Preview only: `vercel deploy` (or push a non-`main` branch once Git is connected).
- **Never** run `vercel deploy --prod` or promote to production without explicit sign-off.
