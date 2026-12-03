// Synchronous in-memory port of src/db/seed.ts main().
// Drops Drizzle/pg: produces identical plain arrays from the seeded PRNG.
import {
  JACK_BRAND_SLUGS,
  JACK_CATEGORY,
  JACK_FAMILIES,
  JACK_REVIEW_BODIES,
  JACK_REVIEW_TITLES,
} from "./jack-raw";

/* ---- raw seed constants (from seed.ts, DB imports stripped) ---- */
/* تولید عدد شبه‌تصادفی با بازتولید پایدار، تا داده‌ها هر بار یکسان بمانند. */
let seedState = 987654321;
function rand() {
  seedState = (seedState * 1664525 + 1013904223) % 4294967296;
  return seedState / 4294967296;
}
function pick<T>(items: readonly T[]): T {
  return items[Math.floor(rand() * items.length)];
}
function intBetween(min: number, max: number) {
  return Math.floor(rand() * (max - min + 1)) + min;
}
function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type Variant = { fa: string; slug: string };

export type Family = {
  name: string;
  slugBase: string;
  base: number;
  step?: number;
  position: string;
  specs: Record<string, string>;
  variantSpecs?: Record<string, Record<string, string>>;
  features: string[];
  variants: Variant[];
};

const CATEGORY_DATA = [
  JACK_CATEGORY,
  {
    slug: "brakes",
    name: "ترمز و دیسک",
    tagline: "توقف کوتاه‌تر، گرمای کمتر",
    description:
      "دیسک‌های سوراخ‌دار و شیاردار، لنت‌های سرامیکی کم‌غبار، شلنگ‌های استیل و کیت‌های کامل ترمز بزرگ که برای ترمزگیری‌های پشت‌سرهم ساخته شده‌اند و افت نمی‌کنند.",
    icon: "🛞",
    imageUrl: "/images/cat-brakes.jpg",
    accent: "red",
  },
  {
    slug: "filters",
    name: "فیلتر و تنفس موتور",
    tagline: "هوای تمیز، روغن تمیز، کابین تمیز",
    description:
      "فیلترهای روغن با عمر طولانی، المان‌های ورودی هوا با جریان بالا و فیلترهای کابین با کربن فعال که ذرات معلق را بیرون از کابین نگه می‌دارند.",
    icon: "🌀",
    imageUrl: "/images/cat-filters.jpg",
    accent: "cyan",
  },
  {
    slug: "ignition",
    name: "سیستم جرقه",
    tagline: "استارت سریع‌تر، احتراق کامل‌تر",
    description:
      "شمع‌های ایریدیوم، کویل‌ها و وایرهای کم‌مقاومت که با تلورانس انرژی جرقه‌ی کارخانه‌ای تست شده‌اند؛ نتیجه‌اش درجاتی آرام‌تر و پاسخ گاز بهتر است.",
    icon: "⚡",
    imageUrl: "/images/cat-ignition.jpg",
    accent: "amber",
  },
  {
    slug: "suspension",
    name: "جلوبندی و فرمان",
    tagline: "پایداری روی هر نوع جاده",
    description:
      "کیت‌های کویل‌اور با تنظیم میرایی، کمک‌فنرهای دوتکه، بوش‌های پلی‌اورتان و مجموعه‌های کامل بازوی جلوبندی که برای پلتفرم شما تطبیق داده شده‌اند.",
    icon: "🔧",
    imageUrl: "/images/cat-suspension.jpg",
    accent: "rose",
  },
  {
    slug: "electrical",
    name: "برق و سنسور",
    tagline: "جریان مطمئن، داده‌ی درست",
    description:
      "باتری‌های AGM، دینام‌های پرقدرت، استارت‌ها و سنسورهای وایدبند با پین‌اوت کانکتور تأییدشده، تا نصب واقعاً بدون تغییر باشد.",
    icon: "🔋",
    imageUrl: "/images/cat-electrical.jpg",
    accent: "sky",
  },
  {
    slug: "lighting",
    name: "روشنایی",
    tagline: "بیشتر از جاده ببینید",
    description:
      "مجموعه‌های چراغ جلو پروژکتوری، چراغ‌های عقب سکونشیال و کیت‌های تبدیل LED سازگار با CANbus که شب را روشن می‌کنند و ارور نمی‌دهند.",
    icon: "💡",
    imageUrl: "/images/cat-lighting.jpg",
    accent: "violet",
  },
  {
    slug: "engine",
    name: "موتور و انتقال قدرت",
    tagline: "ساخته‌شده برای بوست و دوام",
    description:
      "توربوهای بیلت، قطعات داخلی فورج، میل‌سوپاپ‌ها و کیت‌های تایم برای ساخت‌هایی که هم روی دینام سرامی می‌کنند و هم ۲۰۰ هزار کیلومتر جاده می‌روند.",
    icon: "⚙️",
    imageUrl: "/images/cat-engine.jpg",
    accent: "orange",
  },
  {
    slug: "cooling",
    name: "خنک‌کاری",
    tagline: "دما همیشه مهارشده",
    description:
      "رادیاتورهای آلومینیومی، مجموعه‌های فن برقی، هسته‌های اینترکولر و کیت‌های شلنگ سیلیکونی که دمای آب و هوای ورودی را کنترل نگه می‌دارند.",
    icon: "❄️",
    imageUrl: "/images/cat-cooling.jpg",
    accent: "teal",
  },
] as const;

const BRAND_DATA = [
  {
    slug: "apexforge",
    name: "ApexForge",
    country: "آمریکا",
    tier: "performance",
    description:
      "قطعات ترمز و جلوبندی با ریشه‌ی موتوراسپرت، فرزکاری CNC در دیترویت و تست روی پیست پیش از بسته‌بندی.",
    foundedYear: 1979,
  },
  {
    slug: "veltrix",
    name: "Veltrix",
    country: "آلمان",
    tier: "premium",
    description:
      "مهندسی آلمانی با وسواس روی تلورانس؛ هر قطعه‌ی Veltrix بالانس، اندازه‌گیری و شماره‌گذاری می‌شود و بعد ارسال می‌شود.",
    foundedYear: 1961,
  },
  {
    slug: "kaneda-precision",
    name: "Kaneda Precision",
    country: "ژاپن",
    tier: "oem",
    description:
      "چهار دهه تأمین‌کننده‌ی خطوط مونتاژ ژاپنی؛ حالا با همان بسته‌بندی و همان مشخصات فنی، مستقیم در دسترس تعمیرگاه‌ها.",
    foundedYear: 1953,
  },
  {
    slug: "nordvik",
    name: "Nordvik",
    country: "سوئد",
    tier: "premium",
    description:
      "تست‌شده در سرمای شدید. قطعات برقی و جرقه‌ی Nordvik تا منفی ۴۰ درجه آزمایش می‌شوند تا صبح‌های زمستانی غافلگیرتان نکند.",
    foundedYear: 1946,
  },
  {
    slug: "torquelab",
    name: "TorqueLab",
    country: "انگلستان",
    tier: "performance",
    description:
      "قطعات درایوترن در تیراژ محدود، ساخته‌ی مهندسانی که آخر هفته‌ها مسابقه می‌دهند. برگه‌ی دینام همراه هر مجموعه‌ی گردان ارسال می‌شود.",
    foundedYear: 1988,
  },
  {
    slug: "hartmann",
    name: "Hartmann",
    country: "آلمان",
    tier: "oem",
    description:
      "غول آرام فیلتر در اروپا؛ مدیای Hartmann توسط تعمیرگاه‌های بیشتری انتخاب شده تا هر برند دیگری که ما عرضه می‌کنیم.",
    foundedYear: 1937,
  },
  {
    slug: "solera",
    name: "Solera",
    country: "ایتالیا",
    tier: "premium",
    description:
      "قطعات خنک‌کاری و روشنایی، دست‌ساز در برشا؛ جایی که زیبایی طراحی و بازدهی حرارتی هم‌ارز شمرده می‌شوند.",
    foundedYear: 1972,
  },
  {
    slug: "ridgeline",
    name: "Ridgeline",
    country: "آمریکا",
    tier: "value",
    description:
      "قطعات جایگزین ساده و قابل‌اعتماد برای خودروهای روزمره‌ی پرمکار، با ضمانت دوساله و بدون تعارف.",
    foundedYear: 1994,
  },
  {
    slug: "ostrava",
    name: "Ostrava",
    country: "جمهوری چک",
    tier: "value",
    description:
      "توان تولید سنگین اروپای مرکزی. قطعات مکانیکی جلوبندی با قیمتی که بودجه‌ی ناوگان‌ها را حفظ می‌کند.",
    foundedYear: 1968,
  },
  {
    slug: "lumen-arc",
    name: "Lumen Arc",
    country: "هلند",
    tier: "premium",
    description:
      "مهندس اپتیک، نه فقط فروشنده‌ی لامپ. الگوی پرتاب نور هر محصول Lumen Arc با استاندارد ECE و SAA مقایسه و تأیید می‌شود.",
    foundedYear: 2001,
  },
] as const;

const FAMILIES: Record<string, Family[]> = {
  jacks: JACK_FAMILIES,
  brakes: [
    {
      name: "دیسک ترمز اسپرت سوراخ‌دار و شیاردار",
      slugBase: "sport-drilled-slotted-rotor",
      base: 18900,
      step: 48000,
      position: "محور جلو",
      specs: {
        جنس: "چدن خاکستری G3000",
        قطر: "۳۲۰ میلی‌متر",
        پوشش: "ضدزنگ Geomet",
        "الگوی پیچ": "۵x۱۱۲",
      },
      features: [
        "سوراخ‌دار برای خروج گاز",
        "شیاردار برای تمیز نگه‌داشتن سطح لنت",
        "پوشش ضدزنگ روی پره و لبه‌ها",
      ],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "بار سنگین", slug: "hd-towing" },
        { fa: "روز پیست", slug: "track-day" },
      ],
    },
    {
      name: "لنت ترمز سرامیکی کم‌غبار",
      slugBase: "ceramic-low-dust-pad",
      base: 7400,
      step: 8000,
      position: "محور جلو",
      specs: {
        "کلاس اصطکاک": "FF",
        "صفحه‌ی پشتی": "فولاد پوشش‌داده",
        "لرزش‌گیر": "لامینیت با هسته‌ی لاستیکی",
      },
      features: [
        "تا ۹۰٪ غبار کمتر روی رینگ",
        "بی‌صدا در کل بازه‌ی دمایی",
        "همراه با کلیپ سنسور فرسودگی",
      ],
      variants: [
        { fa: "سرامیکی شهری", slug: "street-ceramic" },
        { fa: "شرایط سخت", slug: "severe-duty" },
        { fa: "کم‌صدا", slug: "quiet-ride" },
      ],
    },
    {
      name: "کیت ترمز بزرگ ۶ پیستون",
      slugBase: "six-piston-big-brake-kit",
      base: 189900,
      step: 95000,
      position: "محور جلو",
      specs: {
        پیستون: "۶ عددی با قطر متفاوت",
        دیسک: "دوتکه شناور ۳۵۵ میلی‌متر",
        شلنگ: "استیل بافته",
      },
      features: [
        "کالیپر فورج مونوبلاک",
        "دیسک شناور دوتکه با ۳٫۱ کیلوگرم کاهش وزن",
        "لنت در سه ترکیب اصطکاکی مختلف",
      ],
      variants: [
        { fa: "ترکیب شهری", slug: "street-compound" },
        { fa: "ترکیب اسپرت", slug: "sport-compound" },
      ],
    },
    {
      name: "کیت شلنگ ترمز استیل بافته",
      slugBase: "braided-stainless-line-kit",
      base: 8900,
      step: 6000,
      position: "کل خودرو",
      specs: {
        شلنگ: "هسته PTFE با بافت استیل",
        اتصالات: "فولاد گالوانیزه",
        "فشار شکست": "۳۰۰۰ psi",
      },
      features: ["حذف نرمی پدال", "مطابق DOT", "همراه با واشرهای پرس"],
      variants: [
        { fa: "جلو", slug: "front" },
        { fa: "عقب", slug: "rear" },
        { fa: "کل خودرو", slug: "full-vehicle" },
      ],
    },
    {
      name: "پمپ ترمز اصلی",
      slugBase: "brake-master-cylinder",
      base: 21500,
      step: 12000,
      position: "موتور",
      specs: {
        "قطر بور": "۲۳٫۸ میلی‌متر",
        بدنه: "آلومینیوم",
        مخزن: "یکپارچه و شفاف",
      },
      features: ["پیش از بسته‌بندی هوازدایی می‌شود", "اندازه‌ی رزوه‌ی مطابق OE", "دو سال ضمانت"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "مجهز به ABS", slug: "abs" },
      ],
    },
    {
      name: "کیت بازسازی کالیپر",
      slugBase: "caliper-rebuild-kit",
      base: 4900,
      step: 3500,
      position: "محور جلو",
      specs: {
        واشرها: "EPDM",
        پیستون: "فنولیک",
        محتویات: "۲۴ قطعه",
      },
      features: [
        "همه‌ی قطعات لازم برای آب‌بندی کامل",
        "همراه گریس دمای بالا",
        "راهنما با جدول گشتاور",
      ],
      variants: [
        { fa: "تک‌پیستون", slug: "single-piston" },
        { fa: "دوپیستون", slug: "dual-piston" },
        { fa: "چهارپیستون", slug: "four-piston" },
      ],
    },
    {
      name: "ماژول ترمز دستی برقی",
      slugBase: "electronic-parking-brake",
      base: 32900,
      position: "محور عقب",
      specs: {
        ولتاژ: "۱۲ ولت DC",
        پروتکل: "CAN با ۵۰۰ کیلوبیت",
        کالیبراسیون: "نیازمند ابزار عیب‌یاب",
      },
      features: ["درایو موتور قابل بازگشت", "آب‌بندی کامل در برابر نمک جاده", "آماده‌ی کدنویسی با شماره شاسی"],
      variants: [{ fa: "استاندارد", slug: "standard" }],
    },
  ],
  filters: [
    {
      name: "فیلتر روغن با عمر طولانی",
      slugBase: "extended-life-oil-filter",
      base: 1450,
      step: 1200,
      position: "موتور",
      specs: {
        مدیا: "ترکیب سینتیک ۹۹ میکرون",
        "دریچه‌ی اطمینان": "۱۴ psi",
        رزوه: "M20x1.5",
      },
      features: [
        "مناسب بازه‌ی سرویس ۱۵٬۰۰۰ کیلومتر",
        "سوپاپ یک‌طرفه‌ی سیلیکونی",
        "نصب با یک دست",
      ],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "روغن کامل سینتیک", slug: "full-synthetic" },
        { fa: "کاربری ناوگان", slug: "fleet-duty" },
      ],
    },
    {
      name: "فیلتر هوا با جریان بالا",
      slugBase: "high-flow-air-filter",
      base: 5900,
      step: 4000,
      position: "ورودی هوا",
      specs: {
        مدیا: "پارچه‌ی گاز پنبه‌ای ۶ لایه",
        "جریان هوا": "۳۸٪ بیشتر از OE",
        سرویس: "قابل شست‌وشو",
      },
      features: ["ضمانت مدیا تا یک میلیون کیلومتر", "روغن‌کاری‌شده و آماده‌ی نصب", "جایگزین المان تخت کارخانه"],
      variants: [
        { fa: "پنلی", slug: "panel" },
        { fa: "مخروطی", slug: "conical" },
        { fa: "ورودی سرد", slug: "cold-air" },
      ],
    },
    {
      name: "فیلتر کابین کربن اکتیو",
      slugBase: "carbon-cabin-filter",
      base: 3200,
      step: 2000,
      position: "کابین",
      specs: {
        مدیا: "سه‌لایه با کربن",
        بازدهی: "۹۶٪ ذرات PM2.5",
        قاب: "پلی‌اورتان انعطاف‌پذیر",
      },
      features: ["جذب گرده، دوده و بو", "لایه‌ی آغشته به کربن فعال", "نصب بدون برش"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "ضد حساسیت", slug: "allergy-guard" },
        { fa: "ترافیک سنگین", slug: "heavy-traffic" },
      ],
    },
    {
      name: "فیلتر سوخت خطی",
      slugBase: "inline-fuel-filter",
      base: 3900,
      step: 2500,
      position: "زیر بدنه",
      specs: {
        micron: "۱۰ میکرون",
        بدنه: "فولاد با کانکتور سریع",
        فشار: "۱۰ بار",
      },
      features: ["محافظ انژکتورهای مستقیم", "بدنه‌ی کانکتوردار دقیقاً اندازه", "ساخت آلمان"],
      variants: [
        { fa: "بنزینی", slug: "petrol" },
        { fa: "دیزلی", slug: "diesel" },
      ],
    },
    {
      name: "کیت فیلتر گیربکس اتوماتیک",
      slugBase: "at-filter-kit",
      base: 6400,
      position: "گیربکس",
      specs: {
        مدیا: "سلولزی عمق‌دار",
        واشر: "نئوپرن",
        محتویات: "فیلتر، واشر، آهنربا",
      },
      features: ["واشر و پیچ کارتل همراه", "آهنربا برای جمع‌کردن ذرات کلاچ", "مناسب گیربکس‌های بدون سرویس"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "کاربری سنگین", slug: "heavy-duty" },
      ],
    },
    {
      name: "کیت سوپاپ PCV و تنفس موتور",
      slugBase: "pcv-breather-kit",
      base: 2800,
      position: "موتور",
      specs: {
        بدنه: "نایلون تقویت‌شده",
        فنر: "استیل",
        محتویات: "۵ قطعه",
      },
      features: ["بازگرداندن پایداری درجاتی", "همراه کارت تست صدای سوپاپ", "بست‌های شلنگ ارسال می‌شود"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "با مخزن جداساز", slug: "catch-can" },
      ],
    },
  ],
  ignition: [
    {
      name: "ست شمع ایریدیوم",
      slugBase: "iridium-spark-plug-set",
      base: 8900,
      step: 5000,
      position: "سرسیلندر",
      specs: {
        الکترود: "ایریدیوم ۰٫۶ میلی‌متر",
        "فاصله‌ی جرقه": "۰٫۰۲۸ اینچ",
        "رنج حرارتی": "۶",
      },
      features: [
        "ست چهار عددی با فاصله‌ی تنظیم‌شده",
        "بازه‌ی سرویس ۱۰۰٬۰۰۰ کیلومتر",
        "پوسته‌ی نیکل‌اندود مقاوم به گیرکردن",
      ],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "یک درجه سردتر", slug: "one-step-colder" },
        { fa: "ویژه توربو", slug: "turbo-spec" },
      ],
    },
    {
      name: "کویل جرقه",
      slugBase: "ignition-coil-pack",
      base: 12900,
      step: 9000,
      position: "سرسیلندر",
      specs: {
        اولیه: "۰٫۶ اهم",
        ثانویه: "۸٫۵ کیلواهم",
        کانکتور: "سه‌پین کارخانه‌ای",
      },
      features: ["سیم‌پیچ‌های پرشده با رزین", "تست‌شده تا ۱۰۰ هزار سیکل", "استارت سرد بدون قطره‌زنی"],
      variants: [
        { fa: "تکی", slug: "single" },
        { fa: "ست چهار عددی", slug: "set-of-4" },
      ],
    },
    {
      name: "ست وایر جرقه کم‌مقاومت",
      slugBase: "low-resistance-leads",
      base: 6900,
      step: 4000,
      position: "سرسیلندر",
      specs: {
        مقاومت: "۲٫۲ کیلواهم بر متر",
        هسته: "مارپیچ فریت",
        روکش: "سیلیکونی تا ۲۵۰ درجه",
      },
      features: ["روکش‌های قابل تنظیم طول", "شماره‌گذاری‌شده بر اساس ترتیب جرقه", "حذف نویز برای دقت ECU"],
      variants: [
        { fa: "ست چهار عددی", slug: "set-of-4" },
        { fa: "ست شش عددی", slug: "set-of-6" },
      ],
    },
    {
      name: "ماژول کنترل جرقه",
      slugBase: "ignition-control-module",
      base: 24900,
      position: "موتور",
      specs: {
        کانال: "۴",
        منطق: "دول تطبیقی",
        نصب: "پایه‌ی تخلیه‌ی حرارتی",
      },
      features: ["خمیر حرارتی پیش از ارسال اعمال شده", "حفظ محدودکننده‌ی دور", "دو سال ضمانت"],
      variants: [{ fa: "استاندارد", slug: "standard" }],
    },
    {
      name: "ست شمع گرم‌کن دیزل",
      slugBase: "diesel-glow-plug-set",
      base: 15900,
      step: 9000,
      position: "سرسیلندر",
      specs: {
        ولتاژ: "۱۱ ولت",
        مقاومت: "۲٫۹ کیلواهم",
        گرمایش: "سریع در ۴ ثانیه",
      },
      features: ["ست چهار عددی", "غلاف استیل", "رفع دود در استارت سرد"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "ویژه قطب", slug: "arctic" },
      ],
    },
    {
      name: "کیت روکش و فنر کویل",
      slugBase: "coil-boot-spring-kit",
      base: 3400,
      step: 2000,
      position: "سرسیلندر",
      specs: {
        جنس: "ویتون",
        فنر: "استیل",
        محتویات: "۴ روکش و ۴ فنر",
      },
      features: ["رفع جرقه‌ی عرضی", "همراه بسته‌ی گریس دی‌الکتریک", "جایگزین روکش‌های سوخته"],
      variants: [
        { fa: "ست چهار عددی", slug: "set-of-4" },
        { fa: "ست شش عددی", slug: "set-of-6" },
      ],
    },
  ],
  suspension: [
    {
      name: "کیت کویل‌اور با تنظیم میرایی",
      slugBase: "adjustable-coilover-kit",
      base: 134900,
      step: 70000,
      position: "کل خودرو",
      specs: {
        تنظیم: "۳۰ مرحله بازگشت",
        ارتفاع: "۳۰ تا ۷۰ میلی‌متر",
        فنر: "پیش‌رونده ۶ کیلو بر میلی‌متر",
      },
      features: [
        "بالانس چهارگوش پیش از ارسال",
        "پایه‌ی بالشتکی توپی",
        "کمک‌فنرهای قابل بازسازی",
      ],
      variants: [
        { fa: "شهری", slug: "street" },
        { fa: "اسپرت", slug: "sport" },
        { fa: "پیست", slug: "track" },
      ],
    },
    {
      name: "کمک‌فنر دوتکه",
      slugBase: "twin-tube-shock",
      base: 18900,
      step: 9000,
      position: "محور عقب",
      specs: {
        ساخت: "دوتکه‌ی گازی",
        کورس: "۱۸۲ میلی‌متر",
        "تنظیم دریچه": "مطابق OE",
      },
      features: ["تک‌فروش", "تنظیم‌شده برای فنر استوک", "تست دوام ۵۰٬۰۰۰ کیلومتر"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "کاربری سنگین", slug: "heavy-duty" },
      ],
    },
    {
      name: "میل تعادل سنگین",
      slugBase: "heavy-duty-sway-bar",
      base: 27900,
      step: 12000,
      position: "محور جلو",
      specs: {
        قطر: "۲۶ میلی‌متر",
        جنس: "فولاد ۴۳۴۰ نورد سرد",
        سرها: "بوش پلی‌اورتان",
      },
      features: ["سه سوراخ تنظیم", "پوشش پودری در کارخانه‌ی خودمان", "۳۱٪ کاهش غلتک بدنه"],
      variants: [
        { fa: "جلو", slug: "front" },
        { fa: "عقب", slug: "rear" },
      ],
    },
    {
      name: "بازوی جلوبندی با سرسیلندر",
      slugBase: "control-arm-ball-joint",
      base: 16900,
      step: 8000,
      position: "محور جلو",
      specs: {
        ساخت: "فولاد پرس‌شده",
        سرسیلندر: "پیش‌گریک و آب‌بندی‌شده",
        بوش: "لاستیک ولکانایز",
      },
      features: ["سرسیلندر پیش‌مونتاژ — بدون نیاز به پرس", "آماده‌ی تنظیم زوایای چرخ", "نصب در دو طرف"],
      variants: [
        { fa: "بالا", slug: "upper" },
        { fa: "پایین", slug: "lower" },
      ],
    },
    {
      name: "کیت پایه کمک‌فنر و بلبرینگ",
      slugBase: "strut-mount-bearing-kit",
      base: 8900,
      step: 4000,
      position: "محور جلو",
      specs: {
        بلبرینگ: "سوزنی محوری",
        لاستیک: "ترکیب طبیعی",
        گشتاور: "۶۲ نیوتون‌متر",
      },
      features: ["رفع صدای تق‌تق کمک‌فنر", "بلبرینگ پیش‌بارگذاری‌شده", "مهره‌ی نو همراه"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "اسپرت", slug: "sport" },
      ],
    },
    {
      name: "کیت بوش پلی‌اورتان",
      slugBase: "polyurethane-bushing-kit",
      base: 13900,
      step: 6000,
      position: "کل خودرو",
      specs: {
        جنس: "پلی‌اورتان Shore 95A",
        محتویات: "۲۲ قطعه",
        گریس: "۲۰ گرم همراه",
      },
      features: ["جایگزین همه‌ی بوش‌های فرسوده", "بدون لقی با کمترین صدا", "ضمانت مادام‌العمر"],
      variants: [
        { fa: "شهری", slug: "street" },
        { fa: "مسابقه", slug: "race" },
      ],
    },
    {
      name: "کمپرسور تعلیق بادی",
      slugBase: "air-suspension-compressor",
      base: 42900,
      position: "محور عقب",
      specs: {
        ولتاژ: "۱۲ ولت",
        "دوره‌ی کاری": "۱۰۰٪ متناوب",
        خشک‌کن: "دسیکانت یکپارچه",
      },
      features: ["بازسیم‌کشی با هارنس رله", "پیستون کم‌صدا", "کلید بازنشانی خطا همراه"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "کاربری سنگین", slug: "heavy-duty" },
      ],
    },
  ],
  electrical: [
    {
      name: "باتری AGM با ظرفیت ۸۰ آمپرساعت",
      slugBase: "agm-battery-80ah",
      base: 28900,
      step: 15000,
      position: "موتور",
      specs: {
        شیمی: "AGM",
        ظرفیت: "۸۰ آمپرساعت",
        "جریان استارت": "۸۰۰ آمپر",
        قطب: "مثبت سمت راست",
      },
      features: ["۳ برابر عمر سیکلی نسبت به اسیدی", "مقاوم به ارتعاش", "مناسب سیستم استارت-استاپ"],
      variants: [
        { fa: "۷۰ آمپرساعت", slug: "70ah" },
        { fa: "۸۰ آمپرساعت", slug: "80ah" },
        { fa: "۹۵ آمپرساعت", slug: "95ah" },
      ],
    },
    {
      name: "دینام پرقدرت",
      slugBase: "high-output-alternator",
      base: 38900,
      step: 16000,
      position: "موتور",
      specs: {
        "توان خروجی": "۱۸۰ آمپر در ۷۰٪ دور آرام",
        "تنظیم‌کننده": "LIN هوشمند",
        پولی: "کلاچ‌دار",
      },
      features: ["مناسب سیستم صوتی سنگین", "نو، نه بازپیچی", "بلبرینگ گریک‌شده تا ۳۰۰ هزار کیلومتر"],
      variants: [
        { fa: "۱۵۰ آمپر", slug: "150a" },
        { fa: "۱۸۰ آمپر", slug: "180a" },
        { fa: "۲۲۰ آمپر", slug: "220a" },
      ],
    },
    {
      name: "استارت با گیربکس تقلیل",
      slugBase: "reduction-gear-starter",
      base: 31900,
      step: 12000,
      position: "موتور",
      specs: {
        نوع: "تقلیل سیاره‌ای",
        "توان استارت": "۱٫۹ کیلووات",
        وزن: "۳٫۴ کیلوگرم",
      },
      features: ["دور بالاتر در هوای سرد", "سولنوئید یکپارچه", "کیت شیم همراه"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "گشتاور بالا", slug: "high-torque" },
      ],
    },
    {
      name: "سنسور اکسیژن وایدبند",
      slugBase: "wideband-oxygen-sensor",
      base: 18900,
      step: 8000,
      position: "اگزوز",
      specs: {
        نوع: "LSU پنج‌سیمه",
        هتر: "۱۲ ولت",
        هارنس: "پلاگ‌دار با شیلد",
      },
      features: ["بازگرداندن دقت تریم سوخت", "رزوه‌ی پیش‌گریک", "همراه بسته‌ی ضدگیرش"],
      variants: [
        { fa: "بالادست", slug: "upstream" },
        { fa: "پایین‌دست", slug: "downstream" },
      ],
    },
    {
      name: "پیکوتل تعمیر برق موتور",
      slugBase: "harness-repair-pigtail",
      base: 2400,
      step: 1500,
      position: "موتور",
      specs: {
        "تعداد سیم": "۳ رشته، ۱۸ AWG",
        پین: "روکش طلایی",
        آب‌بندی: "سیلیکونی IP67",
      },
      features: ["تعمیر کانکتورهای شکسته‌ی سنسور", "قلع و حرارت‌گیر همراه", "کارت معادل کارخانه‌ای"],
      variants: [
        { fa: "سنسور جریان هوا", slug: "maf" },
        { fa: "سنسور اکسیژن", slug: "o2" },
        { fa: "سنسور دمای آب", slug: "coolant-temp" },
      ],
    },
    {
      name: "کیت سرکت باتری و ارت",
      slugBase: "battery-terminal-ground-kit",
      base: 3900,
      position: "موتور",
      specs: {
        کابل: "4 AWG اکسیژن‌زدا",
        سرکت: "برنجی",
        سرها: "پرس و قلع‌اندود",
      },
      features: ["شش نقطه‌ی ارت", "رفع چشمک‌زدن صفحه‌ی کیلومتر", "لووم و بست همراه"],
      variants: [
        { fa: "4 AWG", slug: "4-awg" },
        { fa: "2 AWG", slug: "2-awg" },
      ],
    },
  ],
  lighting: [
    {
      name: "چراغ جلو LED پروژکتوری",
      slugBase: "led-projector-headlight",
      base: 46900,
      step: 20000,
      position: "جلو",
      specs: {
        منبع: "پروژکتور دوبل LED",
        "شدت نور": "۸۴۰۰ لومن برای جفت",
        "الگوی نور": "برش ECE R112",
      },
      features: ["نصب بدون تغییر و بدون ارور", "امضای نور روز سکونشیال", "بدنه‌ی آب‌بندی IP68"],
      variants: [
        { fa: "دودی", slug: "smoked" },
        { fa: "کروم", slug: "chrome" },
        { fa: "نسخه‌ی مشکی", slug: "black-edition" },
      ],
    },
    {
      name: "کیت تبدیل LED سازگار با CANbus",
      slugBase: "canbus-led-conversion-kit",
      base: 12900,
      step: 5000,
      position: "جلو",
      specs: {
        "شدت نور": "۹۶۰۰ لومن برای جفت",
        "دمای رنگ": "۵۵۰۰ کلوین",
        درایور: "۵۵ وات خطی",
      },
      features: ["بدون هشدار در صفحه", "فن خنک‌کننده‌ی فعال", "یقه‌ی چرخان ۳۶۰ درجه"],
      variants: [
        { fa: "H4", slug: "h4" },
        { fa: "H7", slug: "h7" },
        { fa: "9005", slug: "9005" },
      ],
    },
    {
      name: "چراغ مه‌شکن LED",
      slugBase: "led-fog-light-pod",
      base: 18900,
      step: 9000,
      position: "جلو",
      specs: {
        "شدت نور": "۳۲۰۰ لومن هر عدد",
        "الگوی نور": "زرد انتخابی SAE",
        بدنه: "آلومینیوم ریخته‌گری",
      },
      features: ["نفوذ بهتر در مه و باران", "نصب با هارنس همراه", "تست ارتعاش مطابق MIL-810"],
      variants: [
        { fa: "زرد", slug: "yellow" },
        { fa: "سفید", slug: "white" },
      ],
    },
    {
      name: "چراغ عقب سکونشیال",
      slugBase: "sequential-tail-light",
      base: 34900,
      step: 15000,
      position: "عقب",
      specs: {
        کارکرد: "زرد سکونشیال",
        چیپست: "یکپارچه",
        آب‌بندی: "واشر و چسب",
      },
      features: ["آداپتور هارنس صندوق همراه", "زرد مطابق استاندارد", "گزینه‌ی لنز دودی یا قرمز"],
      variants: [
        { fa: "دودی", slug: "smoked" },
        { fa: "قرمز", slug: "red" },
      ],
    },
    {
      name: "کیت LED داخلی",
      slugBase: "interior-led-kit",
      base: 4900,
      step: 2500,
      position: "کابین",
      specs: {
        "تعداد لامپ": "۱۰ عدد",
        "دمای رنگ": "۶۰۰۰ کلوین",
        مصرف: "۰٫۹ وات هر لامپ",
      },
      features: ["آداپتور فیوز و بایونت", "بدون سوسوزدن CANbus", "حالت کمد محو"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "ویژه", slug: "premium" },
      ],
    },
    {
      name: "بالاست و ایگنایتر HID",
      slugBase: "hid-ballast-igniter",
      base: 14900,
      step: 6000,
      position: "جلو",
      specs: {
        "توان خروجی": "۳۵ وات D2S",
        "جرقه‌ی اولیه": "۲۳ کیلوولت",
        بدنه: "آلومینیوم پرشده",
      },
      features: ["رفع سوسوزدن در روشن‌شدن", "پلاگ جایگزین مستقیم", "دو سال ضمانت"],
      variants: [
        { fa: "D1S", slug: "d1s" },
        { fa: "D2S", slug: "d2s" },
        { fa: "D3S", slug: "d3s" },
      ],
    },
  ],
  engine: [
    {
      name: "توربوشارژر آلومینیوم بیلت",
      slugBase: "billet-turbocharger",
      base: 129900,
      step: 70000,
      position: "موتور",
      specs: {
        کمپرسور: "بیلت ۶۲ میلی‌متر",
        "نسبت A/R": "۰٫۸۲",
        بلبرینگ: "ژورنال با روغن‌کاری",
      },
      features: ["بالانس تا ۰٫۲ گرم-اینچ", "پشتیبانی تا ۴۸۰ اسب‌بخار", "ورودی و خروجی V-band"],
      variants: [
        { fa: "شهری", slug: "street" },
        { fa: "اسپرت", slug: "sport" },
        { fa: "پیست", slug: "track" },
      ],
    },
    {
      name: "کیت تسمه تایم و پمپ آب",
      slugBase: "timing-belt-water-pump-kit",
      base: 24900,
      step: 12000,
      position: "موتور",
      specs: {
        تسمه: "HNBR تقویت‌شده",
        "پمپ آب": "پروانه‌ی فلزی",
        "تنش‌زن": "هیدرولیک",
      },
      features: ["کیت کامل برای موتور تداخلی", "یناگرها همراه", "مناسب بازه‌ی ۱۲۰٬۰۰۰ کیلومتر"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "کاربری سنگین", slug: "heavy-duty" },
      ],
    },
    {
      name: "ست پیستون فورج",
      slugBase: "forged-piston-set",
      base: 78900,
      step: 30000,
      position: "قطعات داخلی موتور",
      specs: {
        جنس: "فورج ۲۶۱۸",
        بور: "۸۶٫۵ میلی‌متر",
        رینگ: "فولادی ۱٫۲ میلی‌متر",
      },
      features: ["ست شش‌تکه همراه پین", "روکش دامنه استاندارد", "مناسب بوست"],
      variants: [
        { fa: "بور استاندارد", slug: "standard-bore" },
        { fa: "نیم میلی‌متر اورسایز", slug: "over-0-5mm" },
      ],
    },
    {
      name: "میل‌سوپاپ اسپرت",
      slugBase: "performance-camshaft",
      base: 44900,
      step: 18000,
      position: "قطعات داخلی موتور",
      specs: {
        "زاویه‌ی باز": "۲۷۲ درجه در ۰٫۰۵۰",
        "بالا رفتن سوپاپ": "۱۱٫۳ میلی‌متر",
        هسته: "فولاد بیلت",
      },
      features: ["نصب بدون تغییر روی سیستم سوپاپ کارخانه", "درجاتی مطبوع برای خیابان", "برگه‌ی دینام در جعبه"],
      variants: [
        { fa: "مرحله یک", slug: "stage-1" },
        { fa: "مرحله دو", slug: "stage-2" },
      ],
    },
    {
      name: "فلایویل سبک فولادی",
      slugBase: "lightweight-steel-flywheel",
      base: 32900,
      step: 14000,
      position: "درایوترن",
      specs: {
        وزن: "۵٫۹ کیلوگرم",
        "دنده‌ی حلقه": "۱۰۴ دندانه",
        جنس: "کروملی",
      },
      features: ["تطبیق دور سریع‌تر", "حلقه‌ی دنده سخت‌کاری القایی", "سطح اصطکاک قابل تراش"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "ویژه مسابقه", slug: "race-spec" },
      ],
    },
    {
      name: "مانیفولد دود با پوشش سرامیکی",
      slugBase: "ceramic-exhaust-manifold",
      base: 56900,
      step: 25000,
      position: "موتور",
      specs: {
        جنس: "استنلس ۳۰۴",
        فلنج: "۱۰ میلی‌متر لیزری",
        پوشش: "سرامیک تا ۱۴۰۰ درجه",
      },
      features: ["کاهش دمای موتور", "مجراهای هم‌طول", "واشر و پیچ همراه"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "توربو بزرگ", slug: "big-turbo" },
      ],
    },
    {
      name: "سیستم ورودی هوای سرد مهردار",
      slugBase: "sealed-cold-air-intake",
      base: 39900,
      step: 16000,
      position: "موتور",
      specs: {
        لوله: "پلیمر روتومولد",
        فیلتر: "جریان خشک ۸ اینچ",
        "افزایش قدرت": "۱۴ اسب و ۱۸ نیوتون‌متر",
      },
      features: ["افزایش تأییدشده روی دینام", "جعبه‌ی مهردار برای جلوگیری از ورود گرما", "استفاده از بدنه‌ی MAF کارخانه"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "درپوش کربن", slug: "carbon-lid" },
      ],
    },
  ],
  cooling: [
    {
      name: "رادیاتور آلومینیومی اسپرت",
      slugBase: "aluminium-performance-radiator",
      base: 38900,
      step: 18000,
      position: "جلو",
      specs: {
        هسته: "دوردیفه ۴۰ میلی‌متر",
        مخزن: "آلومینیوم جوش TIG",
        اتصالات: "سازگار با سیلیکون OE",
      },
      features: ["۳۷٪ سطح هسته بیشتر", "پورت اختیاری کولر گیربکس", "مخزن جوش‌خورده بدون چسب"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "کاربری سنگین", slug: "heavy-duty" },
        { fa: "پیست", slug: "race" },
      ],
    },
    {
      name: "مجموعه فن خنک‌کاری برقی",
      slugBase: "electric-cooling-fan",
      base: 22900,
      step: 10000,
      position: "جلو",
      specs: {
        قطر: "۳۲۰ میلی‌متر",
        "جریان هوا": "۲۶۰۰ متر مکعب بر ساعت",
        موتور: "براش‌لس ۱۲ ولت",
      },
      features: ["شیلد همراه", "پایه‌ی نصب روی رادیاتور", "گزینه‌ی کنترل دور متغیر"],
      variants: [
        { fa: "تک‌فن", slug: "single" },
        { fa: "دوفن", slug: "dual" },
        { fa: "کیت کنترلر", slug: "controller-kit" },
      ],
    },
    {
      name: "ترموستات و بدنه",
      slugBase: "thermostat-housing",
      base: 8900,
      step: 4000,
      position: "موتور",
      specs: {
        رتبه: "۸۷ درجه",
        بدنه: "نایلون تقویت‌شده",
        واشر: "اورینگ همراه",
      },
      features: ["بازگرداندن گرم‌شدن درست", "پیچ هواگیری روی بدنه", "گزینه‌ی فلزی برای مناطق گرم"],
      variants: [
        { fa: "۸۷ درجه", slug: "87c" },
        { fa: "۷۴ درجه پیست", slug: "74c-race" },
      ],
    },
    {
      name: "کیت شلنگ سیلیکونی آب",
      slugBase: "silicone-coolant-hose-kit",
      base: 14900,
      step: 6000,
      position: "موتور",
      specs: {
        لایه: "سیلیکون ۴ لایه",
        تحمل: "۲۲۰ درجه",
        رنگ: "مشکی یا قرمز",
      },
      features: ["تحت وکیوم جمع نمی‌شود", "همه‌ی بست‌ها همراه", "نصب دقیق و بدون برش"],
      variants: [
        { fa: "مشکی", slug: "black" },
        { fa: "قرمز", slug: "red" },
        { fa: "آبی", slug: "blue" },
      ],
    },
    {
      name: "هسته اینترکولر بار و پلیت",
      slugBase: "bar-plate-intercooler-core",
      base: 48900,
      step: 22000,
      position: "جلو",
      specs: {
        هسته: "۶۰۰×۳۰۰×۱۰۰ میلی‌متر",
        نوع: "بار و پلیت",
        "فشار تست": "۴ بار",
      },
      features: ["۴۲ درجه کاهش دمای هوای شارژ", "مخزن انتهایی ریخته‌گری", "پشتیبانی تا ۵۰۰ اسب‌بخار"],
      variants: [
        { fa: "شهری", slug: "street" },
        { fa: "پیست", slug: "race" },
      ],
    },
    {
      name: "پمپ آب",
      slugBase: "water-pump-assembly",
      base: 17900,
      step: 8000,
      position: "موتور",
      specs: {
        پروانه: "فلزی هفت‌پره",
        بلبرینگ: "دوردیفه آب‌بندی‌شده",
        واشر: "همراه",
      },
      features: ["بدون خرابی پروانه‌ی پلاستیکی", "واشر نصب‌شده", "دو سال ضمانت"],
      variants: [
        { fa: "استاندارد", slug: "standard" },
        { fa: "کاربری سنگین", slug: "heavy-duty" },
      ],
    },
  ],
};


/* ---- vehicles ---- */
const VEHICLE_DATA: Array<{
  make: string;
  model: string;
  yearFrom: number;
  yearTo: number;
  engine: string;
  platform: string;
}> = [
  { make: "فورد", model: "موستانگ GT", yearFrom: 2015, yearTo: 2024, engine: "5.0 V8 Coyote", platform: "S550" },
  { make: "فورد", model: "اف-۱۵۰ XLT", yearFrom: 2015, yearTo: 2024, engine: "3.5 EcoBoost V6", platform: "P552" },
  { make: "فورد", model: "فوکوس ST", yearFrom: 2013, yearTo: 2024, engine: "2.0 EcoBoost", platform: "C1" },
  { make: "شورولت", model: "سیلورادو ۱۵۰۰", yearFrom: 2014, yearTo: 2024, engine: "5.3 V8 EcoTec3", platform: "GMTK2" },
  { make: "شورولت", model: "کامارو SS", yearFrom: 2016, yearTo: 2024, engine: "6.2 V8 LT1", platform: "Alpha" },
  { make: "شورولت", model: "بولت EV", yearFrom: 2017, yearTo: 2024, engine: "Electric 200 hp", platform: "BEV2" },
  { make: "تویوتا", model: "کورولا", yearFrom: 2014, yearTo: 2024, engine: "1.8 2ZR-FE", platform: "TNGA" },
  { make: "تویوتا", model: "هیلاکس", yearFrom: 2016, yearTo: 2024, engine: "2.8 1GD-FTV", platform: "AN120" },
  { make: "تویوتا", model: "سوپرا", yearFrom: 2020, yearTo: 2024, engine: "3.0 B58", platform: "G29" },
  { make: "هوندا", model: "سیویک سی", yearFrom: 2017, yearTo: 2024, engine: "1.5 L15B7", platform: "FC" },
  { make: "هوندا", model: "سی‌آر-وی", yearFrom: 2017, yearTo: 2024, engine: "1.5 Turbo", platform: "Mk5" },
  { make: "بی‌ام‌و", model: "سری ۳ ۳۳۰i", yearFrom: 2019, yearTo: 2024, engine: "2.0 B48", platform: "G20" },
  { make: "بی‌ام‌و", model: "ام۳ کامپتیشن", yearFrom: 2021, yearTo: 2024, engine: "3.0 S58", platform: "G80" },
  { make: "بی‌ام‌و", model: "ایکس‌۵ xDrive40i", yearFrom: 2019, yearTo: 2024, engine: "3.0 B58", platform: "G05" },
  { make: "فولکس‌واگن", model: "گلف GTI", yearFrom: 2015, yearTo: 2024, engine: "2.0 EA888", platform: "MQB" },
  { make: "فولکس‌واگن", model: "تیگوان", yearFrom: 2018, yearTo: 2024, engine: "2.0 TSI", platform: "MQB" },
  { make: "آئودی", model: "ای‌۴ کواترو", yearFrom: 2017, yearTo: 2024, engine: "2.0 TFSI", platform: "B9" },
  { make: "آئودی", model: "اس‌۳ اسپورت‌بک", yearFrom: 2016, yearTo: 2024, engine: "2.0 EA888", platform: "MQB" },
  { make: "مرسدس‌بنز", model: "سی‌۳۰۰", yearFrom: 2016, yearTo: 2024, engine: "2.0 M264", platform: "W205" },
  { make: "مرسدس‌بنز", model: "جی‌ال‌سی ۳۰۰", yearFrom: 2018, yearTo: 2024, engine: "2.0 M264", platform: "X253" },
  { make: "سوبارو", model: "دبلیو‌آر‌ایکس", yearFrom: 2015, yearTo: 2024, engine: "2.0 FA20DIT", platform: "VA" },
  { make: "سوبارو", model: "اوت‌بک", yearFrom: 2015, yearTo: 2024, engine: "2.5 FB25", platform: "BS" },
  { make: "نیسان", model: "۳۷۰Z", yearFrom: 2015, yearTo: 2020, engine: "3.7 VQ37VHR", platform: "Z34" },
  { make: "نیسان", model: "ناوارا", yearFrom: 2016, yearTo: 2024, engine: "2.3 dCi", platform: "D23" },
  { make: "جیپ", model: "رنگلر JL", yearFrom: 2018, yearTo: 2024, engine: "3.6 Pentastar", platform: "JL" },
  { make: "جیپ", model: "گرند چروکی", yearFrom: 2016, yearTo: 2024, engine: "3.6 V6", platform: "WK2" },
  { make: "تسلا", model: "مدل ۳", yearFrom: 2018, yearTo: 2024, engine: "Dual Motor EV", platform: "3/Y" },
  { make: "هیوندای", model: "آی‌۳۰ N", yearFrom: 2018, yearTo: 2024, engine: "2.0 Theta T-GDI", platform: "PD" },
  { make: "کیا", model: "استینگر GT", yearFrom: 2018, yearTo: 2024, engine: "3.3 V6 T-GDI", platform: "CK" },
  { make: "مازدا", model: "مازدا۳", yearFrom: 2016, yearTo: 2024, engine: "2.5 Skyactiv-G", platform: "BP" },
  { make: "مازدا", model: "ام‌ایکس‌۵", yearFrom: 2016, yearTo: 2024, engine: "2.0 Skyactiv-G", platform: "ND" },
  { make: "ولوو", model: "ایکس‌سی‌۶۰", yearFrom: 2018, yearTo: 2024, engine: "2.0 T5", platform: "SPA" },
  { make: "پورشه", model: "کیمن ۷۱۸", yearFrom: 2017, yearTo: 2024, engine: "2.0 Flat-4", platform: "982" },
];


/* ---- review pools ---- */
const REVIEW_AUTHORS = [
  "مرکوس داوسون",
  "پریا رامان",
  "دواین الکات",
  "سوفیا برگستروم",
  "الیاس کوان",
  "توماس نوواک",
  "هانا ویتلاک",
  "رافائل اورتیز",
  "چیدی اوکافور",
  "میرا ساندبرگ",
  "کالین فراست",
  "یوکی تانابه",
];

const REVIEW_TITLES = [
  "دقیقاً همان چیزی که در توضیحات نوشته بودند",
  "اندازه‌اش کامل بود، بدون تغییر",
  "تفاوت مثل شب و روز",
  "دومین بار است که می‌خرم",
  "بازدهی عالی نسبت به کیفیت",
  "ارسال سریع، بسته‌بندی محکم",
  "کیفیت تأییدشده توسط تعمیرگاه",
  "بدون تردید دوباره می‌خرم",
];

const REVIEW_BODIES = [
  "هفته‌ی پیش روی خودروی مشتری نصب کردم و تلورانس‌ها دقیق بود. با گشتاور استاندارد بسته شد و همه‌چیز بار اول جا رفت. بعد از ۴۰۰ کیلومتر نه لقی دارد نه صدا.",
  "بسته‌بندی عالی بود — هیچ آسیبی در حمل‌ونقل ندید. حدود یک ساعت در پارکینگ با ابزار ساده نصبش کردم. از قطعه‌ی گران‌تر بازار حس بهتری می‌دهد.",
  "همان لحظه‌ی اول تفاوت را حس کردم. دما پایین‌تر می‌ماند و خودرو خیلی جمع‌وجورتر رفتار می‌کند. بابت این کیفیت، قیمتش کاملاً منصفانه است.",
  "ما یک تعمیرگاه شش‌bay داریم و این‌ها را کارتنی می‌خریم. کیفیت از یک بچ به بچ دیگر یکسان است؛ در حجم بالا تنها همین موضوع مهم است.",
  "سفارش دو روز زودتر رسید. قطعه دقیقاً با تصویر مطابقت داشت و پرداختش واقعاً خوب است. راهنمای نصب شامل جدول گشتاور بود.",
  "درباره‌ی تطبیق سؤال داشتم و پشتیبانی در کمتر از یک ساعت با شماره‌ی قطعه‌ی دقیق برای شاسی من جواب داد. این نوع سرویس مشتری وفادار می‌کند.",
  "بعد از ۱۶۰ هزار کیلومتر قطعه‌ی قبلی را عوض کردم. تفاوت در حس و پاسخ فوری بود. با این قیمت، واقعاً راضی‌ام.",
  "قطعات مکمل را همزمان سفارش دادم تا کل کار یک بعدازظهر تمام شود. پشیمان نشدم؛ به هر کسی که این کار را می‌کند پیشنهاد می‌کنم.",
];


/* ---- types for the in-memory model ---- */
export type Category = {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  imageUrl: string;
  accent: string;
  sortOrder: number;
};

export type Brand = {
  id: number;
  slug: string;
  name: string;
  country: string;
  tier: "performance" | "premium" | "oem" | "value";
  description: string;
  foundedYear: number;
};

export type Vehicle = {
  id: number;
  make: string;
  model: string;
  yearFrom: number;
  yearTo: number;
  engine: string;
  platform: string;
};

export type Part = {
  id: number;
  sku: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  categoryId: number;
  brandId: number;
  priceCents: number;
  compareAtCents: number | null;
  rating: number;
  reviewCount: number;
  stock: number;
  partCondition: "new" | "oem" | "refurb";
  warrantyMonths: number;
  position: string;
  features: string[];
  specs: Record<string, string>;
  isFeatured: boolean;
  isDeal: boolean;
};

export type Fitment = {
  id: number;
  partId: number;
  vehicleId: number;
  notes: string;
};

export type Review = {
  id: number;
  partId: number;
  author: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
};

/* ---- synchronous builder (port of main(), minus DB) ---- */
let _id = 0;
function nextId() {
  _id += 1;
  return _id;
}

const categoryRows: Category[] = CATEGORY_DATA.map((category, index) => ({
  id: index + 1,
  ...category,
  sortOrder: index,
}));

const brandRows: Brand[] = BRAND_DATA.map((brand, index) => ({
  id: index + 1,
  ...brand,
}));

const vehicleRows: Vehicle[] = VEHICLE_DATA.map((v) => ({
  id: nextId(),
  make: v.make,
  model: v.model,
  yearFrom: v.yearFrom,
  yearTo: v.yearTo,
  engine: v.engine,
  platform: v.platform,
}));

const jackBrandRows = brandRows.filter((brand) =>
  (JACK_BRAND_SLUGS as readonly string[]).includes(brand.slug),
);
const jackCategory = categoryRows.find((row) => row.slug === "jacks");

const partRows: Part[] = [];
const usedSlugs = new Set<string>();
let partInsertIndex = 0;

for (const [categoryIndex, category] of CATEGORY_DATA.entries()) {
  const categoryRow = categoryRows[categoryIndex];
  const families = FAMILIES[category.slug] ?? [];

  for (const family of families) {
    for (const variant of family.variants) {
      const isJack = category.slug === "jacks";
      const brand = isJack ? pick(jackBrandRows) : pick(brandRows);
      const name = `${family.name} — ${variant.fa}`;
      let slug = slugify(`${brand.slug}-${family.slugBase}-${variant.slug}`);
      if (usedSlugs.has(slug)) slug = `${slug}-${intBetween(10, 99)}`;
      usedSlugs.add(slug);

      const variantIndex = family.variants.indexOf(variant);
      const baseCents = family.base + variantIndex * (family.step ?? intBetween(300, 2600));
      const compareAtCents = rand() > 0.55 ? Math.round(baseCents * 1.28) : null;

      const partCondition: Part["partCondition"] = isJack
        ? "new"
        : brand.tier === "oem"
          ? "oem"
          : rand() > 0.9
            ? "refurb"
            : "new";

      partRows.push({
        id: nextId(),
        sku: `APX-${category.slug.slice(0, 3).toUpperCase()}-${(partInsertIndex + 101).toString()}`,
        slug,
        name,
        subtitle: `${brand.name} · ${family.position} · ${category.name}`,
        description: `${family.name} در حالت ${variant.fa}، ساخت ${brand.name} در ${brand.country}. ${category.description} هر واحد هنگام ورود به مرکز توزیع بازرسی و پیش از انبارش شماره‌گذاری می‌شود تا دقیقاً همان نسخه‌ای که سفارش داده‌اید به دستتان برسد.`,
        categoryId: categoryRow.id,
        brandId: brand.id,
        priceCents: baseCents,
        compareAtCents,
        rating: Math.round((3.9 + rand() * 1.1) * 10) / 10,
        reviewCount: intBetween(6, 460),
        stock: intBetween(4, 320),
        partCondition,
        warrantyMonths: isJack
          ? 36
          : brand.tier === "value"
            ? 24
            : brand.tier === "oem"
              ? 36
              : 60,
        position: family.position,
        features: [
          ...family.features,
          isJack
            ? "پیش از ارسال با ۱۲۵٪ ظرفیت نامی بارگذاری و تست می‌شود"
            : `${brand.tier === "oem" ? "مشخصات OE" : brand.tier === "value" ? "رده‌ی اقتصادی" : "رده‌ی عملکردی"}`,
        ],
        specs: {
          ...family.specs,
          ...(family.variantSpecs?.[variant.fa] ?? {}),
          برند: brand.name,
          کشور: brand.country,
          محل: family.position,
        },
        isFeatured: rand() > 0.84,
        isDeal: compareAtCents !== null && rand() > 0.35,
      });
      partInsertIndex += 1;
    }
  }
}

const fitmentRows: Fitment[] = [];
const seen = new Set<string>();
for (const part of partRows) {
  if (part.categoryId === (jackCategory?.id ?? -1)) continue;
  const count = intBetween(2, 6);
  for (let i = 0; i < count; i += 1) {
    const vehicle = pick(vehicleRows);
    const key = `${part.id}:${vehicle.id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    fitmentRows.push({
      id: nextId(),
      partId: part.id,
      vehicleId: vehicle.id,
      notes: `تطبیق تأییدشده برای ${vehicle.make} ${vehicle.model} ${vehicle.engine} سال‌های ${vehicle.yearFrom} تا ${vehicle.yearTo}. ${pick([
        "بدون نیاز به تغییر.",
        "از نقاط نصب کارخانه استفاده می‌کند.",
        "بعد از ۱۰۰ کیلومتر گشتاور پیچ‌ها را بازبینی کنید.",
        "قطعات اصلی سالم را نگه دارید.",
      ])}`,
    });
  }
}

const reviewRows: Review[] = [];
// Fixed epoch base so createdAt values are stable and deterministic.
const REVIEW_BASE_EPOCH = 1_700_000_000_000; // Nov 2023
for (const part of partRows) {
  const count = intBetween(2, 4);
  for (let i = 0; i < count; i += 1) {
    reviewRows.push({
      id: nextId(),
      partId: part.id,
      author: pick(REVIEW_AUTHORS),
      rating: rand() > 0.28 ? 5 : 4,
      title: pick(part.categoryId === (jackCategory?.id ?? -1) ? JACK_REVIEW_TITLES : REVIEW_TITLES),
      body: pick(part.categoryId === (jackCategory?.id ?? -1) ? JACK_REVIEW_BODIES : REVIEW_BODIES),
      createdAt: new Date(REVIEW_BASE_EPOCH + reviewRows.length * 86_400_000).toISOString(),
    });
  }
}

export const CATEGORIES = categoryRows;
export const BRANDS = brandRows;
export const VEHICLES = vehicleRows;
export const PARTS = partRows;
export const FITMENTS = fitmentRows;
export const REVIEWS = reviewRows;

export { JACK_CATEGORY };
