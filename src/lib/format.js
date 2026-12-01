/** Locale-aware formatting helpers. */

const nf = (locale) => new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US");

export function fmtPrice(n, locale) {
  return "$" + nf(locale).format(n);
}

export function fmtNum(n, locale) {
  return nf(locale).format(n);
}

/** "$12.5M" / "$3.3M" style — kept LTR (wrapped in <bdi> by callers). */
export function fmtShortPrice(n, locale) {
  const fa = locale === "fa";
  const digits = fa
    ? (x) => Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 }).format(x)
    : (x) => String(x);
  if (n >= 1e6) {
    const m = n / 1e6;
    const v = m >= 10 ? Math.round(m) : Math.round(m * 10) / 10;
    return "$" + digits(v) + (fa ? " م" : "M");
  }
  if (n >= 1e3) return "$" + digits(Math.round(n / 1e3)) + (fa ? " هزار" : "K");
  return "$" + digits(n);
}

export function fmtDate(iso, locale) {
  try {
    return new Date(iso + "T12:00:00").toLocaleDateString(locale === "fa" ? "fa-IR" : "en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}
