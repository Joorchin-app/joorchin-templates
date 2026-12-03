import { HOURS, hoursForDayIndex } from "@/site/data/restaurant";
const MINUTES = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + (m || 0);
};
const hoursForDate = (iso) => {
  const d = /* @__PURE__ */ new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return void 0;
  return hoursForDayIndex(d.getDay());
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
  HOURS,
  MINUTES,
  addDays,
  hoursForDate,
  isValidISODate,
  nextOpenDate,
  slotsForDate,
  toISODate,
  todayISO
};
