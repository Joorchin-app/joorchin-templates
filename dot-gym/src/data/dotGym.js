export const DOT_BRAND = {
  englishName: "DOT",
  subtitle: "WOMEN CLUB",
  persianName: "باشگاه بانوان دات",
  persianShort: "دات",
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
  { label: "خانه", href: "#hero" },
  { label: "کلاس‌ها", href: "#programs" },
  { label: "برنامه هفتگی", href: "#schedule" },
  { label: "مربیان", href: "#coaches" },
  { label: "گالری", href: "#gallery" },
  { label: "تعرفه", href: "#membership" },
  { label: "تماس", href: "#contact" },
];

export const STATS = [
  { id: "hours", value: "۸–۲۲", label: "ساعت کار روزانه", icon: "clock" },
  { id: "days", value: "۷", label: "روز هفته فعال", icon: "calendar" },
  { id: "programs", value: "۴+", label: "برنامه تخصصی", icon: "dumbbell" },
  { id: "exclusive", value: "۱۰۰٪", label: "سانس اختصاصی بانوان", icon: "shield" },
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
    englishLabel: "Strength",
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
    englishLabel: "HIIT Burn",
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
    englishLabel: "Core & Posture",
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
    englishLabel: "Conditioning",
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
  { id: "wed", label: "چهارشنبه" },
  { id: "thu", label: "پنجشنبه" },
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
      statusTone: "success",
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
      statusTone: "warning",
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
      statusTone: "primary",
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
      statusTone: "success",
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
      statusLabel: "۴ نفر مانده",
      statusTone: "primary",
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
      statusTone: "warning",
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
      statusTone: "success",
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
      statusTone: "primary",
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
      statusTone: "success",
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
      statusTone: "primary",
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
      statusTone: "warning",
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
      statusTone: "success",
    },
  ],
  wed: [
    {
      id: "wed-1",
      time: "۰۹:۳۰ – ۱۰:۳۰",
      title: "تمرینات کُر و اصلاحی صبح",
      programSlug: "core-posture",
      coach: "مهسا رضایی",
      hall: "استودیو اصلاحی",
      capacity: 10,
      enrolled: 4,
      statusLabel: "ظرفیت باز",
      statusTone: "success",
    },
    {
      id: "wed-2",
      time: "۱۶:۳۰ – ۱۷:۳۰",
      title: "آمادگی جسمانی گروهی",
      programSlug: "conditioning",
      coach: "نیلوفر کریمی",
      hall: "لاین فانکشنال",
      capacity: 10,
      enrolled: 8,
      statusLabel: "۲ نفر مانده",
      statusTone: "warning",
    },
    {
      id: "wed-3",
      time: "۱۸:۳۰ – ۲۰:۰۰",
      title: "قدرتی و رک اسکوات",
      programSlug: "strength-sculpt",
      coach: "سارا محمدی",
      hall: "سالن اصلی",
      capacity: 8,
      enrolled: 6,
      statusLabel: "۲ نفر مانده",
      statusTone: "warning",
    },
  ],
  thu: [
    {
      id: "thu-1",
      time: "۱۱:۰۰ – ۱۱:۵۰",
      title: "موبیلیتی، کُر و اصلاحی",
      programSlug: "core-posture",
      coach: "مهسا رضایی",
      hall: "استودیو اصلاحی",
      capacity: 10,
      enrolled: 6,
      statusLabel: "ظرفیت باز",
      statusTone: "success",
    },
    {
      id: "thu-2",
      time: "۱۵:۳۰ – ۱۶:۳۰",
      title: "چربی‌سوزی آخر هفته (HIIT)",
      programSlug: "hiit-burn",
      coach: "نیلوفر کریمی",
      hall: "سالن گروهی",
      capacity: 12,
      enrolled: 7,
      statusLabel: "ظرفیت باز",
      statusTone: "success",
    },
  ],
};

export const WHY_DOT_REASONS = [
  {
    number: "01",
    title: "فضای کاملاً اختصاصی و آرام برای بانوان",
    description: "محیطی امن، تمیز و بدون شلوغی برای تمرکز کامل روی تکنیک و پیشرفت شخصی.",
  },
  {
    number: "02",
    title: "نظارت مستقیم مربی در تمام سانس‌ها",
    description: "اصلاح فرم حرکات، جلوگیری از آسیب و تنظیم وزنه‌ها متناسب با توان واقعی شما.",
  },
  {
    number: "03",
    title: "تجهیزات استاندارد بدنسازی و قدرتی",
    description: "رک اسکوات، هالترهای المپیک، دمبل‌های کامل و دستگاه‌های نگهداری‌شده و تمیز.",
  },
  {
    number: "04",
    title: "شروع مطمئن برای مبتدی‌ها",
    description: "جلسه معارفه و ارزیابی اولیه بدون نیاز به سابقه قبلی در باشگاه.",
  },
];

export const COACHES = [
  {
    id: "sara",
    initials: "س.م",
    name: "سارا محمدی",
    shift: "سانس صبح و عصر",
    bio: "مربی رسمی فدراسیون بدنسازی · طراحی برنامه هایپرتروفی و قدرتی بانوان",
    tags: ["قدرتی", "فرم‌دهی"],
  },
  {
    id: "niloufar",
    initials: "ن.ک",
    name: "نیلوفر کریمی",
    shift: "سانس عصر",
    bio: "متخصص آمادگی جسمانی و تمرینات اینتروال چربی‌سوزی ویژه بانوان",
    tags: ["HIIT", "استقامت"],
  },
  {
    id: "mahsa",
    initials: "م.ر",
    name: "مهسا رضایی",
    shift: "سانس صبح",
    bio: "کارشناس حرکات اصلاحی و تقویت عضلات مرکزی برای پیشگیری از کمردرد",
    tags: ["حرکات اصلاحی", "کُر"],
  },
];

export const GALLERY_ITEMS = [
  {
    id: "hall",
    imageKey: "gym-interior",
    alt: "نمای کلی سالن تمرین و تجهیزات دات",
    caption: "سالن اصلی باشگاه بانوان دات با نورپردازی حرفه‌ای و تجهیزات مشکی مات",
    featured: true,
  },
  {
    id: "dumbbells",
    imageKey: "gallery-dumbbells",
    alt: "ردیف دمبل‌های فولادی باشگاه",
    caption: "مجموعه کامل دمبل‌های فولادی با آج استاندارد",
  },
  {
    id: "rack",
    imageKey: "program-strength",
    alt: "میله هالتر و صفحات وزنه",
    caption: "رک اسکوات و هالترهای المپیک برای تمرینات قدرتی اصولی",
  },
  {
    id: "rope",
    imageKey: "program-hiit",
    alt: "طناب تمرینی بتل‌روپ",
    caption: "ایستگاه تمرینات اینتروال و بتل‌روپ",
  },
  {
    id: "kettlebells",
    imageKey: "program-core",
    alt: "کتل‌بل‌های تمرینی",
    caption: "ردیف کتل‌بل‌های چدنی برای تمرینات کُر و اصلاحی",
  },
];

export const MEMBERSHIP_PLANS = [
  {
    code: "open-gym",
    englishLabel: "Open Gym",
    badge: "پایه",
    title: "عضویت آزاد بانوان",
    fullTitle: "عضویت آزاد بانوان (Open Gym)",
    subtitle: "دسترسی کامل به سالن بدنسازی و تجهیزات قدرتی",
    featured: false,
    monthlyPrice: 1450000,
    quarterlyPrice: 3700000,
    monthlyFormatted: "۱٬۴۵۰٬۰۰۰",
    quarterlyFormatted: "۳٬۷۰۰٬۰۰۰",
    features: [
      "استفاده آزاد از سالن در ساعات ۸ تا ۲۲",
      "برنامه تمرینی پایه ماهانه",
      "کمد اختصاصی و امکانات رختکن",
    ],
  },
  {
    code: "signature-dot",
    englishLabel: "Signature Dot",
    badge: "پیشنهاد ویژه",
    title: "عضویت جامع + کلاس گروهی",
    fullTitle: "عضویت جامع + کلاس گروهی (Signature Dot)",
    subtitle: "ترکیب بدنسازی آزاد، کلاس‌های گروهی و آنالیز بدنی",
    featured: true,
    monthlyPrice: 2200000,
    quarterlyPrice: 5600000,
    monthlyFormatted: "۲٬۲۰۰٬۰۰۰",
    quarterlyFormatted: "۵٬۶۰۰٬۰۰۰",
    features: [
      "دسترسی نامحدود به سالن بدنسازی",
      "۱۲ جلسه کلاس گروهی (HIIT، کُر و اصلاحی)",
      "آنالیز ترکیب بدنی + برنامه اختصاصی",
    ],
  },
  {
    code: "private-vip",
    englishLabel: "Private VIP",
    badge: "خصوصی",
    title: "مربیگری خصوصی",
    fullTitle: "مربیگری خصوصی (Private VIP)",
    subtitle: "همراهی مستقیم مربی اختصاصی در تمام جلسات تمرین",
    featured: false,
    monthlyPrice: 4800000,
    quarterlyPrice: 12200000,
    monthlyFormatted: "۴٬۸۰۰٬۰۰۰",
    quarterlyFormatted: "۱۲٬۲۰۰٬۰۰۰",
    features: [
      "۱۲ جلسه تمرین خصوصی با مربی اختصاصی",
      "برنامه تمرینی و تغذیه متناسب با هدف",
      "اولویت رزرو سانس و پیگیری هفتگی",
    ],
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
