import { DAYS, DAY_LONG, SESSIONS, TIME_SLOTS, type Day, type Session, type TimeSlot } from "@/data/content";

/** 360 -> "6:00 AM" */
export function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** Monday = 0 … Sunday = 6 */
function mondayIndex(date: Date): number {
  return (date.getDay() + 6) % 7;
}

export function todayDay(): Day {
  return DAYS[mondayIndex(new Date())];
}

/** Next date on which a class on `day` at `minutes` starts, strictly after `from`. */
export function nextOccurrence(day: Day, minutes: number, from: Date = new Date()): Date {
  const start = new Date(from);
  start.setHours(0, 0, 0, 0);
  const offset = (DAYS.indexOf(day) - mondayIndex(from) + 7) % 7;
  start.setDate(start.getDate() + offset);
  start.setMinutes(minutes);
  if (start.getTime() <= from.getTime()) start.setDate(start.getDate() + 7);
  return start;
}

export interface Upcoming {
  session: Session;
  at: Date;
}

export function getNextSession(from: Date = new Date()): Upcoming | null {
  let best: Upcoming | null = null;
  for (const session of SESSIONS) {
    const at = nextOccurrence(session.day, session.time, from);
    if (!best || at.getTime() < best.at.getTime()) best = { session, at };
  }
  return best;
}

export function slotFromMinutes(minutes: number): TimeSlot {
  let best = TIME_SLOTS[0];
  for (const slot of TIME_SLOTS) {
    if (Math.abs(slot.minutes - minutes) < Math.abs(best.minutes - minutes)) best = slot;
  }
  return best.id;
}

export function relativeDayLabel(date: Date, from: Date = new Date()): string {
  const a = new Date(from);
  a.setHours(0, 0, 0, 0);
  const b = new Date(date);
  b.setHours(0, 0, 0, 0);
  const diff = Math.round((b.getTime() - a.getTime()) / 86_400_000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  return DAY_LONG[DAYS[mondayIndex(date)]];
}
