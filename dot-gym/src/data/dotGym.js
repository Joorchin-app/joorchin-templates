export const DOT_BRAND = {
  englishName: "DOT",
  subtitle: "GYM",
  persianName: "باشگاه بدنسازی دات",
  persianShort: "باشگاه دات",
  city: "لاهیجان",
  address: "لاهیجان، کمربندی، نبش ترمینال جدید، داخل کوچه",
  hoursLabel: "همه‌روزه از ۸:۰۰ تا ۲۲:۰۰",
  hoursShort: "۸:۰۰ تا ۲۲:۰۰",
  phoneDisplay: "۰۹۳۳۳۳۰۵۵۰۹",
  phoneHref: "tel:+989333305509",
  instagramHandle: "@dot__gym",
  instagramUrl: "https://www.instagram.com/dot__gym/",
  copyrightYear: "۱۴۰۵",
};

export const NAV_ITEMS = [
  { label: "خانه", to: "/" },
  { label: "برنامه‌ها", to: "/programs" },
  { label: "برنامه هفتگی", to: "/schedule" },
  { label: "مربیان", to: "/#coaches" },
  { label: "گالری", to: "/gallery" },
  { label: "تعرفه عضویت", to: "/membership" },
  { label: "تماس", to: "/contact" },
];

export const STATS = [
  { id: "hours", value: "۸–۲۲", label: "ساعت کار روزانه", icon: "clock", tone: "yellow" },
  { id: "days", value: "۷", label: "روز هفته فعال", icon: "calendar", tone: "orange" },
  { id: "programs", value: "۴+", label: "برنامه تخصصی", icon: "dumbbell", tone: "yellow" },
  { id: "exclusive", value: "۱۰۰٪", label: "سانس اختصاصی بانوان", icon: "shield", tone: "orange" },
];

export const PROGRAM_FILTERS = [
  { id: "all", label: "همه" },
  { id: "strength", label: "قدرتی" },
  { id: "hiit", label: "چربی‌سوزی" },
  { id: "core", label: "اصلاحی و کُر" },
];

export const PROGRAMS = [
  {
    slug: "strength-sculpt",
    category: "strength",
    englishLabel: "STRENGTH",
    accent: "primary",
    labelTone: "yellow",
    title: "قدرتی و فرم‌دهی",
    duration: "۶۰ دقیقه",
    level: "مبتدی تا پیشرفته",
    intensity: "متوسط تا بالا",
    shortDescription: "کار با وزنه آزاد و دستگاه برای عضله‌سازی اصولی",
    fullDescription:
      "برنامه اصلی باشگاه دات برای ساختن قدرت واقعی، تراش و فرم‌دهی اصولی بدن با تکیه بر الگوهای پایه بدنسازی. هر جلسه تحت نظارت مستقیم مربی برای اصلاح تکنیک، تنفس و انتخاب وزنه‌ی استاندارد برگزار می‌شود.",
    imageKey: "program-strength",
    imageAlt: "رک اسکوات و هالتر المپیک در سالن بدنسازی دات",
    coachId: "sara",
    coachName: "سارا محمدی",
    hall: "سالن اصلی",
    benefits: [
      "افزایش تراکم استخوان و تقویت عضلات اصلی بدن",
      "فرم‌دهی متعادل پایین‌تنه، میان‌تنه و بالاتنه",
      "یادگیری تکنیک صحیح اسکوات، ددلیفت و پرس با وزنه آزاد",
      "ثبت رکورد و پیشرفت هفتگی در برنامه اختصاصی شما",
    ],
    equipment: ["هالتر المپیک", "رک اسکوات", "دمبل‌های آزاد", "دستگاه‌های سیم‌کش"],
    scheduleSummary: [
      { day: "شنبه", time: "۰۹:۰۰ – ۱۰:۳۰", coach: "سارا محمدی", spotsLeft: 3 },
      { day: "دوشنبه", time: "۰۹:۰۰ – ۱۰:۳۰", coach: "سارا محمدی", spotsLeft: 4 },
      { day: "چهارشنبه", time: "۱۸:۳۰ – ۲۰:۰۰", coach: "سارا محمدی", spotsLeft: 2 },
    ],
  },
  {
    slug: "hiit-burn",
    category: "hiit",
    englishLabel: "HIIT BURN",
    accent: "yellow",
    labelTone: "orange",
    title: "اینتروال و چربی‌سوزی",
    duration: "۴۵ دقیقه",
    level: "همه سطوح",
    intensity: "بالا",
    shortDescription: "افزایش استقامت قلبی و متابولیسم در سانس گروهی",
    fullDescription:
      "جلسات پرانرژی و کوتاه با بازه‌های تناوبی شدت بالا برای به حداکثر رساندن چربی‌سوزی، بهبود ظرفیت قلبی‌تنفسی و افزایش سطح انرژی روزانه. شدت حرکات متناسب با آمادگی هر نفر تعدیل می‌شود.",
    imageKey: "program-hiit",
    imageAlt: "طناب بتل‌روپ روی کفپوش ورزشی سالن تمرین دات",
    coachId: "niloufar",
    coachName: "نیلوفر کریمی",
    hall: "سالن گروهی",
    benefits: [
      "چربی‌سوزی مؤثر و تداوم متابولیسم بالا پس از تمرین",
      "تقویت استقامت قلبی و تنفسی بدون یکنواختی تردمیل",
      "انرژی گروهی منظم در ظرفیت کنترل‌شده",
      "مناسب برای کاهش وزن اصولی در کنار تغذیه متعادل",
    ],
    equipment: ["طناب بتل‌روپ", "باکس پرش", "کتل‌بل سبک", "کش‌های مقاومتی"],
    scheduleSummary: [
      { day: "شنبه", time: "۱۶:۳۰ – ۱۷:۳۰", coach: "نیلوفر کریمی", spotsLeft: 2 },
      { day: "یکشنبه", time: "۱۷:۰۰ – ۱۷:۴۵", coach: "نیلوفر کریمی", spotsLeft: 4 },
      { day: "سه‌شنبه", time: "۱۶:۳۰ – ۱۷:۳۰", coach: "نیلوفر کریمی", spotsLeft: 1 },
    ],
  },
  {
    slug: "core-posture",
    category: "core",
    englishLabel: "CORE & POSTURE",
    accent: "primary",
    labelTone: "yellow",
    title: "تقویت کُر و اصلاحی",
    duration: "۵۰ دقیقه",
    level: "مبتدی تا متوسط",
    intensity: "ملایم تا متوسط",
    shortDescription: "اصلاح پاسچر، ثبات ستون فقرات و کنترل حرکت",
    fullDescription:
      "کلاسی دقیق و آرام برای بانوانی که ساعات زیادی پشت میز می‌نشینند یا به دنبال کاهش دردهای کمری و گردنی هستند. با تمرکز روی عضلات عمقی شکم، کف لگن و تثبیت‌کننده‌های ستون فقرات، کیفیت تمام حرکات روزمره و ورزشی شما ارتقا می‌یابد.",
    imageKey: "program-core",
    imageAlt: "کتل‌بل‌های چدنی مات در بخش تمرینات کُر و اصلاحی",
    coachId: "mahsa",
    coachName: "مهسا رضایی",
    hall: "استودیو اصلاحی",
    benefits: [
      "بهبود انحنای کمر، افتادگی شانه و وضعیت سر به جلو",
      "تقویت عضلات عمقی مرکزی برای پیشگیری از کمردرد",
      "افزایش تعادل، انعطاف‌پذیری و آگاهی از حرکت بدن",
      "مکمل ایده‌آل برای تمرینات قدرتی و دویدن",
    ],
    equipment: ["کتل‌بل چدنی", "توپ پیلاتس", "فوم رولر", "مینی‌بند"],
    scheduleSummary: [
      { day: "یکشنبه", time: "۱۰:۰۰ – ۱۰:۵۰", coach: "مهسا رضایی", spotsLeft: 5 },
      { day: "سه‌شنبه", time: "۱۰:۰۰ – ۱۰:۵۰", coach: "مهسا رضایی", spotsLeft: 3 },
      { day: "پنجشنبه", time: "۱۱:۰۰ – ۱۱:۵۰", coach: "مهسا رضایی", spotsLeft: 4 },
    ],
  },
  {
    slug: "conditioning",
    category: "strength",
    englishLabel: "CONDITIONING",
    accent: "yellow",
    labelTone: "orange",
    title: "آمادگی جسمانی",
    duration: "۶۰ دقیقه",
    level: "متوسط تا پیشرفته",
    intensity: "بالا",
    shortDescription: "ترکیب قدرت، سرعت و توان انفجاری ویژه بانوان",
    fullDescription:
      "ترکیبی هوشمندانه از تمرینات فانکشنال، کار با سورتمه تمرینی و حمل وزن برای ساختن بدنی چابک، پرتوان و آماده برای چالش‌های روزمره. تمرینی هدفمند برای خروج از فلات ورزشی و تجربه پیشرفت ملموس.",
    imageKey: "program-conditioning",
    imageAlt: "سورتمه تمرینی و پیست چمن مصنوعی در باشگاه دات",
    coachId: "sara",
    coachName: "سارا محمدی",
    hall: "لاین فانکشنال",
    benefits: [
      "ارتقای توان انفجاری، چابکی و هماهنگی عصب و عضله",
      "افزایش ظرفیت کاری بدن در تمرینات سنگین‌تر",
      "ترکیب عضله‌سازی و چربی‌سوزی در یک برنامه منسجم",
      "تنوع بالا در ایستگاه‌های تمرینی بدون افت کیفیت",
    ],
    equipment: ["سورتمه تمرینی", "پیست چمن مصنوعی", "مدیسن‌بال", "کتل‌بل"],
    scheduleSummary: [
      { day: "دوشنبه", time: "۱۸:۰۰ – ۱۹:۰۰", coach: "سارا محمدی", spotsLeft: 3 },
      { day: "چهارشنبه", time: "۱۶:۳۰ – ۱۷:۳۰", coach: "نیلوفر کریمی", spotsLeft: 2 },
      { day: "جمعه", time: "۱۰:۳۰ – ۱۱:۳۰", coach: "سارا محمدی", spotsLeft: 4 },
    ],
  },
];

export const WEEKLY_DAYS = [
  { id: "sat", label: "شنبه" },
  { id: "sun", label: "یکشنبه" },
  { id: "mon", label: "دوشنبه" },
  { id: "tue", label: "سه‌شنبه" },
];

export const SCHEDULE_BY_DAY = {
  sat: [
    {
      id: "sat-1",
      time: "۰۹:۰۰ – ۱۰:۳۰",
      title: "بدنسازی پایه و فرم‌دهی",
      programSlug: "strength-sculpt",
      coach: "سارا محمدی",
      hall: "سالن اصلی",
      capacity: 12,
      enrolled: 9,
      statusLabel: "ظرفیت باز",
      statusTone: "lime",
      dotTone: "yellow",
      barStyle: "neon",
    },
    {
      id: "sat-2",
      time: "۱۶:۳۰ – ۱۷:۳۰",
      title: "اینتروال چربی‌سوزی (HIIT)",
      programSlug: "hiit-burn",
      coach: "نیلوفر کریمی",
      hall: "سالن گروهی",
      capacity: 12,
      enrolled: 10,
      statusLabel: "۲ نفر مانده",
      statusTone: "amber",
      dotTone: "primary",
      barStyle: "primary",
    },
    {
      id: "sat-3",
      time: "۱۸:۳۰ – ۲۰:۰۰",
      title: "قدرتی پیشرفته و کُر",
      programSlug: "strength-sculpt",
      coach: "سارا محمدی",
      hall: "سالن اصلی",
      capacity: 8,
      enrolled: 4,
      statusLabel: "۴ از ۸",
      statusTone: "yellow",
      dotTone: "yellow",
      barStyle: "neon",
    },
  ],
  sun: [
    {
      id: "sun-1",
      time: "۱۰:۰۰ – ۱۰:۵۰",
      title: "تقویت کُر و حرکات اصلاحی",
      programSlug: "core-posture",
      coach: "مهسا رضایی",
      hall: "استودیو اصلاحی",
      capacity: 10,
      enrolled: 5,
      statusLabel: "ظرفیت باز",
      statusTone: "lime",
      dotTone: "yellow",
      barStyle: "neon",
    },
    {
      id: "sun-2",
      time: "۱۷:۰۰ – ۱۷:۴۵",
      title: "چربی‌سوزی و استقامت (HIIT)",
      programSlug: "hiit-burn",
      coach: "نیلوفر کریمی",
      hall: "سالن گروهی",
      capacity: 12,
      enrolled: 8,
      statusLabel: "۴ از ۱۲",
      statusTone: "yellow",
      dotTone: "primary",
      barStyle: "primary",
    },
    {
      id: "sun-3",
      time: "۱۹:۰۰ – ۲۰:۱۵",
      title: "تمرین قدرتی آزاد بانوان",
      programSlug: "strength-sculpt",
      coach: "سارا محمدی",
      hall: "سالن اصلی",
      capacity: 10,
      enrolled: 9,
      statusLabel: "۱ نفر مانده",
      statusTone: "amber",
      dotTone: "yellow",
      barStyle: "primary",
    },
  ],
  mon: [
    {
      id: "mon-1",
      time: "۰۹:۰۰ – ۱۰:۳۰",
      title: "بدنسازی پایه و فرم‌دهی",
      programSlug: "strength-sculpt",
      coach: "سارا محمدی",
      hall: "سالن اصلی",
      capacity: 12,
      enrolled: 8,
      statusLabel: "ظرفیت باز",
      statusTone: "lime",
      dotTone: "yellow",
      barStyle: "neon",
    },
    {
      id: "mon-2",
      time: "۱۸:۰۰ – ۱۹:۰۰",
      title: "آمادگی جسمانی و سورتمه",
      programSlug: "conditioning",
      coach: "سارا محمدی",
      hall: "لاین فانکشنال",
      capacity: 10,
      enrolled: 7,
      statusLabel: "۳ نفر مانده",
      statusTone: "yellow",
      dotTone: "primary",
      barStyle: "neon",
    },
    {
      id: "mon-3",
      time: "۱۹:۳۰ – ۲۰:۳۰",
      title: "اصلاح پاسچر و کششی",
      programSlug: "core-posture",
      coach: "مهسا رضایی",
      hall: "استودیو اصلاحی",
      capacity: 10,
      enrolled: 6,
      statusLabel: "ظرفیت باز",
      statusTone: "lime",
      dotTone: "yellow",
      barStyle: "primary",
    },
  ],
  tue: [
    {
      id: "tue-1",
      time: "۱۰:۰۰ – ۱۰:۵۰",
      title: "تقویت کُر و ثبات ستون فقرات",
      programSlug: "core-posture",
      coach: "مهسا رضایی",
      hall: "استودیو اصلاحی",
      capacity: 10,
      enrolled: 7,
      statusLabel: "۳ نفر مانده",
      statusTone: "yellow",
      dotTone: "yellow",
      barStyle: "neon",
    },
    {
      id: "tue-2",
      time: "۱۶:۳۰ – ۱۷:۳۰",
      title: "اینتروال چربی‌سوزی (HIIT)",
      programSlug: "hiit-burn",
      coach: "نیلوفر کریمی",
      hall: "سالن گروهی",
      capacity: 12,
      enrolled: 11,
      statusLabel: "۱ نفر مانده",
      statusTone: "amber",
      dotTone: "primary",
      barStyle: "primary",
    },
    {
      id: "tue-3",
      time: "۱۸:۳۰ – ۲۰:۰۰",
      title: "فرم‌دهی پایین‌تنه و قدرت",
      programSlug: "strength-sculpt",
      coach: "سارا محمدی",
      hall: "سالن اصلی",
      capacity: 10,
      enrolled: 5,
      statusLabel: "ظرفیت باز",
      statusTone: "lime",
      dotTone: "yellow",
      barStyle: "neon",
    },
  ],
};

export const WHY_DOT_REASONS = [
  {
    number: "۰۱",
    tone: "yellow",
    title: "فضای کاملاً اختصاصی بانوان",
    description:
      "معماری مدرن با نورپردازی نئون گرم و محیطی آرام برای تمرکز کامل روی تکنیک و پیشرفت شخصی.",
  },
  {
    number: "۰۲",
    tone: "orange",
    title: "نظارت مستقیم مربی در تمام سانس‌ها",
    description:
      "اصلاح فرم حرکات، جلوگیری از آسیب و تنظیم وزنه‌ها متناسب با توان واقعی شما.",
  },
  {
    number: "۰۳",
    tone: "yellow",
    title: "تجهیزات استاندارد بدنسازی و هوازی",
    description:
      "تردمیل‌های حرفه‌ای، رک اسکوات، هالترهای المپیک و دمبل‌های نگهداری‌شده و تمیز.",
  },
  {
    number: "۰۴",
    tone: "orange",
    title: "شروع مطمئن برای مبتدی‌ها",
    description:
      "جلسه معارفه و ارزیابی اولیه بدون نیاز به سابقه قبلی در باشگاه.",
  },
];

export const COACHES = [
  {
    id: "sara",
    initials: "س.م",
    tone: "yellow",
    name: "سارا محمدی",
    shift: "سانس صبح و عصر",
    bio: "مربی رسمی فدراسیون بدنسازی · طراحی برنامه هایپرتروفی و قدرتی بانوان",
    tags: ["قدرتی", "فرم‌دهی"],
  },
  {
    id: "niloufar",
    initials: "ن.ک",
    tone: "orange",
    name: "نیلوفر کریمی",
    shift: "سانس عصر",
    bio: "متخصص آمادگی جسمانی و تمرینات اینتروال چربی‌سوزی ویژه بانوان",
    tags: ["HIIT", "استقامت"],
  },
  {
    id: "mahsa",
    initials: "م.ر",
    tone: "yellow",
    name: "مهسا رضایی",
    shift: "سانس صبح",
    bio: "کارشناس حرکات اصلاحی و تقویت عضلات مرکزی برای پیشگیری از کمردرد",
    tags: ["حرکات اصلاحی", "کُر"],
  },
];

export const GALLERY_ITEMS = [
  {
    id: "arches-rack",
    imageKey: "gym-interior",
    alt: "نمای داخلی سالن دات با آینه‌های نئونی زرد و نارنجی",
    caption: "آینه‌های قوسی با نورپردازی نئون زرد و نارنجی و رک اسکوات در دیوار بتنی مات",
    featured: true,
    warmFilter: false,
  },
  {
    id: "studio-treadmills",
    imageKey: "studio-arches",
    alt: "تجهیزات تمرینی و تردمیل‌ها در نور گرم نئون باشگاه",
    caption: "ردیف تردمیل‌ها و دمبل‌های نارنجی‌رنگ در کنار قوس‌های نورانی باشگاه دات",
    warmFilter: false,
  },
  {
    id: "dumbbells",
    imageKey: "gallery-dumbbells",
    alt: "ردیف دمبل‌های فولادی باشگاه",
    caption: "مجموعه کامل دمبل‌های فولادی با آج استاندارد",
    warmFilter: true,
  },
  {
    id: "rack",
    imageKey: "program-strength",
    alt: "میله هالتر و صفحات وزنه",
    caption: "رک اسکوات و هالترهای المپیک برای تمرینات قدرتی اصولی",
    warmFilter: true,
  },
  {
    id: "rope",
    imageKey: "program-hiit",
    alt: "طناب تمرینی بتل‌روپ",
    caption: "ایستگاه تمرینات اینتروال و بتل‌روپ",
    warmFilter: true,
  },
];

export const MEMBERSHIP_PLANS = [
  {
    code: "open-gym",
    title: "شهریه ماهانه آزاد (بانوان)",
    fullTitle: "عضویت آزاد بانوان (Open Gym)",
    subtitle: "دسترسی کامل به سالن بدنسازی در تمام ساعات کاری (۸ تا ۲۲)",
    buttonLabel: "استعلام و ثبت‌نام",
    featured: false,
    monthlyPrice: 1450000,
    quarterlyPrice: 3700000,
    monthlyFormatted: "۱٬۴۵۰٬۰۰۰",
    quarterlyFormatted: "۳٬۷۰۰٬۰۰۰",
  },
  {
    code: "signature-dot",
    title: "کلاس‌های گروهی (۱۲ جلسه)",
    fullTitle: "کلاس‌های گروهی (۱۲ جلسه · Signature Dot)",
    subtitle: "اینتروال، چربی‌سوزی و کُر با مربی گروهی در سانس مشخص",
    buttonLabel: "استعلام و ثبت‌نام",
    featured: false,
    monthlyPrice: 2200000,
    quarterlyPrice: 5600000,
    monthlyFormatted: "۲٬۲۰۰٬۰۰۰",
    quarterlyFormatted: "۵٬۶۰۰٬۰۰۰",
  },
  {
    code: "private-vip",
    title: "مربیگری خصوصی (Private)",
    fullTitle: "مربیگری خصوصی (Private VIP)",
    subtitle: "طراحی برنامه اختصاصی + حضور مستقیم مربی در تمام جلسات",
    buttonLabel: "هماهنگی جلسه اول",
    featured: true,
    monthlyPrice: 4800000,
    quarterlyPrice: 12200000,
    monthlyFormatted: "۴٬۸۰۰٬۰۰۰",
    quarterlyFormatted: "۱۲٬۲۰۰٬۰۰۰",
  },
];

/** Convert Persian/Arabic numerals to ASCII digits for API normalization. */
export function normalizeDigits(value = "") {
  const persian = "۰۱۲۳۴۵۶۷۸۹";
  const arabic = "٠١٢٣٤٥٦٧٨٩";
  return String(value).replace(/[۰-۹٠-٩]/g, (ch) => {
    const p = persian.indexOf(ch);
    if (p >= 0) return String(p);
    const a = arabic.indexOf(ch);
    return a >= 0 ? String(a) : ch;
  });
}

/** Convert ASCII digits to Persian digits for consistent UI display. */
export function toPersianDigits(value = "") {
  const persian = "۰۱۲۳۴۵۶۷۸۹";
  return String(value).replace(/\d/g, (ch) => persian[Number(ch)]);
}

/** Basic Iranian mobile validation accepting Persian or ASCII digits. */
export function isValidIranPhone(raw = "") {
  const clean = normalizeDigits(raw).replace(/[\s\-()]/g, "");
  return /^(?:\+98|0098|0)?9\d{9}$/.test(clean);
}

/* ----------------------------------------------------------------------------
   Extended Data for Dedicated Subpages
   (Programs, Schedule, Gallery, Membership, Contact)
   ---------------------------------------------------------------------------- */

export const PROGRAM_GOALS = [
  {
    id: "sculpt",
    label: "قدرت و فرم‌دهی عضلات",
    subtitle: "افزایش قدرت پایه، تناسب بدن و تراکم استخوان",
    programSlug: "strength-sculpt",
  },
  {
    id: "burn",
    label: "چربی‌سوزی و استقامت",
    subtitle: "افزایش متابولیسم و کالری‌سوزی در ۴۵ دقیقه",
    programSlug: "hiit-burn",
  },
  {
    id: "posture",
    label: "اصلاح پاسچر و آرامش کمر",
    subtitle: "تقویت عضلات عمقی مرکزی و کنترل حرکت",
    programSlug: "core-posture",
  },
  {
    id: "power",
    label: "چابکی و توان انفجاری",
    subtitle: "ترکیب قدرت و سرعت برای خروج از فلات تمرینی",
    programSlug: "conditioning",
  },
  {
    id: "beginner-start",
    label: "شروع امن بدون سابقه قبلی",
    subtitle: "یادگیری اصولی حرکات پایه با وزنه سبک و نظارت نزدیک",
    programSlug: "strength-sculpt",
  },
  {
    id: "desk-relief",
    label: "رفع خشکی شانه و پشت‌میزنشینی",
    subtitle: "آزادسازی ستون فقرات و تقویت تثبیت‌کننده‌های مرکزی",
    programSlug: "core-posture",
  },
  {
    id: "energy-boost",
    label: "افزایش انرژی و روحیه روزانه",
    subtitle: "کلاس گروهی پرانرژی برای کاهش استرس و خواب بهتر",
    programSlug: "hiit-burn",
  },
  {
    id: "athletic-plateau",
    label: "عبور از استاپ وزنی و رکورد",
    subtitle: "ایستگاه‌های ترکیبی فانکشنال برای شوک مثبت به بدن",
    programSlug: "conditioning",
  },
];

export const PROGRAM_METRICS = {
  "strength-sculpt": { strength: 5, cardio: 2, technique: 4, beginner: 5, calories: "۳۵۰–۴۵۰" },
  "hiit-burn": { strength: 3, cardio: 5, technique: 3, beginner: 4, calories: "۴۸۰–۶۲۰" },
  "core-posture": { strength: 2, cardio: 1, technique: 5, beginner: 5, calories: "۲۰۰–۲۸۰" },
  conditioning: { strength: 4, cardio: 4, technique: 4, beginner: 3, calories: "۴۲۰–۵۶۰" },
};

export const PROGRAM_DETAIL_EXTRAS = {
  "strength-sculpt": {
    bestFor: [
      "بانوانی که می‌خواهند بدون حجم‌گیری غیرطبیعی، فرم بدن سفت و متعادل بسازند",
      "افرادی که به دنبال یادگیری اصولی اسکوات، ددلیفت و پرس با هالتر هستند",
      "کسانی که قصد افزایش متابولیسم پایه و تراکم استخوان را دارند",
    ],
    bringItems: ["کفش تخت یا تمرینی با ثبات", "بطری آب شخصی", "حوله کوچک سالن", "دفترچه یا یادداشت ثبت وزنه‌ها"],
    sessionFlow: [
      { phase: "گرم‌کردن فعال", duration: "۱۰ دقیقه", detail: "تحرک مفاصل لگن، شانه و فعال‌سازی عضلات میان‌تنه با کش مقاومتی." },
      { phase: "حرکت اصلی ترکیبی", duration: "۲۰ دقیقه", detail: "اجرای اسکوات، ددلیفت رومانیایی یا پرس با کنترل سرعت و اصلاح فرم مربی." },
      { phase: "تکمیلی و فرم‌دهی", duration: "۲۰ دقیقه", detail: "ست‌های هدفمند پایین‌تنه، بالاتنه و سیم‌کش با وزنه‌های استاندارد متناسب با سطح شما." },
      { phase: "سردکردن و تنفس", duration: "۱۰ دقیقه", detail: "کشش ایستا برای کاهش گرفتگی عضلات و بازگشت ضربان قلب به حالت آرام." },
    ],
    coachNote: "پیشرفت در برنامه قدرتی با افزایش تدریجی و دقیق فشار به‌دست می‌آید، نه خستگی بیش‌ازحد در جلسه اول.",
  },
  "hiit-burn": {
    bestFor: [
      "بانوانی که زمان محدودی دارند و دنبال حداکثر بازده در ۴۵ دقیقه هستند",
      "افرادی که از تمرینات یکنواخت تردمیل خسته شده‌اند",
      "کسانی که می‌خواهند استقامت قلبی‌تنفسی و چربی‌سوزی را همزمان بالا ببرند",
    ],
    bringItems: ["کفش رانینگ یا کراس‌ترینینگ سبک", "بطری آب خنک", "حوله جذب عرق", "لباس ورزشی تنفسی"],
    sessionFlow: [
      { phase: "بیدارکردن سیستم قلبی", duration: "۷ دقیقه", detail: "حرکات هوازی سبک و پرش‌های کم‌فشار برای بالا بردن دمای بدن." },
      { phase: "مدار تناوبی اول", duration: "۱۵ دقیقه", detail: "بازه‌های ۳۰ ثانیه کار / ۲۰ ثانیه استراحت با بتل‌روپ، باکس و کتل‌بل." },
      { phase: "مدار تناوبی دوم", duration: "۱۵ دقیقه", detail: "ترکیب چابکی، اسلم مدیسن‌بال و حرکات وزن بدن متناسب با سطح هر نفر." },
      { phase: "بازگشت به آرامش", duration: "۸ دقیقه", detail: "کنترل تنفس دیافراگمی و کشش پایین‌تنه و شانه‌ها." },
    ],
    coachNote: "هر حرکت نسخه کم‌فشار (بدون پرش) هم دارد تا همه اعضا با خیال راحت و در ریتم خودشان تمرین کنند.",
  },
  "core-posture": {
    bestFor: [
      "افرادی که کار اداری یا مطالعه طولانی‌مدت دارند و خشکی گردن و کمر حس می‌کنند",
      "بانوانی که به دنبال شروعی آرام و بدون فشار روی مفاصل هستند",
      "ورزشکارانی که می‌خواهند ثبات میان‌تنه خود را برای لیفت‌های سنگین‌تر تقویت کنند",
    ],
    bringItems: ["لباس کشی و راحت", "جوراب ضدلغزش یا تمرین بدون کفش روی مت", "بطری آب شخصی", "حوله کوچک"],
    sessionFlow: [
      { phase: "تنفس و آگاهی بدنی", duration: "۸ دقیقه", detail: "تمرین تنفس ۳۶۰ درجه و تنظیم هم‌راستایی لگن و قفسه سینه." },
      { phase: "ثبات عمقی کُر", duration: "۱۸ دقیقه", detail: "تمرینات کنترل‌شده روی مت با مینی‌بند و توپ پیلاتس برای عضلات عمقی شکم." },
      { phase: "اصلاح پاسچر و شانه", duration: "۱۶ دقیقه", detail: "تقویت عضلات بین‌کتفی، باسن و تثبیت‌کننده‌های ستون فقرات." },
      { phase: "رهایش و فوم رولر", duration: "۸ دقیقه", detail: "ماساژ آرام بافت عضلانی با فوم رولر و کشش‌های طولانی و آرام." },
    ],
    coachNote: "کیفیت هر تکرار در این کلاس بسیار مهم‌تر از تعداد آن است؛ آرام و دقیق حرکت می‌کنیم.",
  },
  conditioning: {
    bestFor: [
      "اعضایی که حداقل یک ماه سابقه تمرین منظم دارند و دنبال چالش جدید هستند",
      "بانوانی که ترکیبی از قدرت، سرعت و استقامت را در یک جلسه می‌خواهند",
      "کسانی که از ایستگاه‌های متنوع و انرژی گروهی انگیزه می‌گیرند",
    ],
    bringItems: ["کفش تمرینی پایدار و انعطاف‌پذیر", "بطری آب و الکترولیت سبک", "حوله سالن", "مچ‌بند یا دستکش تمرینی (اختیاری)"],
    sessionFlow: [
      { phase: "تحرک و آماده‌سازی عصبی", duration: "۱۰ دقیقه", detail: "درل‌های پویا برای آمادگی زانو، مچ پا، لگن و واکنش سریع." },
      { phase: "ایستگاه قدرت و حمل", duration: "۲۰ دقیقه", detail: "هل‌دادن سورتمه تمرینی، حمل وزن (Farmer Carry) و کتل‌بل." },
      { phase: "فینیشر متابولیک", duration: "۲۰ دقیقه", detail: "مدار زمان‌بندی‌شده ترکیبی برای افزایش ظرفیت کاری کل بدن." },
      { phase: "ریکاوری و کشش", duration: "۱۰ دقیقه", detail: "کاهش تدریجی ضربان و کشش عضلات درگیر در پیست و زون قدرت." },
    ],
    coachNote: "در این برنامه با ثبت زمان و وزنه در هر ماه، پیشرفت واقعی خود را به‌صورت عددی می‌بینید.",
  },
};

export const FIRST_VISIT_STEPS = [
  {
    number: "۰۱",
    title: "جلسه معارفه و ارزیابی",
    detail: "بررسی وضعیت پاسچر، سوابق حرکتی و هدف شخصی شما در ۲۰ دقیقه با مربی.",
    tone: "yellow",
  },
  {
    number: "۰۲",
    title: "چیدمان مسیر و سانس",
    detail: "پیشنهاد ترکیب مناسب کلاس‌ها و ساعات کم‌تراکم متناسب با برنامه روزانه شما.",
    tone: "orange",
  },
  {
    number: "۰۳",
    title: "آشنایی با دستگاه‌ها",
    detail: "آموزش ایمن تنظیم صندلی، دامنه حرکتی و انتخاب وزنه‌ی شروع در محیط آرام.",
    tone: "yellow",
  },
  {
    number: "۰۴",
    title: "تثبیت ریتم دو هفته اول",
    detail: "هماهنگی ۲ تا ۳ جلسه منظم هفتگی با تمرکز روی تنفس صحیح و ریکاوری کافی.",
    tone: "orange",
  },
  {
    number: "۰۵",
    title: "ثبت رکوردها و پایش ماهانه",
    detail: "بازبینی پیشرفت قدرت، استقامت و سایز در پایان هر ماه توسط مربی مسئول.",
    tone: "yellow",
  },
  {
    number: "۰۶",
    title: "به‌روزرسانی برنامه بعدی",
    detail: "افزایش هوشمندانه شدت یا تنوع ایستگاه‌ها برای جلوگیری از فلات تمرینی.",
    tone: "orange",
  },
];

export const FULL_WEEKLY_DAYS = [
  { id: "sat", label: "شنبه", short: "ش" },
  { id: "sun", label: "یکشنبه", short: "ی" },
  { id: "mon", label: "دوشنبه", short: "د" },
  { id: "tue", label: "سه‌شنبه", short: "س" },
  { id: "wed", label: "چهارشنبه", short: "چ" },
  { id: "thu", label: "پنجشنبه", short: "پ" },
  { id: "fri", label: "جمعه", short: "ج" },
];

export const SHIFT_BANDS = [
  { id: "morning", label: "صبح", range: "۰۸:۰۰ – ۱۲:۰۰" },
  { id: "afternoon", label: "عصر", range: "۱۶:۰۰ – ۱۹:۰۰" },
  { id: "evening", label: "شب", range: "۱۹:۰۰ – ۲۲:۰۰" },
];

export const FULL_WEEKLY_SCHEDULE = [
  { id: "s-sat-1", day: "sat", shift: "morning", time: "۰۹:۰۰ – ۱۰:۳۰", title: "بدنسازی پایه و فرم‌دهی", programSlug: "strength-sculpt", category: "strength", coachId: "sara", coach: "سارا محمدی", hall: "سالن اصلی", capacity: 12, enrolled: 9 },
  { id: "s-sat-4", day: "sat", shift: "morning", time: "۱۱:۰۰ – ۱۱:۵۰", title: "بیداری عضلات کُر و کشش", programSlug: "core-posture", category: "core", coachId: "mahsa", coach: "مهسا رضایی", hall: "استودیو اصلاحی", capacity: 10, enrolled: 4 },
  { id: "s-sat-2", day: "sat", shift: "afternoon", time: "۱۶:۳۰ – ۱۷:۳۰", title: "اینتروال چربی‌سوزی (HIIT)", programSlug: "hiit-burn", category: "hiit", coachId: "niloufar", coach: "نیلوفر کریمی", hall: "سالن گروهی", capacity: 12, enrolled: 10 },
  { id: "s-sat-5", day: "sat", shift: "afternoon", time: "۱۷:۴۵ – ۱۸:۴۵", title: "تمرین ایستگاهی فانکشنال", programSlug: "conditioning", category: "strength", coachId: "niloufar", coach: "نیلوفر کریمی", hall: "لاین فانکشنال", capacity: 10, enrolled: 7 },
  { id: "s-sat-3", day: "sat", shift: "evening", time: "۱۹:۰۰ – ۲۰:۳۰", title: "قدرتی پیشرفته و کُر", programSlug: "strength-sculpt", category: "strength", coachId: "sara", coach: "سارا محمدی", hall: "سالن اصلی", capacity: 8, enrolled: 4 },

  { id: "s-sun-1", day: "sun", shift: "morning", time: "۱۰:۰۰ – ۱۰:۵۰", title: "تقویت کُر و اصلاحی", programSlug: "core-posture", category: "core", coachId: "mahsa", coach: "مهسا رضایی", hall: "استودیو اصلاحی", capacity: 10, enrolled: 5 },
  { id: "s-sun-4", day: "sun", shift: "morning", time: "۱۱:۱۵ – ۱۲:۰۰", title: "کاردیو اینتروال صبحگاهی", programSlug: "hiit-burn", category: "hiit", coachId: "niloufar", coach: "نیلوفر کریمی", hall: "سالن گروهی", capacity: 12, enrolled: 6 },
  { id: "s-sun-2", day: "sun", shift: "afternoon", time: "۱۷:۰۰ – ۱۷:۴۵", title: "چربی‌سوزی و استقامت", programSlug: "hiit-burn", category: "hiit", coachId: "niloufar", coach: "نیلوفر کریمی", hall: "سالن گروهی", capacity: 12, enrolled: 8 },
  { id: "s-sun-3", day: "sun", shift: "evening", time: "۱۹:۰۰ – ۲۰:۱۵", title: "تمرین قدرتی آزاد بانوان", programSlug: "strength-sculpt", category: "strength", coachId: "sara", coach: "سارا محمدی", hall: "سالن اصلی", capacity: 10, enrolled: 9 },
  { id: "s-sun-5", day: "sun", shift: "evening", time: "۲۰:۳۰ – ۲۱:۲۰", title: "رهایش کمر و فوم‌رولر", programSlug: "core-posture", category: "core", coachId: "mahsa", coach: "مهسا رضایی", hall: "استودیو اصلاحی", capacity: 10, enrolled: 3 },

  { id: "s-mon-1", day: "mon", shift: "morning", time: "۰۹:۰۰ – ۱۰:۳۰", title: "بدنسازی پایه و فرم‌دهی", programSlug: "strength-sculpt", category: "strength", coachId: "sara", coach: "سارا محمدی", hall: "سالن اصلی", capacity: 12, enrolled: 8 },
  { id: "s-mon-4", day: "mon", shift: "morning", time: "۱۰:۴۵ – ۱۱:۳۵", title: "تعادل، لگن و کف لگن", programSlug: "core-posture", category: "core", coachId: "mahsa", coach: "مهسا رضایی", hall: "استودیو اصلاحی", capacity: 10, enrolled: 5 },
  { id: "s-mon-2", day: "mon", shift: "afternoon", time: "۱۸:۰۰ – ۱۹:۰۰", title: "آمادگی جسمانی و سورتمه", programSlug: "conditioning", category: "strength", coachId: "sara", coach: "سارا محمدی", hall: "لاین فانکشنال", capacity: 10, enrolled: 7 },
  { id: "s-mon-3", day: "mon", shift: "evening", time: "۱۹:۳۰ – ۲۰:۳۰", title: "اصلاح پاسچر و کششی", programSlug: "core-posture", category: "core", coachId: "mahsa", coach: "مهسا رضایی", hall: "استودیو اصلاحی", capacity: 10, enrolled: 6 },
  { id: "s-mon-5", day: "mon", shift: "evening", time: "۲۰:۳۰ – ۲۱:۱۵", title: "HIIT شبانه و بتل‌روپ", programSlug: "hiit-burn", category: "hiit", coachId: "niloufar", coach: "نیلوفر کریمی", hall: "سالن گروهی", capacity: 12, enrolled: 10 },

  { id: "s-tue-1", day: "tue", shift: "morning", time: "۱۰:۰۰ – ۱۰:۵۰", title: "ثبات ستون فقرات و کُر", programSlug: "core-posture", category: "core", coachId: "mahsa", coach: "مهسا رضایی", hall: "استودیو اصلاحی", capacity: 10, enrolled: 7 },
  { id: "s-tue-4", day: "tue", shift: "morning", time: "۱۱:۰۰ – ۱۲:۰۰", title: "قدرتی بالاتنه و اصلاح فرم", programSlug: "strength-sculpt", category: "strength", coachId: "sara", coach: "سارا محمدی", hall: "سالن اصلی", capacity: 10, enrolled: 5 },
  { id: "s-tue-2", day: "tue", shift: "afternoon", time: "۱۶:۳۰ – ۱۷:۳۰", title: "اینتروال چربی‌سوزی (HIIT)", programSlug: "hiit-burn", category: "hiit", coachId: "niloufar", coach: "نیلوفر کریمی", hall: "سالن گروهی", capacity: 12, enrolled: 11 },
  { id: "s-tue-3", day: "tue", shift: "evening", time: "۱۹:۰۰ – ۲۰:۳۰", title: "فرم‌دهی پایین‌تنه و قدرت", programSlug: "strength-sculpt", category: "strength", coachId: "sara", coach: "سارا محمدی", hall: "سالن اصلی", capacity: 10, enrolled: 5 },
  { id: "s-tue-5", day: "tue", shift: "evening", time: "۲۰:۱۵ – ۲۱:۱۵", title: "چابکی و توان انفجاری", programSlug: "conditioning", category: "strength", coachId: "niloufar", coach: "نیلوفر کریمی", hall: "لاین فانکشنال", capacity: 10, enrolled: 8 },

  { id: "s-wed-1", day: "wed", shift: "morning", time: "۰۹:۳۰ – ۱۰:۳۰", title: "تمرین آزاد با نظارت مربی", programSlug: "strength-sculpt", category: "strength", coachId: "sara", coach: "سارا محمدی", hall: "سالن اصلی", capacity: 12, enrolled: 6 },
  { id: "s-wed-4", day: "wed", shift: "morning", time: "۱۱:۰۰ – ۱۱:۵۰", title: "کشش عمیق و موبیلیتی", programSlug: "core-posture", category: "core", coachId: "mahsa", coach: "مهسا رضایی", hall: "استودیو اصلاحی", capacity: 10, enrolled: 4 },
  { id: "s-wed-2", day: "wed", shift: "afternoon", time: "۱۶:۳۰ – ۱۷:۳۰", title: "آمادگی جسمانی و چابکی", programSlug: "conditioning", category: "strength", coachId: "niloufar", coach: "نیلوفر کریمی", hall: "لاین فانکشنال", capacity: 10, enrolled: 8 },
  { id: "s-wed-3", day: "wed", shift: "evening", time: "۱۹:۰۰ – ۲۰:۳۰", title: "قدرتی ترکیبی و هالتر", programSlug: "strength-sculpt", category: "strength", coachId: "sara", coach: "سارا محمدی", hall: "سالن اصلی", capacity: 10, enrolled: 8 },

  { id: "s-thu-3", day: "thu", shift: "morning", time: "۰۹:۰۰ – ۱۰:۱۵", title: "بدنسازی فول‌بادی بانوان", programSlug: "strength-sculpt", category: "strength", coachId: "sara", coach: "سارا محمدی", hall: "سالن اصلی", capacity: 12, enrolled: 9 },
  { id: "s-thu-1", day: "thu", shift: "morning", time: "۱۱:۰۰ – ۱۱:۵۰", title: "کُر آرام و ریکاوری فعال", programSlug: "core-posture", category: "core", coachId: "mahsa", coach: "مهسا رضایی", hall: "استودیو اصلاحی", capacity: 10, enrolled: 6 },
  { id: "s-thu-2", day: "thu", shift: "afternoon", time: "۱۷:۰۰ – ۱۷:۴۵", title: "اینتروال پایانی هفته", programSlug: "hiit-burn", category: "hiit", coachId: "niloufar", coach: "نیلوفر کریمی", hall: "سالن گروهی", capacity: 12, enrolled: 9 },
  { id: "s-thu-4", day: "thu", shift: "evening", time: "۱۹:۱۵ – ۲۰:۱۵", title: "آمادگی جسمانی و سورتمه", programSlug: "conditioning", category: "strength", coachId: "sara", coach: "سارا محمدی", hall: "لاین فانکشنال", capacity: 10, enrolled: 6 },

  { id: "s-fri-1", day: "fri", shift: "morning", time: "۱۰:۳۰ – ۱۱:۳۰", title: "آمادگی جسمانی جمعه", programSlug: "conditioning", category: "strength", coachId: "sara", coach: "سارا محمدی", hall: "لاین فانکشنال", capacity: 10, enrolled: 6 },
  { id: "s-fri-2", day: "fri", shift: "afternoon", time: "۱۶:۳۰ – ۱۷:۲۰", title: "کُر، تنفس و ریکاوری هفته", programSlug: "core-posture", category: "core", coachId: "mahsa", coach: "مهسا رضایی", hall: "استودیو اصلاحی", capacity: 10, enrolled: 5 },
  { id: "s-fri-3", day: "fri", shift: "evening", time: "۱۹:۰۰ – ۱۹:۴۵", title: "چربی‌سوزی سبک پایان هفته", programSlug: "hiit-burn", category: "hiit", coachId: "niloufar", coach: "نیلوفر کریمی", hall: "سالن گروهی", capacity: 12, enrolled: 7 },
];

export const SCHEDULE_RULES = [
  {
    code: "۰۱",
    title: "سقف ظرفیت کنترل‌شده",
    text: "هر سانس گروهی حداکثر ۸ تا ۱۲ نفر ظرفیت دارد تا مربی فرصت اصلاح تکنیک تک‌تک اعضا را داشته باشد.",
  },
  {
    code: "۰۲",
    title: "حضور ۱۰ دقیقه زودتر",
    text: "برای گرم‌کردن کوتاه و آماده شدن روی ایستگاه تمرینی، لطفاً ۱۰ دقیقه قبل از شروع سانس در سالن باشید.",
  },
  {
    code: "۰۳",
    title: "جابه‌جایی آزاد سانس",
    text: "اگر در روز ثبت‌نام‌شده امکان حضور ندارید، تا ۴ ساعت قبل با پذیرش هماهنگ کنید تا جایگزین شود.",
  },
  {
    code: "۰۴",
    title: "کفش و حوله اختصاصی سالن",
    text: "برای حفظ بهداشت و ایمنی کفپوش لاستیکی، استفاده از کفش ورزشی تمیز مخصوص داخل سالن و حوله شخصی الزامی است.",
  },
  {
    code: "۰۵",
    title: "لیست انتظار خودکار",
    text: "در سانس‌هایی که ظرفیت آن‌ها تکمیل شده است، می‌توانید در لیست انتظار ثبت شوید تا به‌محض آزادشدن جا مطلع شوید.",
  },
  {
    code: "۰۶",
    title: "هماهنگی برای آسیب یا محدودیت",
    text: "پیش از شروع کلاس، هرگونه درد زانو، کمر یا محدودیت حرکتی را به مربی اطلاع دهید تا حرکت جایگزین تعریف شود.",
  },
];

export const EXHIBITION_CATEGORIES = [
  { id: "all", label: "همه تابلوها" },
  { id: "architecture", label: "معماری و نور" },
  { id: "strength", label: "قدرتی و آهن" },
  { id: "functional", label: "فانکشنال و استقامت" },
];

export const EXHIBITION_PLATES = [
  {
    id: "plate-01",
    plateNo: "01",
    category: "architecture",
    imageKey: "gym-interior",
    title: "قوس‌های نورانی دیوار اصلی",
    zone: "سالن اصلی · دیوار بتنی مات",
    lighting: "نئون زرد و نارنجی گرم ۲۷۰۰K",
    alt: "نمای داخلی سالن دات با آینه‌های قوسی نئون زرد و نارنجی",
    caption:
      "سه آینه قوسی بلند با هاله نئون گرم در برابر بافت بتنی مات؛ پس‌زمینه‌ای بدون شلوغی برای تمرکز کامل در تمرینات با وزنه آزاد.",
    warmFilter: false,
  },
  {
    id: "plate-02",
    plateNo: "02",
    category: "architecture",
    imageKey: "studio-arches",
    title: "ردیف هوازی در انعکاس آینه",
    zone: "بخش کاردیو · ورودی شمالی",
    lighting: "نور خطی محیطی و هاله قوسی",
    alt: "تردمیل‌ها و دمبل‌ها در نور گرم آینه‌های قوسی باشگاه دات",
    caption:
      "هم‌نشینی تردمیل‌های حرفه‌ای و ردیف دمبل‌های نارنجی در امتداد ریتم قوس‌های نوری برای ایجاد عمق و آرامش بصری.",
    warmFilter: false,
  },
  {
    id: "plate-03",
    plateNo: "03",
    category: "strength",
    imageKey: "program-strength",
    title: "ایستگاه اسکوات و هالتر المپیک",
    zone: "زون وزنه‌برداری آزاد",
    lighting: "نور نقطه‌ای بالا به پایین",
    alt: "رک اسکوات و هالتر المپیک با صفحات وزنه در سالن تمرین",
    caption:
      "رک فولادی سنگین و هالترهای استاندارد با کنرلینگ نرم و ایمنی کامل برای تمرینات پایه قدرتی بانوان.",
    warmFilter: true,
  },
  {
    id: "plate-04",
    plateNo: "04",
    category: "strength",
    imageKey: "gallery-dumbbells",
    title: "آج فولادی دمبل‌ها",
    zone: "قفسه آزاد میانی",
    lighting: "نور سایه‌دار زاویه‌دار",
    alt: "جزئیات آج فولادی ردیف دمبل‌های باشگاه دات",
    caption:
      "بازه‌ای پیوسته از دمبل‌های سبک تا سنگین با چیدمان منظم و دستگیره ضدلغزش برای پیشرفت تدریجی.",
    warmFilter: true,
  },
  {
    id: "plate-05",
    plateNo: "05",
    category: "functional",
    imageKey: "program-hiit",
    title: "بافت طناب بتل‌روپ",
    zone: "سالن گروهی · بخش HIIT",
    lighting: "نور کنتراست‌دار کم‌عمق",
    alt: "طناب بتل‌روپ روی کفپوش لاستیکی سیاه در باشگاه دات",
    caption:
      "طناب‌های تمرینی سنگین روی کفپوش لاستیکی جذب‌کننده صدا برای اجرای امن و پرانرژی تمرینات اینتروال.",
    warmFilter: true,
  },
  {
    id: "plate-06",
    plateNo: "06",
    category: "functional",
    imageKey: "program-core",
    title: "کتل‌بل‌های چدنی مات",
    zone: "استودیو اصلاحی و کُر",
    lighting: "نور جانبی ملایم",
    alt: "کتل‌بل‌های چدنی مرتب‌شده بر اساس وزن در استودیو کُر",
    caption:
      "سری کامل کتل‌بل از وزنه‌های پایه تا سنگین برای ساختن ثبات ستون فقرات و کنترل حرکتی دقیق.",
    warmFilter: true,
  },
  {
    id: "plate-07",
    plateNo: "07",
    category: "functional",
    imageKey: "program-conditioning",
    title: "لاین سورتمه و پیست چمن",
    zone: "مسیر فانکشنال",
    lighting: "نور متمرکز تونلی",
    alt: "سورتمه تمرینی روی پیست چمن مصنوعی تاریک با نور سقفی",
    caption:
      "مسیر اختصاصی هل‌دادن سورتمه و تمرینات توان انفجاری برای ارتقای استقامت و خروج از تمرین‌های تکراری.",
    warmFilter: true,
  },
  {
    id: "plate-08",
    plateNo: "08",
    category: "architecture",
    imageKey: "gym-interior",
    title: "توازن نور گرم در سانس شب",
    zone: "سالن اصلی · نمای زاویه‌دار",
    lighting: "نئون غیرمستقیم بدون خیرگی",
    alt: "زاویه جانبی آینه‌های قوسی در نور گرم سانس شب باشگاه دات",
    caption:
      "در ساعات عصر و شب، نورپردازی کنترل‌شده محیطی آرام و بدون تشعشع اضافی برای تمرین‌های تمرکزبالا فراهم می‌کند.",
    warmFilter: true,
  },
  {
    id: "plate-09",
    plateNo: "09",
    category: "strength",
    imageKey: "program-strength",
    title: "چیدمان صفحات وزنه‌برداری",
    zone: "زون هالتر و ددلیفت",
    lighting: "نور سقفی خطی متمرکز",
    alt: "نمای نزدیک صفحات وزنه و میله المپیک روی سکوی تمرین",
    caption:
      "صفحات کالیبره‌شده با روکش لاستیکی ضربه‌گیر برای تمرینات اسکوات، ددلیفت و پرس با کمترین لرزش و صدا.",
    warmFilter: false,
  },
  {
    id: "plate-10",
    plateNo: "10",
    category: "strength",
    imageKey: "gallery-dumbbells",
    title: "تقارن قفسه وزنه‌های آزاد",
    zone: "دیواره شرقی سالن",
    lighting: "تابش مورب روی فولاد برس‌خورده",
    alt: "چیدمان متقارن دمبل‌های آزاد در باشگاه دات",
    caption:
      "فاصله استاندارد بین ردیف‌ها و دسترسی سریع به وزنه‌های میانی باعث می‌شود جریان تمرین حتی در ساعات اوج منظم بماند.",
    warmFilter: false,
  },
  {
    id: "plate-11",
    plateNo: "11",
    category: "architecture",
    imageKey: "studio-arches",
    title: "گذرگاه هوازی و آینه‌های قدی",
    zone: "بخش کاردیو · ردیف تردمیل",
    lighting: "هاله نارنجی ۲۷۰۰K",
    alt: "گذرگاه بخش هوازی با انعکاس قوس‌های نورانی",
    caption:
      "خط دید باز در سراسر سالن کمک می‌کند هنگام گرم‌کردن و هوازی، کل ریتم و فضای باشگاه را با حس آرامش ببینید.",
    warmFilter: true,
  },
  {
    id: "plate-12",
    plateNo: "12",
    category: "functional",
    imageKey: "program-conditioning",
    title: "ایستگاه پایانی پیست سرعت",
    zone: "لاین فانکشنال · انتهای سالن",
    lighting: "نور کنتراست‌دار سقفی",
    alt: "نمای انتهایی پیست چمن مصنوعی و سورتمه تمرینی",
    caption:
      "بخش انتهایی لاین فانکشنال با عرض استاندارد برای دوهای کوتاه، حمل وزن و تمرینات گروهی دونفره.",
    warmFilter: false,
  },
];

export const STUDIO_MATERIALS = [
  {
    code: "M—01",
    title: "دیوار بتنی مات ضد بازتاب",
    note: "کنترل انعکاس نور در عکس و آینه و حفظ حس آرام و خاموش در سالن.",
  },
  {
    code: "M—02",
    title: "نئون گرم پشت‌آینه ۲۷۰۰K",
    note: "تابش غیرمستقیم بدون خیرگی چشم، هم‌سو با پالت زرد و نارنجی دات.",
  },
  {
    code: "M—03",
    title: "کفپوش لاستیکی شوک‌گیر",
    note: "کاهش فشار به مفاصل زانو و مچ پا و مهار کامل لرزش در تمرینات سنگین.",
  },
  {
    code: "M—04",
    title: "آینه‌های قدی ضداعوجاج",
    note: "ضخامت استاندارد و شفافیت بالا برای بررسی دقیق تقارن و زاویه مفاصل حین اجرا.",
  },
  {
    code: "M—05",
    title: "تهویه و تصفیه هوای پیوسته",
    note: "چندین چرخه تعویض هوا در ساعت برای حفظ طراوت و اکسیژن‌رسانی مطلوب در سانس‌های پرانرژی.",
  },
  {
    code: "M—06",
    title: "کمدها و رختکن اختصاصی",
    note: "کمدهای شماره‌دار با قفل مطمئن، نور ملایم و فضای تمیز برای آماده شدن قبل و بعد از تمرین.",
  },
];

export const MEMBERSHIP_TIER_DETAILS = {
  "open-gym": {
    tag: "مناسب تمرین مستقل",
    perks: [
      "دسترسی نامحدود به سالن اصلی (۸ تا ۲۲)",
      "استفاده از تمام دستگاه‌ها و وزنه‌های آزاد",
      "حضور مربی کشیک برای اصلاح فرم پایه",
      "کمد اختصاصی روزانه و رختکن تمیز",
      "دسترسی آزاد به بخش هوازی و لاین فانکشنال",
      "امکان فریز اشتراک تا ۷ روز در هر دوره",
    ],
  },
  "signature-dot": {
    tag: "پیشنهاد پرتقاضا",
    perks: [
      "تمام امکانات عضویت آزاد بانوان",
      "۱۲ جلسه کلاس گروهی با ظرفیت کنترل‌شده",
      "انتخاب آزاد بین HIIT، کُر اصلاحی و قدرتی",
      "ارزیابی اولیه پاسچر در شروع دوره",
      "برنامه تمرینی فصلی متناسب با هدف شما",
      "امکان جابه‌جایی سانس تا ۴ ساعت قبل",
    ],
  },
  "private-vip": {
    tag: "همراهی ۱۰۰٪ اختصاصی",
    perks: [
      "برنامه تمرینی و تغذیه کاملاً شخصی‌سازی‌شده",
      "حضور مستقیم مربی در تک‌تک جلسات",
      "هماهنگی منعطف ساعت حضور خارج از پیک",
      "ثبت و بازبینی ماهانه رکوردها و سایز",
      "پشتیبانی و پیگیری مستقیم مربی در طول هفته",
      "امکان فریز اشتراک تا ۲۰ روز در هر دوره",
    ],
  },
};

export const MEMBERSHIP_FEATURES = [
  { label: "دسترسی آزاد به سالن (همه‌روزه ۸ تا ۲۲)", open: true, signature: true, vip: true },
  { label: "استفاده از لاین فانکشنال و هوازی", open: true, signature: true, vip: true },
  { label: "کمد اختصاصی روزانه و فضای رختکن", open: true, signature: true, vip: true },
  { label: "دسترسی به ورودی مستقل و اختصاصی بانوان", open: true, signature: true, vip: true },
  { label: "ارزیابی اولیه تکنیک و پاسچر", open: false, signature: true, vip: true },
  { label: "کلاس گروهی با سقف ۸ تا ۱۲ نفر", open: false, signature: "۱۲ جلسه", vip: "نامحدود" },
  { label: "برنامه تمرینی اختصاصی", open: false, signature: "فصلی", vip: "ماهانه" },
  { label: "راهنمای تغذیه و ریکاوری متناسب با هدف", open: false, signature: "عمومی", vip: "اختصاصی" },
  { label: "ثبت و پایش عددی رکوردها و سایز", open: false, signature: "فصلی", vip: "ماهانه" },
  { label: "همراهی مستقیم مربی در کل جلسه", open: false, signature: false, vip: true },
  { label: "اولویت رزرو در سانس‌های پرمتقاضی عصر", open: false, signature: true, vip: true },
  { label: "جلسه معارفه رایگان برای یک همراه", open: false, signature: "۱ بار", vip: "۲ بار" },
  { label: "امکان فریز (توقف موقت) اشتراک", open: "۷ روز", signature: "۱۰ روز", vip: "۲۰ روز" },
  { label: "تخفیف دوره ۳ ماهه", open: "۱۵٪", signature: "۱۵٪", vip: "۱۵٪" },
];

export const MEMBERSHIP_FAQ = [
  {
    q: "آیا برای شروع نیاز به سابقه قبلی در باشگاه دارم؟",
    a: "خیر. بیش از نیمی از اعضا بدون سابقه قبلی شروع می‌کنند. در جلسه معارفه، مربی نحوه کار با دستگاه‌ها و حرکات پایه را کاملاً آرام و مرحله‌به‌مرحله آموزش می‌دهد.",
  },
  {
    q: "تخفیف ۱۵ درصدی اشتراک ۳ ماهه چگونه محاسبه می‌شود؟",
    a: "با انتخاب دوره پرداخت ۳ ماهه، مبلغ نهایی با حدود ۱۵ درصد صرفه‌جویی نسبت به سه دوره تک‌ماهه محاسبه می‌شود و قیمت قطعی پیش از ثبت درخواست به شما نمایش داده می‌شود.",
  },
  {
    q: "اگر به سفر بروم می‌توانم اشتراکم را متوقف کنم؟",
    a: "بله. با هماهنگی پذیرش باشگاه، اشتراک آزاد تا ۷ روز، کلاس گروهی تا ۱۰ روز و مربیگری خصوصی تا ۲۰ روز قابل فریز شدن است.",
  },
  {
    q: "پرداخت و فعال‌سازی عضویت چطور انجام می‌شود؟",
    a: "پس از ثبت سفارش آنلاین در همین صفحه، پذیرش باشگاه برای هماهنگی ساعت اولین حضور و ارسال جزئیات پرداخت و کارت عضویت با شماره شما تماس می‌گیرد.",
  },
  {
    q: "آیا فضای باشگاه در تمام ساعات اختصاصی بانوان است؟",
    a: "بله، باشگاه بدنسازی دات در تمام روزهای هفته و از ساعت ۸:۰۰ تا ۲۲:۰۰ به‌صورت صد درصد اختصاصی ویژه بانوان فعال است.",
  },
  {
    q: "آیا می‌توانم وسط دوره پلن خود را ارتقا دهم؟",
    a: "بله. در هر زمان می‌توانید با پرداخت مابه‌التفاوت، عضویت آزاد خود را به پکیج کلاس‌های گروهی یا مربیگری خصوصی تبدیل کنید.",
  },
  {
    q: "تعداد جلسات کلاس گروهی در ماه چه مدت اعتبار دارد؟",
    a: "پکیج ۱۲ جلسه گروهی به مدت ۳۵ روز از تاریخ اولین حضور اعتبار دارد تا در صورت یک جلسه غیبت، فرصت جبران داشته باشید.",
  },
  {
    q: "اگر درد کمر یا زانو داشته باشم می‌توانم ثبت‌نام کنم؟",
    a: "بله. پیش از شروع تمرین حتماً موضوع را با مربی در میان بگذارید تا از کلاس‌های اصلاحی شروع کنید یا حرکات جایگزین ایمن برای شما در نظر گرفته شود.",
  },
  {
    q: "امکان رزرو جلسه آزمایشی قبل از خرید اشتراک وجود دارد؟",
    a: "بله، می‌توانید از طریق دکمه رزرو جلسه اول یا صفحه تماس یک بازدید حضوری و ارزیابی اولیه هماهنگ کنید و سپس درباره پلن تصمیم بگیرید.",
  },
  {
    q: "چه وسایلی برای جلسه اول همراه بیاورم؟",
    a: "لباس ورزشی راحت، کفش تمیز مخصوص داخل سالن، حوله کوچک شخصی و بطری آب کافی است. کمد روزانه و تمام تجهیزات تمرینی در باشگاه فراهم است.",
  },
];

export const STUDIO_SHIFT_BANDS = [
  { id: "morning", label: "صبح · قدرتی و اصلاحی", range: "۰۸:۰۰ – ۱۳:۰۰", startPct: 0, widthPct: 35.7, tone: "yellow" },
  { id: "midday", label: "ظهر · تمرین آزاد آرام", range: "۱۳:۰۰ – ۱۶:۰۰", startPct: 35.7, widthPct: 21.4, tone: "muted" },
  { id: "peak", label: "عصر · کلاس گروهی و HIIT", range: "۱۶:۰۰ – ۲۰:۰۰", startPct: 57.1, widthPct: 28.6, tone: "orange" },
  { id: "evening", label: "شب · ریکاوری و آزاد", range: "۲۰:۰۰ – ۲۲:۰۰", startPct: 85.7, widthPct: 14.3, tone: "yellow" },
];

export const CONTACT_ACCESS_NOTES = [
  {
    code: "۰۱",
    title: "دسترسی با خودرو و پارکینگ",
    detail: "از مسیر کمربندی لاهیجان، درست کنار ترمینال جدید وارد کوچه شوید؛ جای پارک در حاشیه خیابان‌های اطراف در اغلب ساعات فراهم است.",
  },
  {
    code: "۰۲",
    title: "دسترسی با تاکسی و مسیر شهری",
    detail: "موقعیت باشگاه کنار ترمینال جدید باعث شده رفت‌وآمد از تمام محله‌های لاهیجان با تاکسی خطی و اینترنتی سریع و مستقیم باشد.",
  },
  {
    code: "۰۳",
    title: "ورودی کاملاً مستقل بانوان",
    detail: "ورودی، میز پذیرش و فضای رختکن به‌صورت کامل مجزا و اختصاصی بانوان طراحی شده تا در تمام ساعات احساس آرامش و امنیت داشته باشید.",
  },
  {
    code: "۰۴",
    title: "بهترین ساعت برای بازدید حضوری",
    detail: "اگر مایلید فضا را در ساعت خلوت‌تر ببینید و با مربی گفت‌وگو کنید، بازه ۱۰:۰۰ تا ۱۵:۰۰ بهترین زمان بازدید بدون انتظار است.",
  },
];

export const CONTACT_QUICK_FAQ = [
  {
    q: "آیا برای بازدید حضوری نیاز به هماهنگی قبلی است؟",
    a: "حضور آزاد در ساعات کاری ممکن است، اما با ثبت فرم بازدید، مربی یا مسئول پذیرش دقیقاً در ساعت انتخابی شما آماده راهنمایی خواهد بود.",
  },
  {
    q: "پاسخگویی به پیام‌ها و استعلام ظرفیت چقدر زمان می‌برد؟",
    a: "در ساعات کاری (۸ تا ۲۲) معمولاً در کمتر از یک ساعت تماس یا پیام پاسخ داده می‌شود؛ درخواست‌های شبانه صبح روز بعد پیگیری می‌شوند.",
  },
  {
    q: "آیا روزهای جمعه و تعطیلات رسمی هم باشگاه باز است؟",
    a: "بله، سانس‌های اختصاصی جمعه طبق برنامه هفتگی برقرار است. تغییرات احتمالی تعطیلات خاص در صفحه اینستاگرام @dot__gym اطلاع‌رسانی می‌شود.",
  },
  {
    q: "چگونه از آزاد شدن ظرفیت کلاس‌های پرمتقاضی باخبر شوم؟",
    a: "از طریق تماس با پذیرش یا پیام در دایرکت اینستاگرام نام خود را در لیست انتظار ثبت کنید تا به‌محض ایجاد ظرفیت خالی با شما تماس بگیریم.",
  },
];
