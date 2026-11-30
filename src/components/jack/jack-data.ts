/**
 * Static copy for the interactive jack teardown. Keys match the `key` of the
 * parts created in build-jack.ts.
 */

export type JackLabel = {
  key: string;
  /** شماره‌ی نمایشی، به‌صورت ارقام فارسی. */
  no: number;
  title: string;
  spec: string;
  sku: string;
};

export const JACK_LABELS: JackLabel[] = [
  { key: "saddle", no: 1, title: "زین و پیچ بالابر", spec: "فنجان دندانه‌دار قطر ۹۰ میلی‌متر · ۴ وضعیت", sku: "APX-JAK-S01" },
  { key: "arms", no: 2, title: "دو بازوی بالابر", spec: "صفحه‌ی برش لیزری ۸ میلی‌متر · ۲ عدد", sku: "APX-JAK-A02" },
  { key: "springL", no: 3, title: "فنرهای بازگشت", spec: "سیم موزیک ۳٫۲ میلی‌متر · جفت", sku: "APX-JAK-R03" },
  { key: "pumpPiston", no: 4, title: "پیستون پمپ", spec: "کروم سخت قطر ۱۶ میلی‌متر", sku: "APX-JAK-P04" },
  { key: "pumpCyl", no: 5, title: "سیلندر پمپ و گلند", spec: "بور سنگ‌زده · مهره‌ی برنجی گلند", sku: "APX-JAK-P05" },
  { key: "lever", no: 6, title: "دسته‌ی اهرمی و سوکت", spec: "اهرم دوصفحه‌ای · نسبت ۴٫۵ به ۱", sku: "APX-JAK-H06" },
  { key: "handle", no: 7, title: "دسته‌ی دوپارچه", spec: "لوله‌ی ۱٫۴ متری · گریپ لاستیکی", sku: "APX-JAK-H07" },
  { key: "tank", no: 8, title: "مخزن روغن", spec: "۱٫۱ لیتر · ISO VG 32", sku: "APX-JAK-O08" },
  { key: "valve", no: 9, title: "سوپاپ بازگشت", spec: "پایین‌آمدن کنترل‌شده · دستگیره‌ی برنجی", sku: "APX-JAK-V09" },
  { key: "ramRod", no: 10, title: "میله‌ی کروم رام", spec: "قطر ۴۸ میلی‌متر · کروم سخت ۲۵ میکرون", sku: "APX-JAK-M10" },
  { key: "ramBody", no: 11, title: "سیلندر هیدرولیک رام", spec: "فشار کاری ۷۰۰ بار", sku: "APX-JAK-M11" },
  { key: "pinA", no: 12, title: "پین‌های چرخشی سخت‌کاری‌شده", spec: "فولاد ۴۱۴۰ قطر ۲۵ میلی‌متر · ۵ عدد", sku: "APX-JAK-X12" },
  { key: "casterL", no: 13, title: "چرخ‌های دوران‌دار", spec: "پلی‌اورتان ۱۲۵ میلی‌متر · جفت", sku: "APX-JAK-C13" },
  { key: "rollerL", no: 14, title: "غلتک‌های جلو", spec: "بلبرینگ آب‌بندی‌شده · جفت", sku: "APX-JAK-W14" },
  { key: "chassis", no: 15, title: "شاسی جوش‌خورده", spec: "فولاد S355 شش میلی‌متر · پوشش پودری", sku: "APX-JAK-B15" },
];

export type JackStage = {
  id: number;
  eyebrow: string;
  title: string;
  body: string;
};

export const JACK_STAGES: JackStage[] = [
  {
    id: 0,
    eyebrow: "JX-20 · جک تعمیرگاهی ۲۰ تن",
    title: "همه‌ی آنچه داخل یک جک ۲۰ تن است",
    body: "پانزده مجموعه‌ی قابل سرویس و ۶۱ قطعه. اسکرول را ادامه دهید تا دقیقاً به ترتیبی که تکنسین باز می‌کند، از هم جدا شوند.",
  },
  {
    id: 1,
    eyebrow: "مرحله یک · سر بالابر",
    title: "زین، بازوها و فنرهای بازگشت",
    body: "پیچ بالابر چهار ارتفاع برداشت بار می‌دهد. دو بازوی برش لیزری ۸ میلی‌متری کل بار را به پین محوری می‌رسانند و فنرها بدون کمک پمپ، آن‌ها را برمی‌گردانند.",
  },
  {
    id: 2,
    eyebrow: "مرحله دو · هیدرولیک",
    title: "پمپ، مخزن، رام و دسته",
    body: "چند ضربه‌ی پیستون پمپ، روغن را با فشار تا ۷۰۰ بار از مخزن به بور رام می‌فرستد. میله‌ی کروم بازو را هدایت می‌کند و سوپاپ بازگشت، پایین‌آمدن را تنظیم می‌کند تا بار هرگز رها نشود.",
  },
  {
    id: 3,
    eyebrow: "مرحله سه · سیستم حرکتی",
    title: "پین‌ها، چرخ‌ها، غلتک‌ها و شاسی",
    body: "پین‌های محوری سخت‌کاری‌شده، چرخ‌های با بلبرینگ آب‌بندی و شاسی جوش‌خورده‌ی ۶ میلی‌متری ساخت را کامل می‌کنند. هر پین، بلبرینگ و واشر قطعه‌ی یدکی موجود است — برای یک قطعه‌ی فرسوده، جک را دور نمی‌اندازیم.",
  },
  {
    id: 4,
    eyebrow: "کاملاً جداشده",
    title: "پانزده مجموعه. همه در انبار موجود.",
    body: "جک‌ها را همین‌طور برای تعمیرگاه‌های فعال می‌سازیم: قابل سرویس تا آخرین پین، تست‌شده با بار ۱۲۵٪ و با پشتوانه‌ی ۳۶ ماه ضمانت سازه.",
  },
];

/** Scroll progress at which each stage starts. */
export const STAGE_STARTS = [0, 0.07, 0.36, 0.7, 0.93];

export function stageForProgress(progress: number) {
  let stage = 0;
  for (let i = 0; i < STAGE_STARTS.length; i += 1) {
    if (progress >= STAGE_STARTS[i]) stage = i;
  }
  return stage;
}

export const JACK_SPECS: { label: string; value: string }[] = [
  { label: "ظرفیت نامی", value: "۲۰ تن (۴۴٬۰۰۰ پوند)" },
  { label: "بار تست", value: "۲۵ تن (۱۲۵٪)" },
  { label: "حداقل ارتفاع", value: "۱۹۰ میلی‌متر" },
  { label: "حداکثر بالارفتن", value: "۶۲۰ میلی‌متر" },
  { label: "فشار کاری", value: "۷۰۰ بار" },
  { label: "حجم روغن", value: "۱٫۱ لیتر ISO VG 32" },
  { label: "طول دسته", value: "۱٫۴ متر، دوپارچه" },
  { label: "تعداد ضربه تا بالای کامل", value: "۳۸ ضربه (دوپیستون)" },
  { label: "شاسی", value: "فولاد S355 شش میلی‌متر جوش‌خورده" },
  { label: "وزن", value: "۱۱۸ کیلوگرم" },
  { label: "استانداردها", value: "EN 1494 / ASME PASD" },
  { label: "ضمانت سازه", value: "۳۶ ماه" },
];
