import { HOURS } from "@/site/data/restaurant";
import { DAYS_FA } from "@/site/data/menu.fa";
import { intlOf, num } from "@/site/i18n/config";
const MINUTES = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + (m || 0);
};
const formatClock = (hhmm, locale = "en") => {
  const [h, m] = hhmm.split(":").map(Number);
  if (locale === "fa") return num(h, "fa") + ":" + (m === 0 ? "\u06F0\u06F0" : String(m).padStart(2, "0").replace(/\d/g, (d) => "\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9"[Number(d)]));
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
};
const dayLabel = (day, locale, short = false) => {
  if (locale === "fa") return DAYS_FA[day.day] ?? day.day;
  return short ? day.short : day.day;
};
const formatPrice = (cents, locale = "en") => {
  const value = cents / 100;
  if (locale === "fa") {
    const amount = new Intl.NumberFormat(intlOf("fa"), {
      minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
      maximumFractionDigits: 2
    }).format(value);
    return `${amount} \u062F\u0644\u0627\u0631`;
  }
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;
};
const hoursForDate = (iso) => {
  const d = /* @__PURE__ */ new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return void 0;
  return HOURS.find((h) => h.index === d.getDay());
};
const slotsForDate = (iso) => {
  const entry = hoursForDate(iso);
  if (!entry || entry.closed) return [];
  const out = [];
  for (const seg of entry.segments) {
    const start = MINUTES(seg.open);
    const lastSeating = MINUTES(seg.close) - 60;
    for (let t = start; t <= lastSeating; t += 30) {
      const h = Math.floor(t / 60);
      const m = t % 60;
      out.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    }
  }
  return out;
};
const toISODate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const todayISO = () => toISODate(/* @__PURE__ */ new Date());
const addDays = (iso, days) => {
  const d = /* @__PURE__ */ new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + days);
  return toISODate(d);
};
const prettyDate = (iso, locale = "en", opts) => {
  const d = /* @__PURE__ */ new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(
    intlOf(locale),
    opts ?? { weekday: "long", month: "long", day: "numeric" }
  );
};
const nextOpenDate = (fromISO = todayISO()) => {
  for (let i = 0; i < 10; i += 1) {
    const iso = addDays(fromISO, i);
    const entry = hoursForDate(iso);
    if (entry && !entry.closed) return iso;
  }
  return fromISO;
};
const isValidISODate = (iso) => /^\d{4}-\d{2}-\d{2}$/.test(iso) && !Number.isNaN((/* @__PURE__ */ new Date(`${iso}T12:00:00`)).getTime());
export {
  addDays,
  dayLabel,
  formatClock,
  formatPrice,
  hoursForDate,
  isValidISODate,
  nextOpenDate,
  prettyDate,
  slotsForDate,
  toISODate,
  todayISO
};
