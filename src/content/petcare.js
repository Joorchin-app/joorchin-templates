/**
 * PetCare (پت‌کر) — landing-page content.
 *
 * All user-facing copy lives here so the page components stay presentational.
 * Image URLs are the exact Unsplash assets listed in DESIGN.md §5.
 *
 * The product catalog below is the *showcase* catalog: it renders while the
 * Joorchin ecommerce plugin is not installed for this app. As soon as the
 * plugin is enabled the landing page reads real products from
 * `@/api/plugins/ecommerce` and this list is no longer displayed.
 */

const unsplash = (id, width = 500, quality = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=${quality}`;

export const IMAGES = {
  hero: unsplash("1548199973-03cce0bbc87b", 950, 85),
  promo: unsplash("1612536057832-2ff7ead58194", 1000, 85),
  newsletter: unsplash("1583511655857-d19b40a7a54e", 600, 85),
  dogFood: unsplash("1568640347023-a616a30bc3bd"),
  catFood: unsplash("1589924691995-400dc9ecc119"),
  toy: unsplash("1535930891776-0c2dfb7fda1a"),
  bed: unsplash("1541781774459-bb2af2f05b55"),
  collar: unsplash("1601758228041-f3b2795255f1"),
  bowl: unsplash("1583337130417-3346a1be7dee"),
  catTreats: unsplash("1513245543132-31f507417b26"),
  shampoo: unsplash("1516734212186-a967f81ad0d7"),
  avatar1: unsplash("1544005313-94ddf0286df2", 150, 80),
  avatar2: unsplash("1507003211169-0a1dd7228f2d", 150, 80),
  avatar3: unsplash("1438761681033-6461ffad8d80", 150, 80),
  article1: unsplash("1514888286974-6c03e2ca1dba", 800, 80),
  article2: unsplash("1587300003388-59208cc962cb", 800, 80),
  article3: unsplash("1574158622682-e40e69881006", 800, 80),
};

export const BRAND = {
  name: "پت‌کر",
  latin: "PetCare",
  title: "پت‌کر | فروشگاه آنلاین غذا و لوازم حیوانات خانگی",
  description:
    "خرید اینترنتی غذای خشک، تشویقی، اسباب‌بازی و لوازم بهداشتی سگ و گربه با ارسال سریع به سراسر کشور.",
};

/** Free-shipping threshold in Toman (AGENT.md §1). */
export const FREE_SHIPPING_TOMAN = 1_500_000;

export const ANNOUNCEMENT = {
  shipping: "ارسال رایگان برای خریدهای بالای ۱٬۵۰۰٬۰۰۰ تومان",
  coupon: "۱۵٪ تخفیف اولین خرید با کد",
  code: "PETCARE15",
};

export const NAV_ITEMS = [
  { id: "home", label: "خانه", href: "#hero" },
  { id: "best-sellers", label: "پرفروش‌ها", href: "#best-sellers" },
  { id: "dog", label: "غذای سگ", href: "#best-sellers", filter: "dog" },
  { id: "cat", label: "غذای گربه", href: "#best-sellers", filter: "cat" },
  { id: "petbox", label: "پت‌باکس", href: "#petbox" },
  { id: "magazine", label: "مجله سلامت", href: "#magazine" },
];

export const HERO = {
  eyebrow: "فروشگاه آنلاین حیوانات خانگی",
  headline: "سلام دوست پشمالو!",
  subtitle:
    "از غذای خشک و تشویقی تا اسباب‌بازی و جای خواب؛ هر چیزی که دوست کوچک شما برای شادی و سلامتی لازم دارد، با ارسال سریع به دستتان می‌رسد.",
  primaryCta: "خرید کنید",
  secondaryCta: "پیدا کردن غذای مناسب",
  imageAlt: "دو سگ شاد در حال دویدن روی ساحل",
  badges: [
    { id: "rating", value: "۴.۹ از ۵", label: "رضایت مشتریان", icon: "star" },
    { id: "shipping", value: "ارسال سریع", label: "به سراسر کشور", icon: "truck" },
  ],
};

export const CATEGORIES = [
  { id: "cat-food", label: "غذای گربه", filter: "cat", image: IMAGES.catFood },
  { id: "dog-food", label: "غذای سگ", filter: "dog", image: IMAGES.dogFood },
  { id: "toys", label: "اسباب‌بازی", filter: "accessories", image: IMAGES.toy },
  { id: "beds", label: "بهداشت و جای خواب", filter: "accessories", image: IMAGES.bed },
  { id: "collars", label: "قلاده و بند", filter: "accessories", image: IMAGES.collar },
  { id: "bowls", label: "ظرف و تشویقی", filter: "accessories", image: IMAGES.bowl },
];

export const TRUST_CARDS = [
  {
    id: "delivery",
    title: "ارسال سریع",
    description: "ارسال در کمتر از ۲۴ ساعت به سراسر کشور",
    icon: "truck",
  },
  {
    id: "payment",
    title: "پرداخت امن",
    description: "پرداخت آنلاین با درگاه‌های معتبر بانکی",
    icon: "shield",
  },
  {
    id: "support",
    title: "پشتیبانی ۲۴/۷",
    description: "پاسخگویی همه‌روزه، حتی روزهای تعطیل",
    icon: "headset",
  },
];

export const PROMO = {
  badge: "پیشنهاد شگفت‌انگیز",
  headline: "۵۰٪ تخفیف ویژه",
  subtitle: "روی مجموعه غذای خشک و تشویقی، فقط تا پایان امشب",
  cta: "مشاهده تخفیف‌ها",
  imageAlt: "سگ کورگی روی چمن",
};

/** Filter tabs of the best-sellers grid. */
export const PRODUCT_FILTERS = [
  { id: "all", label: "همه" },
  { id: "dog", label: "سگ" },
  { id: "cat", label: "گربه" },
  { id: "accessories", label: "لوازم جانبی" },
];

/**
 * Showcase catalog (Toman). `groups` drives the filter tabs; `compareAtPrice`
 * is the crossed-out price. Replaced by server rows once ecommerce is enabled.
 */
export const DEMO_PRODUCTS = [
  {
    id: "royal-canin-adult-dog",
    title: "غذای خشک سگ رویال کنین مدل Adult",
    categoryLabel: "غذای سگ",
    description:
      "غذای خشک کامل برای سگ‌های بالغ با پروتئین مرغ و برنج؛ مناسب حفظ وزن ایده‌آل و سلامت مفاصل.",
    price: 850_000,
    compareAtPrice: 980_000,
    currency: "IRT",
    images: [IMAGES.dogFood],
    groups: ["dog"],
  },
  {
    id: "salmon-grain-free-cat",
    title: "غذای خشک گربه سالمون بدون غلات",
    categoryLabel: "غذای گربه",
    description:
      "فرمول بدون غلات با پروتئین سالمون تازه؛ مناسب گربه‌های بدغذا و دارای معده حساس.",
    price: 720_000,
    compareAtPrice: 840_000,
    currency: "IRT",
    images: [IMAGES.catFood],
    groups: ["cat"],
  },
  {
    id: "dental-chew-ball",
    title: "توپ دندانی رنگی",
    categoryLabel: "اسباب‌بازی",
    description:
      "توپ لاستیکی مقاوم با شیارهای دندانی برای تمیز کردن دندان و ساعت‌ها سرگرمی.",
    price: 185_000,
    currency: "IRT",
    images: [IMAGES.toy],
    groups: ["dog", "cat", "accessories"],
  },
  {
    id: "velvet-cloud-bed",
    title: "جای خواب مخملی ابری",
    categoryLabel: "بهداشت و جای خواب",
    description:
      "جای خواب نرم با روکش مخمل قابل شست‌وشو و پرکننده ضدحساسیت؛ مناسب سگ و گربه.",
    price: 1_250_000,
    compareAtPrice: 1_450_000,
    currency: "IRT",
    images: [IMAGES.bed],
    groups: ["dog", "cat", "accessories"],
  },
  {
    id: "leather-dog-collar",
    title: "قلاده چرمی دست‌ساز سگ",
    categoryLabel: "قلاده و بند",
    description:
      "قلاده چرم طبیعی با سگک فلزی مقاوم و دوخت دست؛ سبک و راحت برای استفاده روزمره.",
    price: 320_000,
    currency: "IRT",
    images: [IMAGES.collar],
    groups: ["dog", "accessories"],
  },
  {
    id: "ceramic-bowl-stand",
    title: "ظرف سرامیکی با پایه چوبی",
    categoryLabel: "ظرف و تشویقی",
    description:
      "ظرف سرامیکی بهداشتی روی پایه چوبی با ارتفاع استاندارد برای راحتی گردن حیوان.",
    price: 260_000,
    compareAtPrice: 310_000,
    currency: "IRT",
    images: [IMAGES.bowl],
    groups: ["dog", "cat", "accessories"],
  },
  {
    id: "chicken-cat-sticks",
    title: "تشویقی استیک مرغ گربه",
    categoryLabel: "تشویقی",
    description:
      "استیک‌های نرم با ۹۵٪ گوشت مرغ؛ تشویقی روزانه و پاداش آموزشی گربه‌ها.",
    price: 95_000,
    currency: "IRT",
    images: [IMAGES.catTreats],
    groups: ["cat"],
  },
  {
    id: "oatmeal-pet-shampoo",
    title: "شامپو جو دوسر ضدحساسیت",
    categoryLabel: "بهداشت",
    description:
      "شامپو ملایم با عصاره جو دوسر و آلوئه‌ورا؛ بدون سولفات و مناسب پوست‌های حساس.",
    price: 210_000,
    currency: "IRT",
    images: [IMAGES.shampoo],
    groups: ["dog", "cat", "accessories"],
  },
];

export const FOOD_FINDER = {
  title: "پیداکننده هوشمند غذای حیوانات",
  subtitle: "در سه قدم، بسته غذایی مناسب دوست پشمالوی خود را پیدا کنید.",
  steps: [
    {
      id: "pet",
      label: "نوع حیوان",
      options: [
        { value: "dog", label: "سگ" },
        { value: "cat", label: "گربه" },
      ],
    },
    {
      id: "age",
      label: "گروه سنی",
      options: [
        { value: "puppy", label: "توله (زیر ۱ سال)" },
        { value: "adult", label: "بالغ (۱ تا ۷ سال)" },
        { value: "senior", label: "سالمند (بالای ۷ سال)" },
      ],
    },
    {
      id: "goal",
      label: "هدف تغذیه‌ای",
      options: [
        { value: "growth", label: "رشد و انرژی" },
        { value: "skin", label: "پوست و موی درخشان" },
        { value: "digest", label: "گوارش و حساسیت" },
        { value: "weight", label: "کنترل وزن" },
      ],
    },
  ],
  /** Age tweaks the recommendation wording and the bundle price. */
  ageNotes: {
    puppy: { label: "توله", priceFactor: 0.92, note: "فرمول مخصوص توله‌های در حال رشد با دانه‌بندی ریزتر." },
    adult: { label: "بالغ", priceFactor: 1, note: "فرمول متعادل برای فعالیت روزانه." },
    senior: { label: "سالمند", priceFactor: 1.06, note: "فرمول سبک‌تر با مکمل مفاصل و گوارش آسان‌تر." },
  },
  petLabels: { dog: "سگ", cat: "گربه" },
  bundles: {
    dog: {
      growth: {
        title: "بسته رشد و انرژی سگ",
        description: "غذای خشک پرپروتئین به همراه تشویقی آموزشی برای سگ‌های پرجنب‌وجوش.",
        contents: ["۲ کیلو غذای خشک مخصوص توله", "بسته تشویقی آموزشی", "ظرف آب و غذای استیل"],
        basePrice: 980_000,
        image: IMAGES.dogFood,
      },
      skin: {
        title: "بسته درخشش پوست و موی سگ",
        description: "ترکیب امگا ۳ و ۶ برای موی براق و پوست سالم، به همراه شامپوی ملایم.",
        contents: ["۲ کیلو غذای خشک حاوی امگا ۳", "شامپو جو دوسر ضدحساسیت", "برس نرم نظافت"],
        basePrice: 1_150_000,
        image: IMAGES.shampoo,
      },
      digest: {
        title: "بسته گوارش آرام سگ",
        description: "غذای بدون غلات با پروتئین سالمون برای معده‌های حساس.",
        contents: ["۲ کیلو غذای خشک بدون غلات", "مکمل پروبیوتیک گوارشی", "تشویقی گوشت خالص"],
        basePrice: 1_290_000,
        image: IMAGES.dogFood,
      },
      weight: {
        title: "بسته تناسب اندام سگ",
        description: "فرمول کم‌چرب و پرفیبر برای حفظ وزن ایده‌آل بدون گرسنگی.",
        contents: ["۲ کیلو غذای خشک کم‌چرب", "تشویقی سبزیجات", "پیمانه اندازه‌گیری غذا"],
        basePrice: 1_050_000,
        image: IMAGES.dogFood,
      },
    },
    cat: {
      growth: {
        title: "بسته رشد و انرژی گربه",
        description: "غذای خشک و تر غنی از پروتئین برای بچه‌گربه‌های بازیگوش.",
        contents: ["۱.۵ کیلو غذای خشک مخصوص بچه‌گربه", "۶ عدد پوچ غذای تر", "تشویقی استیک مرغ"],
        basePrice: 890_000,
        image: IMAGES.catFood,
      },
      skin: {
        title: "بسته درخشش پوست و موی گربه",
        description: "تورین و امگا ۳ برای موی ابریشمی و پوست سالم.",
        contents: ["۱.۵ کیلو غذای خشک حاوی تورین", "پوچ سالمون و روغن ماهی", "برس دستکشی نظافت"],
        basePrice: 1_020_000,
        image: IMAGES.catTreats,
      },
      digest: {
        title: "بسته گوارش حساس گربه",
        description: "غذای بدون غلات با فیبر ملایم برای گربه‌های بدغذا.",
        contents: ["۱.۵ کیلو غذای خشک بدون غلات", "پوچ مرغ و کدو", "تشویقی پروبیوتیک"],
        basePrice: 1_120_000,
        image: IMAGES.catFood,
      },
      weight: {
        title: "بسته کنترل وزن گربه",
        description: "کالری کنترل‌شده برای گربه‌های خانگی کم‌تحرک.",
        contents: ["۱.۵ کیلو غذای خشک کم‌کالری", "پوچ سبزیجات و مرغ", "اسباب‌بازی تحرکی"],
        basePrice: 960_000,
        image: IMAGES.catFood,
      },
    },
  },
  cta: "افزودن بسته به سبد",
  badge: "پیشنهاد ویژه",
};

export const PETBOX = {
  title: "پت‌باکس ماهانه",
  subtitle: "هر ماه یک جعبه پر از خوراکی و سرگرمی تازه، با ۲۰٪ تخفیف اشتراک.",
  discount: 0.2,
  discountBadge: "۲۰٪ تخفیف اشتراک",
  cta: "عضویت در پت‌باکس",
  note: "لغو اشتراک در هر زمان، بدون هزینه",
  boxLabel: "محتویات این ماه",
  plans: {
    dog: {
      tab: "پت‌باکس سگ",
      title: "پت‌باکس ماهانه سگ",
      description:
        "هر ماه یک جعبه پر از غذای تازه، تشویقی و اسباب‌بازی جدید، متناسب با سن و نژاد سگ شما.",
      items: [
        "۲ بسته غذای خشک متناسب با سن",
        "۳ بسته تشویقی طبیعی",
        "۱ اسباب‌بازی جدید و مقاوم",
        "۱ محصول بهداشتی (شامپو یا برس)",
        "ارسال رایگان در سراسر کشور",
      ],
      price: 1_860_000,
      currency: "IRT",
      images: [IMAGES.dogFood, IMAGES.toy, IMAGES.shampoo],
    },
    cat: {
      tab: "پت‌باکس گربه",
      title: "پت‌باکس ماهانه گربه",
      description:
        "جعبه‌ای پر از خوراکی‌های خوشمزه و سرگرمی‌های تازه که گربه شما هر ماه بی‌صبرانه منتظرش می‌ماند.",
      items: [
        "۲ بسته غذای خشک و ۶ پوچ غذای تر",
        "۴ بسته تشویقی استیک",
        "۱ اسباب‌بازی شکاری",
        "۱ بسته خاک بهداشتی",
        "ارسال رایگان در سراسر کشور",
      ],
      price: 1_610_000,
      currency: "IRT",
      images: [IMAGES.catFood, IMAGES.catTreats, IMAGES.bed],
    },
  },
};

export const BRANDS = ["ROYAL CANIN", "JOSERA", "REFLEX PLUS", "GIMCAT", "TRIXIE", "BEAPHAR"];

export const TESTIMONIALS = [
  {
    id: "sara",
    name: "سارا محمدی",
    role: "سرپرست لوسی، سگ ۳ ساله",
    quote:
      "غذای رویال کنین را برای لوسی گرفتم؛ بعد از یک ماه موهایش براق‌تر شده و اشتهایش عالی شده. بسته‌بندی و ارسال هم بی‌نقص بود.",
    avatar: IMAGES.avatar1,
  },
  {
    id: "amirhossein",
    name: "امیرحسین رضایی",
    role: "سرپرست میلو، گربه ۲ ساله",
    quote:
      "میلو همیشه بدغذا بود اما غذای سالمون بدون غلات را با اشتها می‌خورد. پشتیبانی هم خیلی سریع به سؤالم جواب داد.",
    avatar: IMAGES.avatar2,
  },
  {
    id: "mahsa",
    name: "مهسا کریمی",
    role: "مشترک پت‌باکس گربه",
    quote:
      "پت‌باکس ماهانه بهترین خرید من بود؛ هر ماه یک اسباب‌بازی جدید و خوراکی‌های تازه برای گربه‌ام می‌رسد و دیگر نیازی به خرید جداگانه ندارم.",
    avatar: IMAGES.avatar3,
  },
];

export const ARTICLES = [
  {
    id: "dry-cat-food-guide",
    title: "راهنمای انتخاب غذای خشک گربه",
    category: "تغذیه",
    readTime: "۵ دقیقه مطالعه",
    image: IMAGES.article1,
  },
  {
    id: "dog-separation-anxiety",
    title: "کاهش اضطراب جدایی سگ با اسباب‌بازی‌های فکری",
    category: "رفتارشناسی",
    readTime: "۴ دقیقه مطالعه",
    image: IMAGES.article2,
  },
  {
    id: "dental-coat-health",
    title: "۵ نکته طلایی برای سلامت دندان و موی حیوانات خانگی",
    category: "سلامت",
    readTime: "۶ دقیقه مطالعه",
    image: IMAGES.article3,
  },
];

export const NEWSLETTER = {
  title: "۱۵٪ تخفیف اولین خرید، هدیه ما به شما",
  description:
    "ایمیل یا شماره موبایل خود را وارد کنید تا کد تخفیف بلافاصله برایتان نمایش داده شود.",
  placeholder: "ایمیل یا شماره موبایل",
  cta: "دریافت کد تخفیف",
  code: "PETCARE15",
  codeLabel: "کد تخفیف شما",
  copy: "کپی",
  copied: "کپی شد",
  invalid: "لطفاً یک ایمیل یا شماره موبایل معتبر وارد کنید.",
  imageAlt: "سگ بامزه با دستمال گردن قرمز",
};

export const FOOTER = {
  bio: "پت‌کر، فروشگاه آنلاین غذا، تشویقی و لوازم حیوانات خانگی. ما با وسواس بهترین برندها را انتخاب می‌کنیم تا دوست پشمالوی شما سالم و شاد بماند.",
  socials: [
    { id: "instagram", label: "اینستاگرام", href: "#" },
    { id: "telegram", label: "تلگرام", href: "#" },
    { id: "whatsapp", label: "واتساپ", href: "#" },
  ],
  quickLinksTitle: "دسترسی سریع",
  quickLinks: [
    { label: "صفحه اصلی", href: "#hero" },
    { label: "پرفروش‌ترین‌ها", href: "#best-sellers" },
    { label: "پیداکننده هوشمند غذا", href: "#finder" },
    { label: "پت‌باکس ماهانه", href: "#petbox" },
    { label: "مجله سلامت", href: "#magazine" },
  ],
  supportTitle: "پشتیبانی مشتریان",
  /**
   * Phone, email and address are intentionally absent: the footer only shows
   * them when the store's own settings provide them (ecommerce plugin →
   * storefront settings), so the page never publishes invented contact data.
   */
  support: {
    hours: "پاسخگویی همه‌روزه، ۹ صبح تا ۹ شب",
    channels: "پشتیبانی آنلاین و تلفنی",
  },
  trustTitle: "تضمین‌های پت‌کر",
  trust: [
    { id: "payment", label: "پرداخت امن", icon: "shield" },
    { id: "authentic", label: "ضمانت اصالت کالا", icon: "badge" },
    { id: "shipping", label: "ارسال سریع", icon: "truck" },
    { id: "returns", label: "بازگشت ۷ روزه", icon: "refresh" },
  ],
  legal: [
    { label: "قوانین و مقررات", href: "#" },
    { label: "حریم خصوصی", href: "#" },
  ],
  copyright: "تمامی حقوق برای پت‌کر محفوظ است.",
};
