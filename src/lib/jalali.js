/**
 * تقویم جلالی — تبدیل، طول ماه و ساخت شبکهٔ ماه بدون وابستگی خارجی.
 *
 * دو موتور:
 *  ۱) موتور اصلی: Intl با تقویم «persian» (ICU) — همان تقویم رسمی/نجومی که همهٔ
 *     دستگاه‌های کاربران نشان می‌دهند؛ با جست‌وجوی دودویی دقیق و کش، بدون وابستگی
 *     به الگوریتم‌های تقریبی.
 *  ۲) موتور پشتیبان: الگوریتم ریاضی jalaali-js (Behrooz Kamali، MIT) فقط برای
 *     محیط‌هایی که تقویم persian در Intl ندارند (مرورگرهای خیلی قدیمی).
 *
 * همهٔ تاریخ‌ها با زمان محلی و ظهر روز کار می‌کنند تا مرز روزها جابه‌جا نشود.
 */

import { faInt } from "./fa-num.js";

export const JALALI_MONTHS = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

/** روزهای هفته به ترتیب تقویم ایرانی — اندیس صفر = شنبه. */
export const WEEKDAYS_SHORT = ["ش", "ی", "د", "س", "چ", "پ", "ج"];
export const WEEKDAYS_LONG = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];

const DAY_MS = 86400000;

/* -------------------------------------------------------------------------- */
/*  موتور Intl (اصلی)                                                          */
/* -------------------------------------------------------------------------- */

const PARTS_FORMATTER = (() => {
  try {
    return new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
      year: "numeric",
      month: "numeric",
      day: "numeric",
      timeZone: "UTC",
    });
  } catch {
    return null;
  }
})();

function intlHasPersian() {
  try {
    return PARTS_FORMATTER?.resolvedOptions().calendar === "persian";
  } catch {
    return false;
  }
}

const HAS_PERSIAN = intlHasPersian();

/** اجزای جلالی یک لحظهٔ UTC (تنها برای موتور Intl). */
function intlParts(date) {
  const parts = PARTS_FORMATTER.formatToParts(date);
  const read = {};
  for (const part of parts) {
    if (part.type === "year" || part.type === "month" || part.type === "day") {
      read[part.type] = Number.parseInt(part.value, 10);
    }
  }
  if (!read.year || !read.month || !read.day) {
    throw new RangeError("تقویم persian در Intl در دسترس نیست");
  }
  return { jy: read.year, jm: read.month, jd: read.day };
}

/** اجزای جلالی از تاریخ محلی (موتور Intl). */
function intlToJalali(date) {
  const utcNoon = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 12);
  return intlParts(new Date(utcNoon));
}

/** نخستین روز (UTC-ظهر) ماه جلالی با جست‌وجوی دودویی روی اندیس روزها. */
function findMonthStart(jy, jm) {
  const target = jy * 12 + jm;
  // سال جلالی jy از اسفند/فروردینِ (jy+621) شروع می‌شود؛ محدودهٔ جست‌وجو:
  const lo = Math.floor(Date.UTC(jy + 621, 2, 1, 12) / DAY_MS); // قبل از فروردین
  const hi = Math.floor(Date.UTC(jy + 622, 3, 1, 12) / DAY_MS); // بعد از اسفند
  let slow = lo;
  let fast = hi;
  while (fast - slow > 1) {
    const mid = Math.floor((slow + fast) / 2);
    const parts = intlParts(new Date(mid * DAY_MS + 43200000));
    if (parts.jy * 12 + parts.jm >= target) fast = mid;
    else slow = mid;
  }
  return fast * DAY_MS + 43200000;
}

const monthStartCache = new Map();

function cachedMonthStart(jy, jm) {
  const key = `${jy}-${jm}`;
  let value = monthStartCache.get(key);
  if (value === undefined) {
    value = findMonthStart(jy, jm);
    monthStartCache.set(key, value);
  }
  return value;
}

function intlMonthLength(jy, jm) {
  const start = cachedMonthStart(jy, jm);
  const nextJm = jm === 12 ? 1 : jm + 1;
  const nextJy = jm === 12 ? jy + 1 : jy;
  return Math.round((cachedMonthStart(nextJy, nextJm) - start) / DAY_MS);
}

function intlToGregorian(jy, jm, jd) {
  const start = cachedMonthStart(jy, jm);
  const shifted = new Date(start + (jd - 1) * DAY_MS);
  return new Date(
    shifted.getUTCFullYear(),
    shifted.getUTCMonth(),
    shifted.getUTCDate(),
    12,
    0,
    0,
    0,
  );
}

/* -------------------------------------------------------------------------- */
/*  موتور پشتیبان — الگوریتم jalaali-js (MIT)                                  */
/* -------------------------------------------------------------------------- */

const BREAKS = [
  -61, 9, 38, 199, 426, 686, 756, 818, 1114, 2111, 3011, 3881, 4901, 5457,
  6496, 7503, 8933, 9437, 11600, 13550, 14796, 15737, 17050, 18181, 19110,
  20130, 21170, 22680, 23921, 25201, 26761, 28061, 29461, 30761, 32141,
  33461, 34761, 36161, 37561, 38981, 40461, 41821, 43261, 44721, 46181,
  47601, 48961, 50441, 51941, 53461, 54921, 56461, 57881, 59361, 60961,
  62561, 64161, 65761, 67361, 68961, 70601, 72281, 74321, 76321, 79021,
  81021, 83421, 85461, 88461, 90461, 92961, 95461, 98161, 100521, 102921,
  105421, 107921, 110521, 112921, 115421, 118001, 120581, 123121, 125621,
  128181, 130621, 133181, 135621, 138121, 140721, 143221, 145721, 148221,
  150721, 153221, 155801, 158381, 160901, 163421, 166001, 168601, 171141,
  173701, 176201, 178801, 181421, 183921, 186521, 189121, 191661, 194221,
  196781, 199341, 201961, 204521, 207141, 209621, 212221, 214821, 217361,
  219921, 222481, 225041, 227661, 230221, 232781, 235401, 237921, 240521,
  243121, 245721, 248201, 250801, 253421, 255921, 258521, 261121, 263661,
  266221, 268821, 271421, 273961, 276521, 279121, 281661, 284221, 286841,
  289381, 291941, 294501, 297121, 299681, 302241, 304861, 307421, 309981,
  312541, 315161, 317721, 320281, 322841, 325401, 328021, 330581, 333141,
  335761, 338321, 340881, 343501, 346061, 348621, 351241, 353801, 356421,
  358921, 361521, 364121, 366721, 369321, 371921, 374521, 377121, 379721,
  382321, 384921, 387521, 390321, 392841, 395461, 398021, 400581, 403201,
  405721, 408321, 410921, 413521, 416121, 418721, 421321, 423921, 426521,
  429121, 431781, 434321, 436921, 439521, 442121, 444721, 447321, 449921,
  452521, 455121, 457721, 460321, 462921, 465521, 468121, 470721, 473381,
  475921, 478521, 481121, 483721, 486321, 488921, 491521, 494121, 496721,
  499321, 502081, 504621, 507221, 509821, 512421, 515021, 517621, 520201,
  522801, 525401, 528001, 530601, 533201, 535801, 538401, 541001, 543601,
  546201, 548801, 551401, 554001, 556601, 559201, 561801, 564401, 567001,
  569601, 572201, 574801, 577401, 580001, 582661, 585221, 587821, 590421,
  593021, 595621, 598221, 600821, 603421, 606021, 608621, 611221, 613821,
  616421, 619021, 621681, 624221, 626821, 629421, 632021, 634621, 637221,
  639821, 642421, 645021, 647621, 650221, 652821, 655421, 658021, 660601,
  663201, 665801, 668401, 671001, 673601, 676201, 678801, 681401, 684001,
  686601, 689201, 691801, 694401, 697001, 699601, 702201, 704801, 707421,
  709961, 712561, 715161, 717761, 720361, 722961, 725561, 728161, 730761,
  733421, 735981, 738581, 741181, 743781, 746381, 748981, 751581, 754181,
  756781, 759381, 761981, 764581, 767181, 769781, 772421, 774981, 777581,
  780181, 782781, 785381, 787981, 790581, 793181, 795781, 798381, 800981,
  803581, 806181, 808781, 811381, 813981, 816581, 819181, 821781, 824381,
  826981, 829581, 832181, 834781, 837381, 839981, 842581, 845181, 847781,
  850421, 852981, 855581, 858181, 860781, 863381, 865981, 868581, 871181,
  873781, 876381, 878981, 881581, 884181, 886781, 889381, 891981, 894581,
  897181, 899781, 902381, 904981, 907581, 910181, 912781, 915381, 917981,
  920581, 923181, 925781, 928381, 930981, 933581, 936181, 938781, 941381,
  943981, 946581, 949181, 951781, 954381, 956981, 959581, 962181, 964781,
  967381, 969981, 972581, 975181, 977781, 980381, 982981, 985581, 988181,
  990781, 993381, 995981, 998581, 1001181,
];

const div = (a, b) => Math.trunc(a / b);
const mod = (a, b) => a - Math.trunc(a / b) * b;

function jalCal(jy) {
  const bl = BREAKS.length;
  const gy = jy + 621;
  let leapJ = -14;
  let jp = BREAKS[0];
  let jm = 0;
  let jump = 0;
  if (jy < jp || jy >= BREAKS[bl - 1]) {
    throw new RangeError(`سال جلالی نامعتبر: ${jy}`);
  }
  for (let i = 1; i < bl; i += 1) {
    jm = BREAKS[i];
    jump = jm - jp;
    if (jy < jm) break;
    leapJ += div(jump, 33) * 8 + div(mod(jump, 33), 4);
    jp = jm;
  }
  let n = jy - jp;
  leapJ += div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
  if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1;
  const leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
  const march = 20 + leapJ - leapG;
  if (jump - n < 6) n = n - jump + div(jump + 4, 33) * 33;
  let leap = mod(mod(n + 1, 33) - 1, 4);
  if (leap === -1) leap = 4;
  return { leap, gy, march };
}

function g2d(gy, gm, gd) {
  let d =
    div((gy + div(gm - 8, 6) + 100100) * 1461, 4) +
    div(153 * mod(gm + 9, 12) + 2, 5) +
    gd -
    34840408;
  d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
  return d;
}

function d2g(jdn) {
  let j = 4 * jdn + 139361631;
  j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
  const i = div(mod(j, 1461), 4) * 5 + 308;
  const gd = div(mod(i, 153), 5) + 1;
  const gm = mod(div(i, 153), 12) + 1;
  const gy = div(j, 1461) - 100100 + div(8 - gm, 6);
  return { gy, gm, gd };
}

function j2d(jy, jm, jd) {
  const r = jalCal(jy);
  return g2d(r.gy, 3, r.march) + (jm - 1) * 31 - div(jm, 7) * (jm - 7) + jd - 1;
}

function d2j(jdn) {
  const gy = d2g(jdn).gy;
  let jy = gy - 621;
  const r = jalCal(jy);
  const jdn1f = g2d(gy, 3, r.march);
  let k = jdn - jdn1f;
  if (k >= 0) {
    if (k <= 185) {
      return { jy, jm: 1 + div(k, 31), jd: mod(k, 31) + 1 };
    }
    k -= 186;
  } else {
    jy -= 1;
    k += 179;
    if (r.leap === 1) k += 1;
  }
  return { jy, jm: 7 + div(k, 30), jd: mod(k, 30) + 1 };
}

function algoToJalali(date) {
  return d2j(g2d(date.getFullYear(), date.getMonth() + 1, date.getDate()));
}

function algoToGregorian(jy, jm, jd) {
  const g = d2g(j2d(jy, jm, jd));
  return new Date(g.gy, g.gm - 1, g.gd, 12, 0, 0, 0);
}

function algoMonthLength(jy, jm) {
  if (jm <= 6) return 31;
  if (jm <= 11) return 30;
  return jalCal(jy).leap === 0 ? 30 : 29;
}

/* -------------------------------------------------------------------------- */
/*  API یکسان روی هر دو موتور                                                  */
/* -------------------------------------------------------------------------- */

/** Date (محلی) → {jy, jm, jd}. */
export function toJalali(date) {
  return HAS_PERSIAN ? intlToJalali(date) : algoToJalali(date);
}

/** {jy, jm, jd} → Date محلی در ظهر روز. */
export function toGregorian(jy, jm, jd) {
  return HAS_PERSIAN
    ? intlToGregorian(jy, jm, jd)
    : algoToGregorian(jy, jm, jd);
}

/** طول ماه جلالی (۶ ماه اول ۳۱ روز؛ اسفند ۲۹ یا ۳۰). */
export function jalaliMonthLength(jy, jm) {
  if (!HAS_PERSIAN) return algoMonthLength(jy, jm);
  return intlMonthLength(jy, jm);
}

/** آیا سال جلالی کبیسه است؟ */
export function isLeapJalali(jy) {
  return jalaliMonthLength(jy, 12) === 30;
}

/** اندیس روز هفتهٔ ایرانی (۰ = شنبه … ۶ = جمعه) از یک Date. */
export function persianWeekday(date) {
  return (date.getDay() + 1) % 7;
}

/** کلید استاندارد تاریخ — YYYY-MM-DD با زمان محلی. */
export function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** کلید تاریخ → Date محلی؛ نامعتبر → null. */
export function parseDateKey(key) {
  if (typeof key !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(y, m - 1, d, 12, 0, 0, 0);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** کلید تاریخ امروز. */
export function todayKey() {
  return dateKey(new Date());
}

/** کلید تاریخ امروز + کلید جلالی امروز — یک بار محاسبهٔ مشترک. */
export function todayInfo() {
  const date = new Date();
  return { key: dateKey(date), jalali: toJalali(date) };
}

/** جابه‌جایی کلید تاریخ N روز. */
export function addDaysToKey(key, days) {
  const base = parseDateKey(key);
  if (!base) return key;
  base.setDate(base.getDate() + days);
  return dateKey(base);
}

/** اختلاف روز بین دو کلید تاریخ (a منهای b). */
export function diffInDays(a, b) {
  const da = parseDateKey(a);
  const db = parseDateKey(b);
  if (!da || !db) return 0;
  return Math.round((da.getTime() - db.getTime()) / DAY_MS);
}

/** «آذر ۱۴۰۵» — عنوان ماه برای سرصفحهٔ تقویم. */
export function monthTitle(jy, jm) {
  return `${JALALI_MONTHS[jm - 1] ?? ""} ${faInt(jy)}`;
}

/** جابه‌جایی ماه جلالی با نرمال‌سازی سال. */
export function shiftJalaliMonth(jy, jm, delta) {
  const total = jy * 12 + (jm - 1) + delta;
  const nextJy = Math.floor(total / 12);
  const nextJm = (total % 12) + 1;
  return { jy: nextJy, jm: nextJm };
}

/**
 * روزهای یک ماه جلالی برای شبکهٔ تقویم؛ تعداد خانه‌های خالیِ پیش از روز اول
 * برمی‌گردد تا ستون‌ها با هفتهٔ شنبه‌محور تراز شوند.
 * @returns {{padding: number, days: Array<{jd:number, key:string, date:Date, weekday:number, isFriday:boolean, isToday:boolean}>}}
 */
export function jalaliMonthGrid(jy, jm, today = new Date()) {
  const length = jalaliMonthLength(jy, jm);
  const first = toGregorian(jy, jm, 1);
  const padding = persianWeekday(first);
  const tk = dateKey(today);
  const days = [];
  for (let jd = 1; jd <= length; jd += 1) {
    const date = toGregorian(jy, jm, jd);
    const weekday = persianWeekday(date);
    days.push({
      jd,
      key: dateKey(date),
      date,
      weekday,
      isFriday: weekday === 6,
      isToday: dateKey(date) === tk,
    });
  }
  return { padding, days };
}

/**
 * قالب‌بندی تاریخ شمسی — «۱۰ آذر ۱۴۰۵»؛ با روز هفته در صورت درخواست.
 * @param {Date|string} input Date یا کلید YYYY-MM-DD
 */
export function formatJalali(input, { withWeekday = false } = {}) {
  const date = typeof input === "string" ? parseDateKey(input) : input;
  if (!date) return "";
  const { jy, jm, jd } = toJalali(date);
  const base = `${faInt(jd)} ${JALALI_MONTHS[jm - 1]} ${faInt(jy)}`;
  return withWeekday ? `${WEEKDAYS_LONG[persianWeekday(date)]} ${base}` : base;
}

/** موتور فعال — برای اشکال‌زدایی و تست. */
export function engineName() {
  return HAS_PERSIAN ? "intl-persian" : "jalaali-algorithm";
}
