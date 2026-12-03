function pad(n) {
  return String(n).padStart(2, "0");
}
function toISODate(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function todayISO() {
  return toISODate(/* @__PURE__ */ new Date());
}
function parseISODate(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function addDays(s, days) {
  const d = parseISODate(s);
  d.setDate(d.getDate() + days);
  return toISODate(d);
}
function diffDays(a, b) {
  const ms = parseISODate(a).getTime() - parseISODate(b).getTime();
  return Math.round(ms / 864e5);
}
function isOverdue(due, done) {
  if (!due || done) return false;
  return due < todayISO();
}
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function formatShort(s) {
  if (!s) return "";
  const d = parseISODate(s);
  const sameYear = d.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear();
  return `${MONTHS[d.getMonth()]} ${d.getDate()}${sameYear ? "" : `, ${d.getFullYear()}`}`;
}
function formatDue(s, done = false) {
  if (!s) return "";
  const diff = diffDays(s, todayISO());
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return done ? "Yesterday" : "1d overdue";
  if (diff < 0 && !done && diff > -30) return `${-diff}d overdue`;
  return formatShort(s);
}
function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const sec = Math.floor(diff / 1e3);
  if (sec < 45) return "just now";
  const min = Math.floor(sec / 60);
  if (min < 60) return `${Math.max(min, 1)}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day}d ago`;
  return formatShort(toISODate(new Date(iso)));
}
function monthLabel(year, month) {
  return new Date(year, month, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
}
export {
  addDays,
  diffDays,
  formatDue,
  formatShort,
  isOverdue,
  monthLabel,
  parseISODate,
  timeAgo,
  toISODate,
  todayISO
};
