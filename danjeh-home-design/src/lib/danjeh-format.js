/** Locale-aware formatting helpers for the Danjeh Home template. */

const nf = (locale) => new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US");

/** Persian-style digits, e.g. 1200 -> ۱,۲۰۰ (LTR wrapper by callers). */
export function faNum(value) {
  return nf("fa").format(Number(value ?? 0));
}

export function fmtNum(value, locale) {
  return nf(locale).format(Number(value ?? 0));
}

/** "1403/12/24" style ISO date for <input type="date">. */
export function isoDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
}

export function fmtDate(iso, locale) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso))) return String(iso);
  try {
    return new Date(`${iso}T12:00:00`).toLocaleDateString(
      locale === "fa" ? "fa-IR" : "en-US",
      { year: "numeric", month: "long", day: "numeric" },
    );
  } catch {
    return String(iso);
  }
}
