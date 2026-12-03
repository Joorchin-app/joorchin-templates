const CURRENCY = "USD";
function money(cents, forceCents = false) {
  const value = cents / 100;
  const whole = Number.isInteger(value) && !forceCents;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2
  }).format(value);
}
function pct(off) {
  return `${Math.round(off * 100)}%`;
}
function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}
function timeAgo(date) {
  const d = typeof date === "string" ? new Date(date) : date;
  const mins = Math.max(1, Math.round((Date.now() - d.getTime()) / 6e4));
  if (mins < 60) return `${mins} minute${mins === 1 ? "" : "s"} ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}
function etaRange(days = 4) {
  const start = new Date(Date.now() + days * 864e5);
  const end = new Date(Date.now() + (days + 2) * 864e5);
  const f = (d) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  return `${f(start)} \u2013 ${f(end)}`;
}
export {
  CURRENCY,
  cn,
  etaRange,
  money,
  pct,
  timeAgo
};
