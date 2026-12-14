/**
 * Email revenue projector. Shared by the server render (default state, so the
 * numbers are right without JS) and the client script.
 *
 * Added in 60 days = (T − share) × monthly revenue × 2
 */
export const T = 0.3; // target email share of revenue
export const PROVEN = 1.32; // case-study growth: +132% in 60 days
export const MONTHS = 2;

export type CalcStatus =
  | "empty" // missing / invalid input
  | "proven" // required growth ≤ PROVEN
  | "stretch" // required growth > PROVEN
  | "zero" // share is 0%: no baseline to grow from
  | "at-target"; // share already ≥ 30%

export interface CalcResult {
  status: CalcStatus;
  revenue: number; // monthly store revenue
  share: number; // 0–1
  emailNow: number; // $/mo
  emailTarget: number; // $/mo at 30%
  monthlyLift: number; // $/mo
  added: number; // $ over 60 days
  growth: number; // required email growth to hit 30%, e.g. 0.5 = +50%
  barNow: number; // % of bar width (0–100)
  barGap: number; // % of bar width (0–100)
}

export const presets = [
  { label: "$500K at 20%", revenue: 500_000, share: 20 },
  { label: "$400K at 17.5%", revenue: 400_000, share: 17.5 },
  { label: "$1M at 25%", revenue: 1_000_000, share: 25 },
  { label: "Case study store", revenue: 75_000, share: 17.7 },
] as const;

/** "$500,000" | "500k" | "1.2M" | "500000" → 500000. NaN if unreadable. */
export function parseMoney(raw: string): number {
  const s = raw
    .trim()
    .toLowerCase()
    .replace(/[$,\s]/g, "");
  const m = s.match(/^(\d+(?:\.\d+)?)([km])?$/);
  if (!m) return NaN;
  const n = parseFloat(m[1]);
  return m[2] === "k" ? n * 1_000 : m[2] === "m" ? n * 1_000_000 : n;
}

/** "20%" | "20" | "17.5 %" → 20. NaN if unreadable. */
export function parsePercent(raw: string): number {
  const s = raw.trim().replace(/[%\s]/g, "");
  if (!/^\d+(?:\.\d+)?$/.test(s)) return NaN;
  return parseFloat(s);
}

export const fmtMoney = (n: number) =>
  "$" + Math.round(n).toLocaleString("en-US", { maximumFractionDigits: 0 });

export const fmtPercent = (n: number) => `${+n.toFixed(1)}%`;

/** revenue in $, sharePct in percent (20 = 20%). */
export function calculate(revenue: number, sharePct: number): CalcResult {
  const empty: CalcResult = {
    status: "empty",
    revenue: 0,
    share: 0,
    emailNow: 0,
    emailTarget: 0,
    monthlyLift: 0,
    added: 0,
    growth: 0,
    barNow: 0,
    barGap: 0,
  };
  if (!Number.isFinite(revenue) || revenue <= 0) return empty;
  if (!Number.isFinite(sharePct) || sharePct < 0 || sharePct > 100)
    return empty;

  const share = sharePct / 100;
  const emailNow = share * revenue;
  const emailTarget = T * revenue;
  const gap = Math.max(0, T - share);
  const monthlyLift = gap * revenue;
  const added = monthlyLift * MONTHS;
  const growth = share > 0 ? T / share - 1 : Infinity;

  let status: CalcStatus;
  if (share >= T) status = "at-target";
  else if (share === 0) status = "zero";
  else if (growth <= PROVEN + 1e-9) status = "proven";
  else status = "stretch";

  return {
    status,
    revenue,
    share,
    emailNow,
    emailTarget,
    monthlyLift,
    added,
    growth,
    barNow: Math.min(100, share * 100),
    barGap: gap * 100,
  };
}

/** Plain-language lines for the result card. `lead` is bold and coloured by status. */
export function describe(r: CalcResult): {
  detail: string;
  lead: string;
  status: string;
} {
  switch (r.status) {
    case "empty":
      return {
        detail:
          "Enter your monthly store revenue and email share to see your number.",
        lead: "",
        status: "",
      };
    case "at-target":
      return {
        detail: `Email is already at ${fmtPercent(r.share * 100)} of revenue, ${fmtMoney(r.emailNow)}/mo.`,
        lead: "You’re already at or above 30%.",
        status:
          "There’s no gap to close here. Book a call and we’ll look at what the next target should be.",
      };
    case "zero":
      return {
        detail: `Email from $0/mo to ${fmtMoney(r.emailTarget)}/mo.`,
        lead: "No email baseline yet.",
        status:
          "With no email revenue today there’s nothing to measure growth against. Start with the Flow Rebuild.",
      };
    case "proven":
      return {
        detail: `Email from ${fmtMoney(r.emailNow)}/mo to ${fmtMoney(r.emailTarget)}/mo, ${fmtMoney(r.monthlyLift)} more each month.`,
        lead: "Within what we’ve proven.",
        status: `Email grows ${Math.round(r.growth * 100)}% to reach 30%; our case study grew +132% in 60 days.`,
      };
    case "stretch":
      return {
        detail: `Email from ${fmtMoney(r.emailNow)}/mo to ${fmtMoney(r.emailTarget)}/mo, ${fmtMoney(r.monthlyLift)} more each month.`,
        lead: "More than we’ve proven.",
        status: `Email would need to grow ${Math.round(r.growth * 100)}% to reach 30%, beyond the +132% in our case study. We’ll agree a lower number on the call, or start with the Flow Rebuild.`,
      };
  }
}
