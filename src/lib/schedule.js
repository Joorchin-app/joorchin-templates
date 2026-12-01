import { CLASS_BY_ID, SCHEDULE } from "@/content/gym.js";
import { localDigits } from "@/lib/copy.js";

/** Monday-based index for a Date (Mon = 0 … Sun = 6). */
export const todayIndex = (date = new Date()) => (date.getDay() + 6) % 7;

const parseTime = (time) => {
  const [h, m] = time.split(":").map(Number);
  return { h, m };
};

export function addMinutes(time, minutes) {
  const { h, m } = parseTime(time);
  const total = h * 60 + m + minutes;
  return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

/** { clock: "6:00", suffix: "AM" } in the requested locale. */
export function clockParts(time, locale, am = "AM", pm = "PM") {
  const { h, m } = parseTime(time);
  const clock = `${h % 12 || 12}:${String(m).padStart(2, "0")}`;
  return { clock: localDigits(clock, locale), suffix: h >= 12 ? pm : am };
}

/** Next calendar date on which a weekly session happens (later today counts). */
export function nextOccurrence(day, time, from = new Date()) {
  const { h, m } = parseTime(time);
  const date = new Date(from);
  date.setHours(h, m, 0, 0);
  let diff = (day - todayIndex(from) + 7) % 7;
  if (diff === 0 && date.getTime() <= from.getTime()) diff = 7;
  date.setDate(date.getDate() + diff);
  return date;
}

export const isoDate = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

/** Gregorian weekday and date label, e.g. "Mon, Jun 3" or "دوشنبه ۳ ژوئن". */
export function formatDayLabel(date, locale) {
  const tag = locale === "fa" ? "fa-IR-u-ca-gregory" : "en-US";
  return new Intl.DateTimeFormat(tag, { weekday: "short", month: "short", day: "numeric" }).format(date);
}

export function formatCountdown(ms, locale) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const parts = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, "0"));
  return localDigits(parts.join(":"), locale);
}

/** Soonest upcoming session that still has spots (falls back to the first session). */
export function nextOpenSession(now = new Date()) {
  let best = null;
  for (const session of SCHEDULE) {
    if (session.spots === 0) continue;
    const date = nextOccurrence(session.day, session.time, now);
    if (!best || date < best.date) best = { session, date };
  }
  return best ?? { session: SCHEDULE[0], date: nextOccurrence(SCHEDULE[0].day, SCHEDULE[0].time, now) };
}

/** Upcoming occurrences of every session of one class, soonest first. */
export function upcomingSessions(classId, now = new Date()) {
  return SCHEDULE.filter((s) => s.classId === classId)
    .map((session) => ({ session, date: nextOccurrence(session.day, session.time, now) }))
    .sort((a, b) => a.date - b.date);
}

export function firstAvailableSessionId(classId) {
  const list = upcomingSessions(classId);
  return (list.find((x) => x.session.spots > 0) ?? list[0])?.session.id ?? "";
}

/** Downloads a one-event .ics file (no network or storage involved). */
export function downloadIcs({ title, start, minutes, location, description }) {
  const pad = (n) => String(n).padStart(2, "0");
  const stamp = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const esc = (s) => s.replace(/([,;])/g, "\\$1");
  const end = new Date(start.getTime() + minutes * 60_000);
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//PulseFit Studio//Bookings//EN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@pulsefit.studio`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(title)}`,
    `LOCATION:${esc(location)}`,
    `DESCRIPTION:${esc(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "pulsefit-class.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export { CLASS_BY_ID };
