import { SCHEDULE } from "./data.js";

export const todayIndex = (d = new Date()) => (d.getDay() + 6) % 7;

const parse = (t) => {
  const [h, m] = t.split(":").map(Number);
  return { h, m };
};

export function addMinutes(t, mins) {
  const { h, m } = parse(t);
  const total = h * 60 + m + mins;
  return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

/** Next calendar date on which a weekly session happens (later today included). */
export function nextOccurrence(day, t, from = new Date()) {
  const { h, m } = parse(t);
  const date = new Date(from);
  date.setHours(h, m, 0, 0);
  let diff = (day - todayIndex(from) + 7) % 7;
  if (diff === 0 && date.getTime() <= from.getTime()) diff = 7;
  date.setDate(date.getDate() + diff);
  return date;
}

/** Soonest upcoming session that still has spots. */
export function getNextOpenSession(now = new Date()) {
  let best = null;
  for (const session of SCHEDULE) {
    if (session.spots === 0) continue;
    const date = nextOccurrence(session.day, session.time, now);
    if (!best || date.getTime() < best.date.getTime()) best = { session, date };
  }
  return best || { session: SCHEDULE[0], date: nextOccurrence(SCHEDULE[0].day, SCHEDULE[0].time, now) };
}

/** Upcoming occurrences of every session of a class, soonest first. */
export function upcomingSessions(classId, now = new Date()) {
  return SCHEDULE.filter((s) => s.classId === classId)
    .map((s) => ({ session: s, date: nextOccurrence(s.day, s.time, now) }))
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}

export function firstAvailableSessionId(classId) {
  const list = upcomingSessions(classId);
  return (list.find((x) => x.session.spots > 0) || list[0])?.session.id || "";
}

export function downloadIcs({ title, start, minutes, location, description }) {
  const pad = (n) => String(n).padStart(2, "0");
  const stamp = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const esc = (s) => String(s).replace(/([,;])/g, "\\$1");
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
