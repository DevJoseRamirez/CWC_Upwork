# Convert With Clarity: 60-Day Email Engine landing page

## Purpose

One long-form landing page at `/` that hosts a VSL and drives **booked calls** (`#book`). Every section exists
to move the reader toward "Book a call".

## References

- `__reference/landing-mockup (2).html` (latest): the visual design (git-ignored). Match layout, spacing, colours, type and
  section order. Its inline styles are for the mockup only; the site rebuilds them cleanly.
- Copy currently comes from the mockup. If a `content.md` is added, it becomes the source of truth for copy and
  the calculator spec. If it and the mockup disagree on copy, ask.

## Stack

- **Astro** (static output), deployed on **Vercel Pro**. No adapter. `@astrojs/sitemap`, `@vercel/analytics`,
  `@vercel/speed-insights` (mounted in `src/layouts/Base.astro`).
- Node 24 is a project-local devDependency (`node` package): always run things via `npm run …` / `npx`, not a
  bare `node`, since the system Node is 20 and Astro needs ≥ 22.23.4.
- Global tokens + base styles: `src/styles/global.css`. Everything else: component-scoped `<style>`.
- **Font: Inter only**, self-hosted via `@fontsource-variable/inter`. No Google Fonts link.
- No UI libraries, no CSS frameworks, no animation libraries.

## Structure

```
src/components/ui/        Button, Eyebrow, SectionHeading, Card, ImageSlot, EmbedSlot, StatCard, CheckItem, FaqItem
src/components/sections/  one component per section, composed in src/pages/index.astro
src/lib/calculator.ts     calculator maths + copy (used at build time and in the browser)
src/scripts/motion.ts     reveal-on-scroll + count-up
src/assets/               images (use <ImageSlot src={import}> → astro:assets <Image>)
```

## Design tokens (see `global.css`)

| Role               | Value                                                                                                 |
| ------------------ | ----------------------------------------------------------------------------------------------------- |
| Dark bg / surface  | `#0E1013` / `#14171B`, border `#23272E`, footer `#0A0C0E`                                             |
| Light bg / surface | `#F4F2EE` / `#FFFFFF`, border `#DDD9D2`                                                               |
| Text on dark       | ink `#F5F5F2`, body `#C9D0D5`, muted `#7A838B` / `#9AA3AB`                                            |
| Text on light      | ink `#14181D`, body `#4A5568`, muted `#5E666E` (AA)                                                   |
| Accent on dark     | buttons `#E0321F`, headline highlight `#E51A12` (deep red, large text only), eyebrows/links `#FF6B57` |
| Accent on light    | `#C62D1E`                                                                                             |
| Red glow           | radial-gradient `#3A0F0B` / `#2A0D0A` → `#0E1013`                                                     |
| Radius             | cards 18–24px, buttons 999px                                                                          |
| Container          | max 1200px, 32px side padding (20px mobile)                                                           |

Sections set a tone with `.tone-dark` / `.tone-light`; components read the semantic `--c-*` variables, so the
same component works on both. Mockup-only greys that fail WCAG AA (e.g. `#5E666E` on dark, `#7A838B` on light)
are swapped for the nearest passing token.

## Rules

- **Breakpoint 860px.** At ≤ 860px: two-column layouts stack, sticky elements become static, nav links hide
  (the "Book a call" button stays), and a pinned "Book a call" bar shows at the bottom of the screen. Hero stats,
  timeline and email designs stay **2 per row**, logos 3 per row, client videos become a swipeable row (as in the
  mockup). Sections use 72px vertical padding on phones, 112px on desktop. CSS is mobile-first (`min-width: 861px`).
- Gradients/glows only where the mockup has them (hero, statement, book, timeline and category cards).
- **Minimal JS.** Only the calculator and motion scripts. Content must be fully visible without JS.
- **Motion:** subtle, CSS + IntersectionObserver, once only. All motion off under `prefers-reduced-motion`.
- Accessible: one `h1`, semantic headings, labelled forms, WCAG AA contrast, 44px minimum tap targets.
- Placeholder copy in brackets (`[Founder story]`, `[Free resource title]`, `[Contact email]`, `$[XX,XXX]`) stays
  exactly as written until real copy is supplied.
- Grey boxes (Logo, VSL video, Email design, Klaviyo screenshot, Client video, Founder photo, Cover) are
  `ImageSlot`s; VSL and booking calendar are `EmbedSlot`s (`embed` prop, provider TBD).
- There are currently no forms on the page (the mockup removed them). The old validation + TODO submit handler is
  in git history (`src/lib/forms.ts`, commit c53c183) if forms come back.

## Definition of done

1. `npm run build`, `npm run check` and `npm run format:check` pass.
2. `npm run screenshots` writes full-page shots at 390, 768 and 1440px to `screenshots/` and fails on horizontal
   overflow. Look at them and compare against the mockup before calling a change done.

## Deploys

- Preview only: `vercel deploy`, or push a non-`main` branch. **Pushing `main` deploys to production.**
- **Never** run `vercel deploy --prod` or push `main` without explicit sign-off.
