// Versioned level table shared by the simulation, the UI and the future server verifier.
// Pure data + pure helpers. No DOM, no React, no randomness.

export const LEVEL_TABLE_VERSION = 1;
export const TICK_HZ = 60;
export const LEVEL_SECONDS = 15;
export const FINISH_SECONDS = 165;
export const MAX_DISCOUNT_PERCENT = 90;
export const DISCOUNT_STEP_PERCENT = 10;
export const FIRST_REWARD_LEVEL = 3;

export const LEVEL_TICKS = LEVEL_SECONDS * TICK_HZ;
export const VICTORY_TICK = FINISH_SECONDS * TICK_HZ;

export const LEVELS = Object.freeze([
  { level: 1, name: 'دور کرسی', enterSeconds: 0, rewardPercent: 0, encounter: 'برف‌گلوله‌های آهسته از یک طرف', target: 'یاد گرفتن نشانه‌گیری' },
  { level: 2, name: 'اولین برف', enterSeconds: 15, rewardPercent: 0, encounter: 'آدم‌برفی‌ها از دو لبهٔ مقابل', target: 'جابه‌جایی هدف' },
  { level: 3, name: 'دونه‌های انار', enterSeconds: 30, rewardPercent: 10, encounter: 'گروه‌های کوچک و اولین بمب هندوانه', target: 'یاد گرفتن آسیب ناحیه‌ای' },
  { level: 4, name: 'باد سرد', enterSeconds: 45, rewardPercent: 20, encounter: 'ارواح سریع با آمادگی قابل‌دیدن', target: 'اولویت دادن به دونده‌ها' },
  { level: 5, name: 'شب‌چله', enterSeconds: 60, rewardPercent: 30, encounter: 'آدم‌برفی‌های زرهی و کند', target: 'تمرکز آتش' },
  { level: 6, name: 'فال حافظ', enterSeconds: 75, rewardPercent: 40, encounter: 'موج ترکیبی و اولین برکت حافظ', target: 'استفاده از برکت کوتاه‌مدت' },
  { level: 7, name: 'کولاک', enterSeconds: 90, rewardPercent: 50, encounter: 'حملات متناوب از دو طرف', target: 'خواندن نشانه‌های هشدار' },
  { level: 8, name: 'یخبندان', enterSeconds: 105, rewardPercent: 60, encounter: 'پرتاب‌کننده‌های یخ با گلوله‌های قابل‌نابودی', target: 'رهگیری پرتابه‌ها' },
  { level: 9, name: 'سوز زمستون', enterSeconds: 120, rewardPercent: 70, encounter: 'دونده‌ها پشت آدم‌برفی‌های زرهی', target: 'مدیریت فشار' },
  { level: 10, name: 'آخرین تاریکی', enterSeconds: 135, rewardPercent: 80, encounter: 'سه حملهٔ علامت‌دار نانه سرما', target: 'زنده ماندن از حملات تا ۹۰٪', boss: true },
  { level: 11, name: 'سپیده‌دم', enterSeconds: 150, rewardPercent: 90, encounter: 'ایستادگی تا طلوع خورشید', target: 'کارت پیروزی و جدول امتیازها' },
]);

export const MAX_LEVEL = LEVELS.length;

/** Returns a list of problems with the table; an empty list means the table is valid. */
export function validateLevelTable(table = LEVELS) {
  const errors = [];
  if (table.length !== MAX_LEVEL) errors.push(`expected ${MAX_LEVEL} levels, found ${table.length}`);
  table.forEach((row, index) => {
    if (row.level !== index + 1) errors.push(`level ${row.level} is not contiguous at index ${index}`);
    if (row.enterSeconds !== (row.level - 1) * LEVEL_SECONDS) {
      errors.push(`level ${row.level} enters at ${row.enterSeconds}s, expected ${(row.level - 1) * LEVEL_SECONDS}s`);
    }
    const expected = row.level < FIRST_REWARD_LEVEL ? 0 : (row.level - FIRST_REWARD_LEVEL + 1) * DISCOUNT_STEP_PERCENT;
    if (row.rewardPercent !== expected) errors.push(`level ${row.level} reward ${row.rewardPercent}% expected ${expected}%`);
    if (row.rewardPercent > MAX_DISCOUNT_PERCENT) errors.push(`level ${row.level} exceeds the ${MAX_DISCOUNT_PERCENT}% ceiling`);
  });
  const tiers = table.map((row) => row.rewardPercent).filter((value) => value > 0);
  if (tiers.length !== new Set(tiers).size) errors.push('reward tiers must be distinct');
  for (let i = 1; i < tiers.length; i += 1) {
    if (tiers[i] <= tiers[i - 1]) errors.push('reward tiers must strictly increase');
  }
  if (tiers.length !== MAX_LEVEL - FIRST_REWARD_LEVEL + 1) errors.push('expected nine reward tiers');
  return errors;
}

/** Level reached after `tick` ticks of play (levels last LEVEL_TICKS, capped at the final level). */
export function levelAtTick(tick) {
  return Math.min(MAX_LEVEL, Math.floor(tick / LEVEL_TICKS) + 1);
}

/** Discount percent earned by entering `level`. Zero before level 3. */
export function rewardForLevel(level) {
  const row = LEVELS[Math.max(1, Math.min(MAX_LEVEL, level)) - 1];
  return row.rewardPercent;
}
