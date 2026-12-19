// Persian formatting helpers. Pure functions only.

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

/** Converts ASCII digits in any value to Persian digits. */
export function toFa(value) {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

/** "۴۰٪" style label. */
export function percentLabel(percent) {
  return `${toFa(percent)}٪`;
}

/** Clock label mm:ss in Persian digits. */
export function clockLabel(seconds) {
  const whole = Math.max(0, Math.floor(seconds));
  const minutes = String(Math.floor(whole / 60)).padStart(2, '0');
  const secs = String(whole % 60).padStart(2, '0');
  return toFa(`${minutes}:${secs}`);
}

/** Rounds seconds up to a whole number for "remaining" copy. */
export function secondsLeftLabel(seconds) {
  return toFa(Math.max(0, Math.ceil(seconds)));
}
