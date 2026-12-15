/**
 * Scroll motion. Everything here is progressive enhancement: content is visible
 * without JS, and nothing runs under prefers-reduced-motion.
 *  - .reveal          fade up once on enter; children of [data-reveal-group] stagger ~60ms
 *  - [data-count]     numbers count up on first view
 */
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initReveal() {
  const items = document.querySelectorAll<HTMLElement>(".reveal");
  document
    .querySelectorAll<HTMLElement>("[data-reveal-group]")
    .forEach((group) => {
      group
        .querySelectorAll<HTMLElement>(":scope > .reveal")
        .forEach((el, i) => el.style.setProperty("--i", String(i)));
    });
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
}

function animateCount(el: HTMLElement) {
  const final = el.dataset.countFinal ?? el.textContent ?? "";
  // Every number in the string, e.g. "17.7→26.7%" → [17.7, 26.7]
  const parts = final.split(/(\d[\d,]*(?:\.\d+)?)/);
  const nums = parts.map((p, i) =>
    i % 2 === 1
      ? {
          value: parseFloat(p.replace(/,/g, "")),
          decimals: (p.split(".")[1] ?? "").length,
          commas: p.includes(","),
        }
      : null,
  );
  const duration = 1200;
  const start = performance.now();
  const ease = (t: number) => 1 - Math.pow(1 - t, 3);

  const frame = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    el.textContent = parts
      .map((p, i) => {
        const n = nums[i];
        if (!n) return p;
        const v = n.value * ease(t);
        return n.commas
          ? v.toLocaleString("en-US", {
              minimumFractionDigits: n.decimals,
              maximumFractionDigits: n.decimals,
            })
          : v.toFixed(n.decimals);
      })
      .join("");
    if (t < 1) requestAnimationFrame(frame);
    else el.textContent = final;
  };
  requestAnimationFrame(frame);
}

function initCountUp() {
  const els = document.querySelectorAll<HTMLElement>("[data-count]");
  if (reduce || !("IntersectionObserver" in window)) return;
  // Start from zero (same format) so the final value never flashes before counting.
  els.forEach((el) => {
    el.dataset.countFinal = el.textContent ?? "";
    el.textContent = el.dataset.countFinal.replace(
      /\d[\d,]*(?:\.(\d+))?/g,
      (_m, dec?: string) => (dec ? (0).toFixed(dec.length) : "0"),
    );
  });
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        animateCount(entry.target as HTMLElement);
        io.unobserve(entry.target);
      }
    },
    { threshold: 0.4 },
  );
  els.forEach((el) => io.observe(el));
}

initReveal();
initCountUp();
