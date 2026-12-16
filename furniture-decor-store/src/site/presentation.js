// @ts-check
/** @typedef {import('../api/plugin-models').EcommerceProductRow} Product */

/**
 * Render server prices in toman. Joorchin stores IRR or IRT; rial is converted
 * at the canonical 10-rial-to-one-toman rate, without inventing an exchange rate.
 * @param {number | undefined} amount
 * @param {string | undefined} currency
 */
export function formatToman(amount, currency) {
  const code = String(currency || 'IRR').toUpperCase();
  if (code !== 'IRR' && code !== 'IRT') return 'قیمت در دسترس نیست';
  const toman = code === 'IRR' ? Number(amount || 0) / 10 : Number(amount || 0);
  return `${new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(Math.round(toman))} تومان`;
}

/** @param {string | undefined} value @returns {string} */
export function formatJalaliDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', month: 'long', day: 'numeric' }).format(date);
}

/** @param {unknown} value */
export function asText(value) {
  return typeof value === 'string' ? value : '';
}

/** @param {Product} product */
export function productPath(product) {
  return `/products/${encodeURIComponent(product._id)}`;
}

/** @param {Product} product */
export function productImage(product) {
  const image = product.images?.find((item) => typeof item === 'string' && item.length > 0);
  return image || '';
}

/** @param {unknown} value */
export function errorMessage(value) {
  return value instanceof Error && value.message
    ? value.message
    : 'دریافت اطلاعات با خطا روبه‌رو شد. دوباره تلاش کنید.';
}
