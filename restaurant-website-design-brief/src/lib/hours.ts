import { HOURS, hoursForDayIndex, type DayHours } from "@/data/restaurant";

export const MINUTES = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + (m || 0);
};

/** Hours entry for an ISO date (YYYY-MM-DD). */
export const hoursForDate = (iso: string): DayHours | undefined => {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return undefined;
  return hoursForDayIndex(d.getDay());
};

/** 30-minute seating slots for a date, excluding the final hour before close. */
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

/** First date (today onward) the restaurant is open. */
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

export { HOURS };
