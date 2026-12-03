const CURRENCY = "USD";
function formatMoney(usd, locale) {
  const value = Number.isFinite(usd) ? usd : 0;
  if (locale === "fa") return `${new Intl.NumberFormat("fa-IR").format(value)} \u062F\u0644\u0627\u0631`;
  return `$${new Intl.NumberFormat("en-US").format(value)}`;
}
export {
  CURRENCY,
  formatMoney
};
