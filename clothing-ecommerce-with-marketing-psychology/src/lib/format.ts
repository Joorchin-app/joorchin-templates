export const CURRENCY = "USD";

/** $620 / $74.50 — drops decimals only when the price is whole. */
export function money(cents: number, forceCents = false): string {
  const value = cents / 100;
  const whole = Number.isInteger(value) && !forceCents;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(value);
}

export function pct(off: number): string {
  return `${Math.round(off * 100)}%`;
}

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function timeAgo(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const mins = Math.max(1, Math.round((Date.now() - d.getTime()) / 60000));
  if (mins < 60) return `${mins} minute${mins === 1 ? "" : "s"} ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

export function etaRange(days = 4): string {
  const start = new Date(Date.now() + days * 864e5);
  const end = new Date(Date.now() + (days + 2) * 864e5);
  const f = (d: Date) =>
    d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  return `${f(start)} – ${f(end)}`;
}
