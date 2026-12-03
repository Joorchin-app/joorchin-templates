const PERSIAN_DIGITS = ["\u06F0", "\u06F1", "\u06F2", "\u06F3", "\u06F4", "\u06F5", "\u06F6", "\u06F7", "\u06F8", "\u06F9"];
const toPersianDigits = (input) => String(input).replace(/[0-9]/g, (d) => PERSIAN_DIGITS[Number(d)]);
const isRtl = (locale) => locale === "fa";
const formatNumber = (value, locale) => {
  if (locale === "fa") return toPersianDigits(String(value));
  return new Intl.NumberFormat("en-US").format(value);
};
const formatPrice = (cents, locale = "en") => {
  const whole = cents % 100 === 0;
  const amount = whole ? String(cents / 100) : (cents / 100).toFixed(2);
  if (locale === "fa") {
    return `${toPersianDigits(amount)} ${whole ? "\u062F\u0644\u0627\u0631" : "\u062F\u0644\u0627\u0631"}`;
  }
  return `$${amount}`;
};
const formatClock = (hhmm, locale = "en") => {
  const [h, m] = hhmm.split(":").map(Number);
  if (locale === "fa") {
    return toPersianDigits(`${String(h).padStart(2, "0")}:${String(m || 0).padStart(2, "0")}`);
  }
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
};
const formatDate = (iso, locale = "en", opts) => {
  const d = /* @__PURE__ */ new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  const resolved = opts ?? { weekday: "long", month: "long", day: "numeric" };
  try {
    return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-US", resolved).format(d);
  } catch {
    return d.toLocaleDateString("en-US", resolved);
  }
};
const formatShortDate = (iso, locale) => formatDate(iso, locale, { weekday: "short", month: "short", day: "numeric" });
const formatLongDate = (iso, locale) => formatDate(iso, locale);
export {
  formatClock,
  formatDate,
  formatLongDate,
  formatNumber,
  formatPrice,
  formatShortDate,
  isRtl,
  toPersianDigits
};
