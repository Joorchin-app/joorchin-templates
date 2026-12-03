import { DAYS, DAY_LONG, SESSIONS, TIME_SLOTS } from "@/site/data/content";
function formatTime(minutes) {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}
function mondayIndex(date) {
  return (date.getDay() + 6) % 7;
}
function todayDay() {
  return DAYS[mondayIndex(/* @__PURE__ */ new Date())];
}
function nextOccurrence(day, minutes, from = /* @__PURE__ */ new Date()) {
  const start = new Date(from);
  start.setHours(0, 0, 0, 0);
  const offset = (DAYS.indexOf(day) - mondayIndex(from) + 7) % 7;
  start.setDate(start.getDate() + offset);
  start.setMinutes(minutes);
  if (start.getTime() <= from.getTime()) start.setDate(start.getDate() + 7);
  return start;
}
function getNextSession(from = /* @__PURE__ */ new Date()) {
  let best = null;
  for (const session of SESSIONS) {
    const at = nextOccurrence(session.day, session.time, from);
    if (!best || at.getTime() < best.at.getTime()) best = { session, at };
  }
  return best;
}
function slotFromMinutes(minutes) {
  let best = TIME_SLOTS[0];
  for (const slot of TIME_SLOTS) {
    if (Math.abs(slot.minutes - minutes) < Math.abs(best.minutes - minutes)) best = slot;
  }
  return best.id;
}
function relativeDayLabel(date, from = /* @__PURE__ */ new Date()) {
  const a = new Date(from);
  a.setHours(0, 0, 0, 0);
  const b = new Date(date);
  b.setHours(0, 0, 0, 0);
  const diff = Math.round((b.getTime() - a.getTime()) / 864e5);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  return DAY_LONG[DAYS[mondayIndex(date)]];
}
export {
  formatTime,
  getNextSession,
  nextOccurrence,
  relativeDayLabel,
  slotFromMinutes,
  todayDay
};
