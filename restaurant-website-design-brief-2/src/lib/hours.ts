import { HOURS, type DayHours } from "@/data/restaurant";
import { DAYS_FA } from "@/data/menu.fa";
import { intlOf, num, type Locale } from "@/i18n/config";

const MINUTES = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + (m || 0);
};

/** Persian reads naturally on a 24-hour clock; English keeps 12-hour + AM/PM. */
export const formatClock = (hhmm: string, locale: Locale = "en") => {
  const [h, m] = hhmm.split(":").map(Number);
  if (locale === "fa") return num(h, "fa") + ":" + (m === 0 ? "۰۰" : String(m).padStart(2, "0").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]));
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
};

export const dayLabel = (day: DayHours, locale: Locale, short = false) => {
  if (locale === "fa") return DAYS_FA[day.day] ?? day.day;
  return short ? day.short : day.day;
};

export const formatPrice = (cents: number, locale: Locale = "en") => {
  const value = cents / 100;
  if (locale === "fa") {
    const amount = new Intl.NumberFormat(intlOf("fa"), {
      minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(value);
    return `${amount} دلار`;
  }
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;
};

/** Returns the hours entry for a given ISO date (YYYY-MM-DD, local). */
export const hoursForDate = (iso: string): DayHours | undefined => {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return undefined;
  return HOURS.find((h) => h.index === d.getDay());
};

/** 30-minute seating slots for a date, excluding the last hour (close). */
export const slotsForDate = (iso: string): string[] => {
  const entry = hoursForDate(iso);
  if (!entry || entry.closed) return [];
  const out: string[] = [];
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

export const toISODate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const todayISO = () => toISODate(new Date());

export const addDays = (iso: string, days: number) => {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + days);
  return toISODate(d);
};

export const prettyDate = (iso: string, locale: Locale = "en", opts?: Intl.DateTimeFormatOptions) => {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(
    intlOf(locale),
    opts ?? { weekday: "long", month: "long", day: "numeric" },
  );
};

/** First future date (including today) the restaurant is open. */
export const nextOpenDate = (fromISO = todayISO()): string => {
  for (let i = 0; i < 10; i += 1) {
    const iso = addDays(fromISO, i);
    const entry = hoursForDate(iso);
    if (entry && !entry.closed) return iso;
  }
  return fromISO;
};

export const isValidISODate = (iso: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(iso) && !Number.isNaN(new Date(`${iso}T12:00:00`).getTime());
