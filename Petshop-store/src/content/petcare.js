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
  name: "شیراز پاوز",
  latin: "Shiraz Paws & Co.",
  tagline: "بوتیک تخصصی تغذیه و لوازم حیوانات خانگی",
  title: "Shiraz Paws & Co. | شیراز پاوز — بوتیک تخصصی حیوانات خانگی",
  description:
    "همه چیز برای زندگی سالم و شاد همراهان وفادار شما؛ انتخاب‌شده با دقت، ضمانت اصالت کالا و عشق فراوان.",
};

/** Free-shipping threshold in Toman (AGENT.md §1). */
export const FREE_SHIPPING_TOMAN = 1_500_000;

export const ANNOUNCEMENT = {
  shipping: "ارسال رایگان برای سفارش‌های بالای ۱,۵۰۰,۰۰۰ تومان + هدیه تشویقی روی تمام سفارش‌ها",
  coupon: "۱۵٪ تخفیف اولین خرید با کد",
  code: "SHIRAZ15",
};

/**
 * Route paths of the app's own pages (src/pages → react-router).
 * Kept here so the header, footer and pages all link to the same strings.
 */
export const ROUTES = {
  home: "/",
  shop: "/shop",
  dryFood: "/dry-food",
  accessories: "/accessories",
  articles: "/articles",
  article: (slug) => `/articles/${slug}`,
  /**
   * Product pages are single-segment routes (`/product/royal-canin-adult-dog`)
   * because the scaffold's route discovery does not build `:param` paths inside
   * a directory that also has an `index` page. `/product/:id` redirects here.
   */
  product: (slug) => `/product/${slug}`,
  legacyProduct: (slug) => `/product/${slug}`,
  about: "/about",
};

/**
 * Main navigation. `shopFilter` marks the entries that are one page with a
 * preselected best-sellers filter instead of separate copies of the grid.
 */
export const NAV_ITEMS = [
  { id: "dry-food", label: "غذای خشک", href: ROUTES.dryFood, shopFilter: "dry" },
  { id: "accessories", label: "لوازم جانبی", href: ROUTES.accessories, shopFilter: "accessories" },
  { id: "articles", label: "مجله سلامت", href: ROUTES.articles },
  { id: "about", label: "درباره ما", href: ROUTES.about },
];

/**
 * "Quick buy" strip on the heart of each shop page — the four products most
 * often opened from the product page itself.
 */
export const FEATURED_PRODUCT_IDS = [
  "royal-canin-adult-dog",
  "salmon-grain-free-cat",
  "velvet-cloud-bed",
  "leather-dog-collar",
];

export const HERO = {
  eyebrow: "بوتیک تخصصی تغذیه و لوازم حیوانات خانگی",
  headline: "سلام دوست پشمالو!",
  subtitle:
    "همه چیز برای زندگی سالم و شاد همراهان وفادار شما؛ انتخاب‌شده با دقت، ضمانت اصالت کالا و عشق فراوان.",
  primaryCta: "خرید کنید",
  secondaryCta: "مشاوره رایگان تغذیه",
  imageAlt: "سگ و گربه شاد در بوتیک شیراز پاوز",
  stats: [
    { id: "customers", text: "+۱۵,۰۰۰ مشتری راضی", color: "success" },
    { id: "expiry", text: "ضمانت تاریخ انقضای معتبر", color: "powder" },
  ],
  badges: [
    { id: "authentic", value: "ضمانت اصالت کالا", label: "واردات مستقیم برندهای معتبر", icon: "shield" },
    { id: "shipping", value: "ارسال اکسپرس", label: "ارسال سریع به سراسر کشور", icon: "truck" },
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
    title: "ارسال سریع به سراسر کشور",
    description: "ارسال اکسپرس سریع و پست پیشتاز ویژه",
    icon: "truck",
  },
  {
    id: "payment",
    title: "پرداخت امن و مطمئن",
    description: "ضمانت اصالت و سلامت فیزیکی تمام کالاها",
    icon: "shield",
  },
  {
    id: "support",
    title: "پشتیبانی ۲۴/۷ از طریق چت و تلفن",
    description: "همراه با مشاوره تخصصی دامپزشک شیراز پاوز",
    icon: "headset",
  },
];

export const PROMO = {
  badge: "جشنواره شگفت‌انگیز پایان فصل",
  headline: "تخفیف ویژه تا ۵۰٪",
  subtitle: "روی منتخب غذاهای خشک وارداتی، قلاده‌های چرمی و اسباب‌بازی‌های فکری",
  cta: "مشاهده پیشنهادها",
  imageAlt: "سگ کورگی در جشنواره فروش ویژه",
};

/** Filter tabs of the best-sellers grid. */
export const PRODUCT_FILTERS = [
  { id: "all", label: "همه" },
  { id: "dry", label: "غذای خشک" },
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
    sku: "SP-DOG-001",
    weightLabel: "۲ کیلوگرم",
    title: "غذای خشک سگ رویال کنین مدل Adult",
    categoryLabel: "غذای سگ",
    description:
      "غذای خشک کامل برای سگ‌های بالغ با پروتئین مرغ و برنج؛ مناسب حفظ وزن ایده‌آل و سلامت مفاصل.",
    price: 850_000,
    compareAtPrice: 980_000,
    currency: "IRT",
    images: [IMAGES.dogFood],
    groups: ["dog", "dry"],
  },
  {
    id: "salmon-grain-free-cat",
    sku: "SP-CAT-002",
    weightLabel: "۱.۵ کیلوگرم",
    title: "غذای خشک گربه سالمون بدون غلات",
    categoryLabel: "غذای گربه",
    description:
      "فرمول بدون غلات با پروتئین سالمون تازه؛ مناسب گربه‌های بدغذا و دارای معده حساس.",
    price: 720_000,
    compareAtPrice: 840_000,
    currency: "IRT",
    images: [IMAGES.catFood],
    groups: ["cat", "dry"],
  },
  {
    id: "dental-chew-ball",
    sku: "SP-ACC-003",
    weightLabel: "سایز متوسط",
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
    sku: "SP-ACC-004",
    weightLabel: "سایز M",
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
    sku: "SP-DOG-005",
    weightLabel: "متوسط",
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
    sku: "SP-ACC-006",
    weightLabel: "دوقلو",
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
    sku: "SP-CAT-007",
    weightLabel: "بسته ۱۰ عددی",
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
    sku: "SP-ACC-008",
    weightLabel: "۳۰۰ میلی‌لیتر",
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

/**
 * Health-magazine articles. Cards on the landing page read the summaries; the
 * مجله سلامت page renders `body` (an array of blocks) —
 * `{ type: "p" | "h2" | "ul" | "quote" | "note", ... }`.
 *
 * Written as general care guidance, not veterinary advice.
 */
export const ARTICLES = [
  {
    id: "dry-cat-food-guide",
    slug: "dry-cat-food-guide",
    title: "راهنمای انتخاب غذای خشک گربه",
    category: "تغذیه",
    readTime: "۵ دقیقه مطالعه",
    image: IMAGES.article1,
    imageAlt: "گربه خاکستری در حال استراحت",
    excerpt:
      "غذای خشک بیش از نیمی از رژیم بیشتر گربه‌هاست؛ این‌که چه ترکیبی بخوانید و چطور مقدارش را تنظیم کنید، تفاوت بزرگی در سلامت گربه می‌سازد.",
    publishedAt: "۱۴۰۵/۰۸/۱۰",
    body: [
      {
        type: "p",
        text: "گربه‌ها گوشت‌خوارند و دستگاه گوارششان برای پروتئین حیوانی ساخته شده است. اولین چیزی که روی بسته غذای خشک باید ببینید، نه عکس خوش‌رنگ روی آن، بلکه فهرست مواد اولیه است: آیا گوشت یا فرآورده گوشتی در ردیف‌های اول آمده یا غلات و محصولات فرعی؟",
      },
      { type: "h2", text: "چه چیزی روی بسته را بخوانیم؟" },
      {
        type: "ul",
        items: [
          "درصد پروتئین خام: برای گربه بالغ سالم معمولاً ۳۰٪ و بیشتر مناسب است.",
          "منبع چربی: چربی حیوانی (مرغ، ماهی، پیه) بهتر از روغن‌های گیاهی است.",
          "افزودنی‌های ضروری: تورین، ویتامین A و آراشیدونیک اسید باید در ترکیبات باشد.",
          "خاکستر خام و فسفر: برای گربه‌های دارای مشکل کلیه، عدد پایین‌تر بهتر است.",
        ],
      },
      { type: "h2", text: "گربه‌ی من آب کم می‌خورد؛ غذای خشک ضرر دارد؟" },
      {
        type: "p",
        text: "غذای خشک رطوبت کمی دارد (حدود ۱۰٪) و اگر گربه کم‌آب باشد، ریسک مشکلات ادراری بالا می‌رود. راه‌حل ساده است: در کنار غذای خشک، غذای مرطوب یا آب‌پز بدون نمک اضافه کنید، چند کاسه آب در نقاط مختلف خانه بگذارید و از فواره آب استفاده کنید.",
      },
      {
        type: "note",
        text: "هر تغییر رژیم غذایی را در ۷ تا ۱۰ روز و به‌تدریج انجام دهید؛ نسبت غذای جدید را هر دو روز بیشتر کنید تا اسهال و بی‌اشتهایی پیش نیاید.",
      },
      { type: "h2", text: "چقدر غذا بدهم؟" },
      {
        type: "p",
        text: "جدول روی بسته نقطه شروع است، نه قانون. وزن، سن، میزان فعالیت و اینکه گربه عقیم شده یا نه، مقدار غذا را تغییر می‌دهد. هر دو هفته وزن گربه را با ترازو بسنجید و بر اساس آن مقدار را کم یا زیاد کنید؛ دنده‌ها باید زیر انگشت حس شوند اما نه دیده شوند.",
      },
      {
        type: "quote",
        text: "غذای گران‌تر همیشه بهتر نیست؛ غذای «مناسب» آن است که با سن، وزن و وضعیت سلامت گربه‌ی شما هم‌خوان باشد.",
      },
    ],
    faq: [
      {
        question: "غذای خشک را باید در یخچال نگه داشت؟",
        answer: "نه. بسته را در ظرف دربسته، جای خشک و خنک و دور از نور نگه دارید. یخچال رطوبت ایجاد می‌کند و طعم غذا را تغییر می‌دهد.",
      },
      {
        question: "تغییر ناگهانی برند غذای خشک مشکلی دارد؟",
        answer: "بله؛ معده گربه به تغییر ناگهانی حساس است. تغییر را در ۷ تا ۱۰ روز و به‌تدریج انجام دهید.",
      },
    ],
    related: ["dental-coat-health", "dog-separation-anxiety"],
    productIds: ["salmon-grain-free-cat", "chicken-cat-sticks"],
  },
  {
    id: "dog-separation-anxiety",
    slug: "dog-separation-anxiety",
    title: "کاهش اضطراب جدایی سگ با اسباب‌بازی‌های فکری",
    category: "رفتارشناسی",
    readTime: "۴ دقیقه مطالعه",
    image: IMAGES.article2,
    imageAlt: "سگ کورگی در حال بازی روی چمن",
    excerpt:
      "وقتی سگ تنها می‌ماند و پارس می‌کند یا وسایل را می‌جود، معمولاً مشکل «بدرفتاری» نیست؛ خستگی ذهنی کم است. اسباب‌بازی فکری بخشی از راه‌حل است.",
    publishedAt: "۱۴۰۵/۰۸/۰۲",
    body: [
      {
        type: "p",
        text: "اضطراب جدایی وقتی شکل می‌گیرد که سگ نتواند تنها ماندن را تحمل کند: پارس و زوزه مداوم، جویدن در و مبلمان، بی‌قراری و در موارد شدید تلاش برای فرار. قبل از هر چیز، شدت مشکل را بسنجید؛ اگر سگ به خودش آسیب می‌زند یا همسایه‌ها آسیب می‌بینند، کمک یک متخصص رفتار حیوانات لازم است.",
      },
      { type: "h2", text: "چرا اسباب‌بازی فکری کمک می‌کند؟" },
      {
        type: "p",
        text: "سگ‌ها برای پیدا کردن غذا ساخته شده‌اند. وقتی غذایشان در کاسه و بی‌زحمت آماده است، بخش بزرگی از انرژی ذهنی‌شان بی‌مصرف می‌ماند و در قالب جویدن و پارس بیرون می‌زند. اسباب‌بازی‌هایی که غذا را پنهان می‌کنند، همان غریزه جست‌وجو را فعال می‌کنند.",
      },
      {
        type: "ul",
        items: [
          "توپ یا مخروط با حفره‌های غذا: ساده‌ترین و مناسب شروع.",
          "تشکچه بویایی (snuffle mat): غذای خشک را لای پارچه‌ها پنهان کنید.",
          "اسباب‌بازی یخی: ماست بدون قند و شیرین‌کننده را با غذای خشک مخلوط و فریز کنید.",
          "جویدنی‌های سخت و مناسب جثه: برای سگ‌هایی که تمایل به جویدن مبلمان دارند.",
        ],
      },
      { type: "h2", text: "برنامه‌ی تمرین تنها ماندن" },
      {
        type: "p",
        text: "با ترک‌های چند ثانیه‌ای شروع کنید و برگردید، پیش از آن‌که سگ ناراحت شود. هر بار مدت را کمی بیشتر کنید. اسباب‌بازی فکری را فقط هنگام تنها ماندن بدهید تا برای سگ نشانه‌ی اتفاق خوب باشد. خداحافظی‌های طولانی و پراحساس، اضطراب را بیشتر می‌کند؛ آرام و کوتاه بیرون بروید.",
      },
      {
        type: "note",
        text: "پیش از تمرین، سگ را با پیاده‌روی و بازی جسمی خسته کنید. سگ خسته راحت‌تر می‌خوابد و تمرین سریع‌تر جواب می‌دهد.",
      },
      {
        type: "quote",
        text: "اسباب‌بازی جایگزین تمرین نیست، مکمل آن است؛ ترکیب خستگی جسمی، خستگی ذهنی و تمرین تدریجی بهترین نتیجه را می‌دهد.",
      },
    ],
    faq: [
      {
        question: "اسباب‌بازی فکری را چند وقت یک‌بار بدهم؟",
        answer: "روزانه، اما کوتاه: ۱۰ تا ۲۰ دقیقه در روز کافی است. هر روز اسباب‌بازی را عوض کنید تا تازگی‌اش را از دست ندهد.",
      },
      {
        question: "سگم اسباب‌بازی را می‌خورد؛ چه کنم؟",
        answer: "اسباب‌بازی را با جثه و قدرت جویدن سگ انتخاب کنید و هنگام استفاده اولیه کنارش باشید. اسباب‌بازی‌های پارچه‌ای را در حضور سگ نگه دارید.",
      },
    ],
    related: ["dry-cat-food-guide", "dental-coat-health"],
    productIds: ["dental-chew-ball", "velvet-cloud-bed"],
  },
  {
    id: "dental-coat-health",
    slug: "dental-coat-health",
    title: "۵ نکته طلایی برای سلامت دندان و موی حیوانات خانگی",
    category: "سلامت",
    readTime: "۶ دقیقه مطالعه",
    image: IMAGES.article3,
    imageAlt: "گربه در حال نگاه کردن به دوربین",
    excerpt:
      "دندان سالم و موی براق دو نشانه‌ی ساده اما مهم از سلامت عمومی حیوان خانگی هستند؛ هر دو با چند عادت هفتگی قابل حفظ‌اند.",
    publishedAt: "۱۴۰۵/۰۷/۲۵",
    body: [
      {
        type: "p",
        text: "بیشتر صاحبان حیوانات خانگی بوی بد دهان را «طبیعی» می‌دانند، در حالی که در ۸۰٪ سگ‌ها و ۷۰٪ گربه‌های بالای سه سال، نشانه‌ی بیماری لثه است. خبر خوب این است که با چند دقیقه در هفته می‌توان جلوی بخش زیادی از آن را گرفت.",
      },
      { type: "h2", text: "۱. مسواک زدن را جدی بگیرید" },
      {
        type: "p",
        text: "مسواک انگشتی و خمیردندان مخصوص حیوانات (نه خمیردندان انسان) را از سن پایین شروع کنید. هفته‌ای سه بار حداقل است؛ روزی یک بار ایده‌آل. اگر حیوان مقاومت می‌کند، با گذاشتن انگشت آغشته به خمیردندان روی دندان‌ها شروع کنید و هفته‌ها وقت بگذارید.",
      },
      { type: "h2", text: "۲. تشویقی دندانی، نه تنقلات بی‌فایده" },
      {
        type: "ul",
        items: [
          "تشویقی با بافت زبر و شکل ستاره‌ای یا حلقه‌ای، سطح بیشتری از دندان را تمیز می‌کند.",
          "جویدنی‌های سخت را با جثه حیوان انتخاب کنید؛ استخوان پخته و شاخ گوزن برای دندان خطرناک‌اند.",
          "اسباب‌بازی‌های دندانی را در برنامه هفتگی بگنجانید، نه فقط وقتی حیوان بی‌حوصله است.",
        ],
      },
      { type: "h2", text: "۳. شانه کردن، بخشی از سلامت پوست" },
      {
        type: "p",
        text: "شانه کردن هفته‌ای دو تا سه بار، موهای مرده را جدا می‌کند، گردش خون پوست را بهتر می‌کند و از گلوله‌ی مو در گربه‌ها جلوگیری می‌کند. برای موهای بلند، شانه فلزی دندانه‌درشت و برای موهای کوتاه، برس لاستیکی مناسب است.",
      },
      { type: "h2", text: "۴. حمام زیاد، دشمن موی سالم" },
      {
        type: "p",
        text: "بیشتر سگ‌ها هر ۴ تا ۶ هفته یک حمام کافی دارند و گربه‌ها معمولاً به حمام نیازی ندارند مگر توصیه دامپزشک. شامپوی مخصوص با pH پوست حیوان (نه شامپوی انسان) استفاده کنید و بعد از حمام کامل خشک کنید تا قارچ پوستی ایجاد نشود.",
      },
      { type: "h2", text: "۵. غذای مناسب، از درون اثر می‌گذارد" },
      {
        type: "p",
        text: "موی براق از چربی‌های باکیفیت (امگا ۳ و ۶) و پروتئین کافی می‌آید. اگر مو کدر، شکننده یا ریزش غیرفصلی دارد، قبل از خرید مکمل، کیفیت غذای اصلی را بررسی کنید و با دامپزشک درباره آزمایش‌های ساده مانند تیروئید مشورت کنید.",
      },
      {
        type: "note",
        text: "بوی بد دهان، لثه قرمز یا خون‌ریزی هنگام مسواک زدن را نادیده نگیرید؛ این‌ها نشانه‌ی التهاب لثه‌اند و به معاینه نیاز دارند.",
      },
    ],
    faq: [
      {
        question: "از چه سنی مسواک زدن را شروع کنم؟",
        answer: "از تولگی؛ حیوان جوان راحت‌تر عادت می‌کند. برای حیوان بالغ هم دیر نیست، فقط با صبر و مرحله‌به‌مرحله شروع کنید.",
      },
      {
        question: "چند بار حمام بدهم؟",
        answer: "برای بیشتر سگ‌ها هر ۴ تا ۶ هفته کافی است؛ حیوانات با پوست حساس طبق نظر دامپزشک. گربه معمولاً نیازی به حمام ندارد.",
      },
    ],
    related: ["dry-cat-food-guide", "dog-separation-anxiety"],
    productIds: ["oatmeal-pet-shampoo", "chicken-cat-sticks"],
  },
  {
    id: "summer-care",
    slug: "summer-care",
    title: "مراقبت از حیوان خانگی در روزهای گرم",
    category: "سلامت",
    readTime: "۴ دقیقه مطالعه",
    image: IMAGES.hero,
    imageAlt: "دو سگ در حال دویدن در ساحل",
    excerpt:
      "گرما برای حیوانات سریع‌تر از انسان خطرناک می‌شود؛ آن‌ها نمی‌توانند مثل ما عرق کنند. چند تغییر کوچک در برنامه روزانه، خطر گرمازدگی را کم می‌کند.",
    publishedAt: "۱۴۰۵/۰۷/۱۲",
    body: [
      {
        type: "p",
        text: "سگ‌ها بیشتر از طریق نفس‌نفس زدن خنک می‌شوند و گربه‌ها با لیسیدن موهایشان؛ به همین دلیل آستانه تحمل گرمایشان پایین‌تر از ماست. دمای بالای ۳۰ درجه برای بسیاری از نژادهای پوزه‌کوتاه و حیوانات مسن خطرناک است.",
      },
      { type: "h2", text: "پیاده‌روی را جابه‌جا کنید" },
      {
        type: "p",
        text: "صبح زود و بعد از غروب آفتاب بهترین زمان است. آسفالت داغ می‌تواند به پنجه آسیب بزند؛ با پشت دست چند ثانیه روی سطح بگذارید، اگر داغ است حیوان را روی چمن ببرید.",
      },
      {
        type: "ul",
        items: [
          "آب تازه و خنک همیشه در دسترس باشد؛ در سفر دو ظرف همراه ببرید.",
          "هرگز حیوان را در ماشین پارک‌شده تنها نگذارید، حتی چند دقیقه.",
          "یک گوشه سایه و کف کاشی یا تشک خنک برای استراحت فراهم کنید.",
          "بازی‌های شدید را به ساعات خنک منتقل کنید.",
        ],
      },
      {
        type: "note",
        text: "نفس‌نفس زدن شدید، لثه‌ی قرمز، بی‌قراری یا بی‌حالی ناگهانی نشانه‌ی گرمازدگی است؛ حیوان را به جای خنک ببرید و فوراً با دامپزشک تماس بگیرید.",
      },
    ],
    faq: [
      {
        question: "آیا یخ دادن به سگ در گرما خوب است؟",
        answer: "بلعیدن یخ برای بیشتر سگ‌ها بی‌خطر است؛ اگر دندان حساس یا معده حساس دارد، آب خنک با یخ‌های کوچک بهتر است.",
      },
    ],
    related: ["dental-coat-health", "dog-separation-anxiety"],
    productIds: ["velvet-cloud-bed", "ceramic-bowl-stand"],
  },
  {
    id: "new-kitten-checklist",
    slug: "new-kitten-checklist",
    title: "چک‌لیست هفته اول آمدن بچه‌گربه به خانه",
    category: "مراقبت",
    readTime: "۵ دقیقه مطالعه",
    image: IMAGES.catFood,
    imageAlt: "کاسه غذای خشک گربه",
    excerpt:
      "هفته اول تعیین می‌کند بچه‌گربه چقدر سریع به خانه‌ی جدید اعتماد می‌کند. با یک اتاق کوچک، چند وسیله ضروری و آرامش، شروع خوبی بسازید.",
    publishedAt: "۱۴۰۵/۰۶/۲۸",
    body: [
      {
        type: "p",
        text: "بچه‌گربه‌ی تازه‌آمده به خانه به فضای زیاد نیاز ندارد؛ به یک پناهگاه کوچک، امن و قابل پیش‌بینی نیاز دارد. یک اتاق که در روزهای اول فقط برای او باشد، بهترین شروع است.",
      },
      { type: "h2", text: "پیش از ورود، چه چیزهایی لازم است؟" },
      {
        type: "ul",
        items: [
          "خاک و ظرف خاک: دست‌کم یک ظرف برای هر گربه به‌علاوه یک، دور از ظرف غذا.",
          "کاسه آب و غذای مخصوص بچه‌گربه با پروتئین بالا.",
          "جای خواب نرم و یک پناهگاه مانند جعبه با پارچه‌ی آشنا.",
          "اسباب‌بازی سبک برای شکار و تعقیب، نه اسباب‌بازی با نخ بلند.",
          "حامل مناسب برای ویزیت دامپزشک.",
        ],
      },
      { type: "h2", text: "روزهای اول چه کنیم؟" },
      {
        type: "p",
        text: "اولین ۲۴ ساعت را آرام بگذارید: صدای بلند، مهمان و بازی طولانی را به تعویق بیندازید. بگذارید خودش اتاق را کشف کند. با صدای آرام صحبت کنید و از تماس اجباری خودداری کنید. ویزیت اول دامپزشک را در ۴۸ تا ۷۲ ساعت اول برنامه‌ریزی کنید: وزن، انگل و واکسن.",
      },
      {
        type: "note",
        text: "غذای بچه‌گربه را عوض نکنید؛ همان غذایی که در پناهگاه می‌خورد را چند هفته ادامه دهید و بعد به‌تدریج تغییر دهید.",
      },
    ],
    faq: [
      {
        question: "بچه‌گربه چند وقت یک‌بار باید غذا بخورد؟",
        answer: "تا حدود ۶ ماهگی، ۳ تا ۴ وعده کوچک در روز؛ پس از آن می‌توانید به ۲ وعده برسید.",
      },
    ],
    related: ["dry-cat-food-guide", "dental-coat-health"],
    productIds: ["salmon-grain-free-cat", "velvet-cloud-bed"],
  },
  {
    id: "leash-training",
    slug: "leash-training",
    title: "چطور سگ را به قلاده و بند عادت دهیم؟",
    category: "رفتارشناسی",
    readTime: "۳ دقیقه مطالعه",
    image: IMAGES.collar,
    imageAlt: "قلاده چرمی سگ",
    excerpt:
      "کشیدن بند و مقاومت هنگام قلاده‌بندی، بیشتر از سگ، از شروع نادرست تمرین می‌آید. تمرین درست، چند هفته زمان می‌برد اما یک عمر راه‌رفتن آرام می‌دهد.",
    publishedAt: "۱۴۰۵/۰۶/۱۵",
    body: [
      {
        type: "p",
        text: "قلاده نباید چیزی باشد که فقط هنگام رفتن به خیابان از جعبه بیرون بیاید؛ باید بخشی از روز عادی سگ شود. با بند کوتاه در خانه شروع کنید و هر بار که قلاده را می‌بینید، پاداش بدهید.",
      },
      { type: "h2", text: "مراحل تمرین" },
      {
        type: "ul",
        items: [
          "قلاده را روی زمین بگذارید و هر بار که سگ به آن نگاه کرد، پاداش بدهید.",
          "قلاده را چند ثانیه ببندید و باز کنید؛ به‌تدریج زمان را زیاد کنید.",
          "بند را وصل کنید و در خانه چند قدم بی‌هدف راه بروید.",
          "کشش بند را با ایستادن پاسخ دهید: هر بار که بند کشیده شد، بایستید تا بند شل شود.",
          "قلاده‌ی سفت و زنجیر خفه‌کننده را کنار بگذارید؛ هارنس مناسب‌تر است.",
        ],
      },
      {
        type: "note",
        text: "برای سگ‌های با گردن حساس یا نژادهای کوچک، هارنس (بند سینه) فشار را از گردن و نای برمی‌دارد.",
      },
    ],
    faq: [
      {
        question: "سگ من هنگام دیدن قلاده هیجان‌زده می‌شود؛ اشکالی دارد؟",
        answer: "نه، هیجان خوب است؛ فقط قبل از بستن قلاده چند ثانیه آرام‌شدن را تمرین کنید تا بیرون رفتن با کشش شروع نشود.",
      },
    ],
    related: ["dog-separation-anxiety", "summer-care"],
    productIds: ["leather-dog-collar", "dental-chew-ball"],
  },
];

/**
 * Product detail content for the shop pages (`/product/:slug`).
 *
 * The list itself is `DEMO_PRODUCTS`; everything a dedicated product page needs
 * beyond the card — gallery, highlights, spec table, ingredients, reviews, FAQ —
 * lives here so a product row stays small and the page stays data-driven.
 * When the ecommerce plugin is installed, the live row replaces the catalog
 * entry and these extras simply do not apply (see `getProductDetail`).
 */
export const PRODUCT_DETAILS = {
  "royal-canin-adult-dog": {
    brand: "ROYAL CANIN",
    badges: ["پرفروش‌ترین", "تأییدشده توسط دامپزشکان"],
    gallery: [IMAGES.dogFood, IMAGES.bowl, IMAGES.promo],
    highlights: [
      "پروتئین مرغ و برنج با قابلیت هضم بالا",
      "متعادل‌کننده وزن و حفظ توده عضلانی",
      "غنی از EPA/DHA برای سلامت مفاصل",
      "دانه‌بندی مناسب سگ‌های بالغ نژاد متوسط",
    ],
    specs: [
      { key: "وزن بسته", value: "۳ کیلوگرم" },
      { key: "گروه سنی", value: "بالغ (۱ تا ۷ سال)" },
      { key: "منبع پروتئین", value: "مرغ" },
      { key: "پروتئین خام", value: "۲۵٪" },
      { key: "چربی خام", value: "۱۴٪" },
      { key: "کشور تولید", value: "فرانسه" },
    ],
    ingredients:
      "گوشت مرغ خشک‌شده، برنج، ذرت، چربی حیوانی، گندم، گلوتن ذرت، پالپ چغندر، روغن ماهی (منبع EPA/DHA)، مواد معدنی، ویتامین‌ها (A، D3، E، C)، تورین.",
    usage:
      "روزانه ۲ وعده؛ مقدار بر اساس وزن سگ از جدول روی بسته تعیین می‌شود. همیشه آب تازه در دسترس باشد و تغییر رژیم در ۷ روز انجام شود.",
    warnings: "دور از دسترس کودکان و در جای خشک و خنک نگهداری شود. برای سگ‌های دارای بیماری کلیوی یا قلبی با دامپزشک مشورت کنید.",
    reviews: [
      { id: "r1", name: "مهدی رضایی", rating: 5, date: "۱۴۰۵/۰۷/۲۰", text: "بعد از دو هفته موهای سگم براق‌تر شد و اشتهایش بهتر شده. بسته‌بندی سالم رسید." },
      { id: "r2", name: "نگار احمدی", rating: 4, date: "۱۴۰۵/۰۶/۳۰", text: "کیفیت خوبه، فقط ای کاش بسته ۵ کیلویی هم موجود باشه." },
    ],
    faq: [
      { question: "این غذا برای توله‌سگ هم مناسب است؟", answer: "نه؛ این فرمول برای سگ‌های بالغ ۱ تا ۷ سال تنظیم شده است. برای توله از غذای مخصوص توله استفاده کنید." },
      { question: "بعد از باز کردن بسته چطور نگهداری کنم؟", answer: "در ظرف دربسته، جای خشک و خنک و دور از نور؛ بسته را در یخچال نگذارید." },
    ],
    related: ["salmon-grain-free-cat", "ceramic-bowl-stand", "velvet-cloud-bed"],
  },
  "salmon-grain-free-cat": {
    brand: "REFLEX PLUS",
    badges: ["بدون غلات", "مناسب معده حساس"],
    gallery: [IMAGES.catFood, IMAGES.bowl, IMAGES.catTreats],
    highlights: [
      "پروتئین سالمون تازه به‌عنوان منبع اصلی",
      "بدون گندم، ذرت و سویا",
      "پری‌بیوتیک برای تعادل فلور روده",
      "تورین و ویتامین E برای سلامت قلب و پوست",
    ],
    specs: [
      { key: "وزن بسته", value: "۲ کیلوگرم" },
      { key: "گروه سنی", value: "بالغ (۱ تا ۷ سال)" },
      { key: "منبع پروتئین", value: "سالمون" },
      { key: "پروتئین خام", value: "۳۲٪" },
      { key: "چربی خام", value: "۱۵٪" },
      { key: "ویژگی", value: "بدون غلات" },
    ],
    ingredients:
      "سالمون تازه (۲۵٪)، پروتئین سالمون خشک‌شده، نخود، نشاسته سیب‌زمینی، چربی مرغ، پالپ چغندر، روغن ماهی، تورین، پری‌بیوتیک (FOS)، ویتامین‌ها و مواد معدنی.",
    usage:
      "روزانه ۲ تا ۳ وعده کوچک؛ مقدار بر اساس وزن گربه. در کنار غذای خشک، آب تازه و در صورت تمایل غذای مرطوب بدهید.",
    warnings: "برای بچه‌گربه زیر ۱ سال مناسب نیست. در صورت مشاهده تغییر ناگهانی اشتها یا وزن با دامپزشک تماس بگیرید.",
    reviews: [
      { id: "r1", name: "سارا محمدی", rating: 5, date: "۱۴۰۵/۰۷/۱۵", text: "گربه‌ام بدغذا بود و این را خورد. بوی غذا هم تند نیست." },
      { id: "r2", name: "امیر کریمی", rating: 4, date: "۱۴۰۵/۰۶/۱۸", text: "برای معده حساس گربه‌ام خوب بود. قیمت کمی بالاست." },
      { id: "r3", name: "لیلا ن.", rating: 5, date: "۱۴۰۵/۰۵/۰۲", text: "بعد از یک ماه موهایش نرم‌تر شده." },
    ],
    faq: [
      { question: "«بدون غلات» یعنی بدون کربوهیدرات؟", answer: "نه؛ نشاسته سیب‌زمینی و نخود جایگزین غلات شده‌اند. هدف حذف گندم و ذرت است." },
      { question: "برای گربه عقیم‌شده مناسب است؟", answer: "مناسب است، اما مقدار روزانه را با توجه به وزن کنترل کنید تا اضافه‌وزن رخ ندهد." },
    ],
    related: ["chicken-cat-sticks", "ceramic-bowl-stand", "royal-canin-adult-dog"],
  },
  "dental-chew-ball": {
    brand: "TRIXIE",
    badges: ["ضدجویدن", "مناسب سگ و گربه"],
    gallery: [IMAGES.toy, IMAGES.collar, IMAGES.bowl],
    highlights: [
      "لاستیک طبیعی مقاوم و بدون BPA",
      "شیارهای دندانی برای تمیز کردن سطح دندان",
      "قابل پر کردن با تشویقی",
      "شست‌وشو با آب گرم",
    ],
    specs: [
      { key: "جنس", value: "لاستیک طبیعی" },
      { key: "قطر", value: "۷ سانتی‌متر" },
      { key: "مناسب", value: "سگ کوچک تا متوسط / گربه" },
      { key: "رنگ", value: "چندرنگ" },
    ],
    ingredients: "لاستیک طبیعی غیرسمی، بدون BPA و فتالات.",
    usage: "روزانه ۱۰ تا ۲۰ دقیقه در اختیار حیوان بگذارید. تشویقی را داخل شیارها قرار دهید و پس از هر بار استفاده با آب گرم بشویید.",
    warnings: "هنگام استفاده اولیه کنار حیوان باشید. در صورت ایجاد پارگی، اسباب‌بازی را دور بیندازید.",
    reviews: [
      { id: "r1", name: "پویا ص.", rating: 5, date: "۱۴۰۵/۰۷/۰۸", text: "سگم ساعت‌ها با آن سرگرم است و دیگر مبل را نمی‌جود." },
      { id: "r2", name: "مریم ک.", rating: 4, date: "۱۴۰۵/۰۶/۱۲", text: "خوب است اما برای سگ بزرگ کمی کوچک است." },
    ],
    faq: [
      { question: "برای سگ‌های با جویدن شدید مناسب است؟", answer: "برای جویدن معمولی مناسب است؛ برای سگ‌های بسیار قوی‌فک، مدل‌های مخصوص جویدن سخت را انتخاب کنید." },
    ],
    related: ["leather-dog-collar", "chicken-cat-sticks", "velvet-cloud-bed"],
  },
  "velvet-cloud-bed": {
    brand: "TRIXIE",
    badges: ["قابل شست‌وشو", "ضدحساسیت"],
    gallery: [IMAGES.bed, IMAGES.hero, IMAGES.promo],
    highlights: [
      "روکش مخمل نرم با زیپ قابل جدا شدن",
      "پرکننده الیاف ضدحساسیت",
      "کف ضدلغزش و لبه بلند برای تکیه دادن",
      "مناسب سگ و گربه تا ۱۵ کیلوگرم",
    ],
    specs: [
      { key: "اندازه", value: "۶۰ × ۵۰ × ۲۰ سانتی‌متر" },
      { key: "روکش", value: "مخمل پلی‌استر" },
      { key: "پرکننده", value: "الیاف سیلیکونی ضدحساسیت" },
      { key: "شست‌وشو", value: "ماشین لباسشویی ۳۰ درجه" },
    ],
    ingredients: "روکش مخمل، الیاف سیلیکونی، کف ضدلغزش.",
    usage: "روکش را قبل از شست‌وشو جدا کنید و در برنامه ملایم بشویید. از خشک‌کن با حرارت بالا استفاده نکنید.",
    warnings: "پیش از استفاده اولین بار، پارگی دوخت‌ها را بررسی کنید.",
    reviews: [
      { id: "r1", name: "حسین م.", rating: 5, date: "۱۴۰۵/۰۷/۲۲", text: "گربه‌ام از روز اول رفت داخلش و دیگر جای دیگری نمی‌خوابد." },
      { id: "r2", name: "زهرا ب.", rating: 4, date: "۱۴۰۵/۰۶/۰۵", text: "نرم و خوش‌ساخت است، کمی بزرگ‌تر از تصور من بود." },
    ],
    faq: [
      { question: "لبه‌ها فرم خود را از دست می‌دهند؟", answer: "با شست‌وشو در برنامه ملایم و خشک کردن در سایه، فرم لبه‌ها حفظ می‌شود." },
    ],
    related: ["ceramic-bowl-stand", "dental-chew-ball", "salmon-grain-free-cat"],
  },
  "leather-dog-collar": {
    brand: "BEAPHAR",
    badges: ["دست‌ساز", "چرم طبیعی"],
    gallery: [IMAGES.collar, IMAGES.hero, IMAGES.toy],
    highlights: [
      "چرم طبیعی با دوخت دست",
      "سگک فلزی مقاوم و حلقه D جوش‌خورده",
      "لبه‌های گرد و بدون اصطکاک",
      "مناسب سگ‌های متوسط تا بزرگ",
    ],
    specs: [
      { key: "جنس", value: "چرم طبیعی" },
      { key: "طول قابل تنظیم", value: "۳۵ تا ۵۰ سانتی‌متر" },
      { key: "عرض", value: "۲.۵ سانتی‌متر" },
      { key: "مناسب", value: "سگ متوسط تا بزرگ" },
    ],
    ingredients: "چرم طبیعی دباغی‌شده، سگک فولادی، حلقه D.",
    usage: "برای انتخاب اندازه، دور گردن را با یک انگشت فاصله اندازه بگیرید. چرم طبیعی به‌مرور نرم می‌شود.",
    warnings: "از قرار دادن قلاده در آب خودداری کنید؛ برای شنا از قلاده ضدآب استفاده کنید.",
    reviews: [
      { id: "r1", name: "آرش ط.", rating: 5, date: "۱۴۰۵/۰۷/۱۱", text: "بوی چرم طبیعی می‌دهد و دوختش تمیز است." },
      { id: "r2", name: "نازنین ر.", rating: 5, date: "۱۴۰۵/۰۶/۲۶", text: "برای لابرادور من اندازه‌اش عالی بود." },
    ],
    faq: [
      { question: "چطور اندازه درست را انتخاب کنم؟", answer: "دور گردن را با متر اندازه بگیرید و ۲ سانتی‌متر اضافه کنید؛ قلاده باید جا برای یک انگشت داشته باشد." },
    ],
    related: ["dental-chew-ball", "velvet-cloud-bed", "oatmeal-pet-shampoo"],
  },
  "ceramic-bowl-stand": {
    brand: "BEAPHAR",
    badges: ["سرامیک بهداشتی", "پایه چوبی"],
    gallery: [IMAGES.bowl, IMAGES.dogFood, IMAGES.catFood],
    highlights: [
      "ارتفاع استاندارد برای راحتی گردن",
      "سرامیک بدون سرب و قابل شست‌وشو",
      "پایه چوب طبیعی با پد ضدلغزش",
      "ظرفیت ۴۰۰ میلی‌لیتر",
    ],
    specs: [
      { key: "جنس ظرف", value: "سرامیک" },
      { key: "جنس پایه", value: "چوب راش" },
      { key: "ظرفیت", value: "۴۰۰ میلی‌لیتر" },
      { key: "ارتفاع", value: "۱۲ سانتی‌متر" },
    ],
    ingredients: "سرامیک، چوب راش با پوشش بی‌خطر.",
    usage: "ظرف را روزانه با آب و مایع ظرفشویی بشویید؛ پایه چوبی را با پارچه نمدار تمیز کنید.",
    warnings: "برای ماشین ظرفشویی مناسب نیست. از ضربه زدن به لبه سرامیک خودداری کنید.",
    reviews: [
      { id: "r1", name: "فرزانه پ.", rating: 5, date: "۱۴۰۵/۰۷/۲۹", text: "سگم دیگر گردنش را خم نمی‌کند و راحت غذا می‌خورد." },
      { id: "r2", name: "بهنام ب.", rating: 4, date: "۱۴۰۵/۰۶/۰۳", text: "کیفیت سرامیک خوب است، پایه چوبی هم محکم است." },
    ],
    faq: [
      { question: "ظرف را می‌شود در ماشین ظرفشویی شست؟", answer: "نه؛ سرامیک با شوینده قوی ماشین ظرفشویی کدر می‌شود. شست‌وشوی دستی توصیه می‌شود." },
    ],
    related: ["royal-canin-adult-dog", "salmon-grain-free-cat", "velvet-cloud-bed"],
  },
  "chicken-cat-sticks": {
    brand: "GIMCAT",
    badges: ["۹۵٪ گوشت مرغ", "بدون نمک افزوده"],
    gallery: [IMAGES.catTreats, IMAGES.catFood, IMAGES.bowl],
    highlights: [
      "تشویقی نرم و کم‌کالری",
      "بدون شکر و نمک افزوده",
      "مناسب آموزش و پاداش روزانه",
      "بسته‌بندی به‌صورت استیک‌های جداگانه",
    ],
    specs: [
      { key: "وزن بسته", value: "۱۶۰ گرم" },
      { key: "تعداد", value: "۲۰ استیک" },
      { key: "منبع پروتئین", value: "۹۵٪ مرغ" },
      { key: "مناسب", value: "گربه بالغ" },
    ],
    ingredients: "گوشت مرغ (۹۵٪)، نشاسته، گلیسیرین گیاهی، ویتامین E.",
    usage: "روزانه حداکثر ۲ استیک به‌عنوان پاداش. تشویقی جایگزین غذای کامل نیست.",
    warnings: "بعد از بازشدن بسته، در یخچال نگهداری کنید و تا ۳ روز مصرف کنید.",
    reviews: [
      { id: "r1", name: "شیرین ج.", rating: 5, date: "۱۴۰۵/۰۷/۰۳", text: "گربه‌ام برایش می‌میرد! برای آموزش خیلی خوب است." },
      { id: "r2", name: "کامران ن.", rating: 5, date: "۱۴۰۵/۰۶/۱۱", text: "قیمت مناسب و کیفیت خوب." },
    ],
    faq: [
      { question: "روزی چند تا بدهم؟", answer: "حداکثر ۲ عدد در روز؛ تشویقی نباید بیش از ۱۰٪ کالری روزانه را تشکیل دهد." },
    ],
    related: ["salmon-grain-free-cat", "dental-chew-ball", "ceramic-bowl-stand"],
  },
  "oatmeal-pet-shampoo": {
    brand: "JOSERA",
    badges: ["بدون سولفات", "مناسب پوست حساس"],
    gallery: [IMAGES.shampoo, IMAGES.bed, IMAGES.hero],
    highlights: [
      "عصاره جو دوسر و آلوئه‌ورا",
      "pH متعادل برای پوست حیوان",
      "بدون سولفات و پارابن",
      "بوی ملایم بدون تحریک",
    ],
    specs: [
      { key: "حجم", value: "۳۰۰ میلی‌لیتر" },
      { key: "نوع پوست", value: "حساس / خشک" },
      { key: "مناسب", value: "سگ و گربه" },
      { key: "بدون", value: "سولفات، پارابن" },
    ],
    ingredients: "آب، عصاره جو دوسر، آلوئه‌ورا، گلیسرین گیاهی، سورفکتانت ملایم، اسانس طبیعی.",
    usage: "پس از خیس کردن موها، شامپو را رقیق کنید و ماساژ دهید؛ سپس کامل آبکشی و خشک کنید. هر ۴ تا ۶ هفته استفاده کنید.",
    warnings: "از تماس با چشم خودداری کنید. برای حیوانات زیر ۸ هفته با دامپزشک مشورت کنید.",
    reviews: [
      { id: "r1", name: "الهام س.", rating: 5, date: "۱۴۰۵/۰۷/۱۷", text: "پوست سگم حساس است و هیچ قرمزی ایجاد نشد." },
      { id: "r2", name: "رضا ف.", rating: 4, date: "۱۴۰۵/۰۶/۲۱", text: "بوی ملایمی دارد، کف کمی دارد اما تمیز می‌کند." },
    ],
    faq: [
      { question: "برای گربه هم استفاده کنم؟", answer: "بله؛ pH آن برای گربه هم مناسب است. گربه‌ها معمولاً نیازی به حمام مکرر ندارند." },
    ],
    related: ["velvet-cloud-bed", "leather-dog-collar", "dental-chew-ball"],
  },
};

/** Shop-page copy reused by the product page breadcrumb. */
export const PRODUCT_PAGE = {
  breadcrumbHome: "خانه",
  breadcrumbShop: "فروشگاه",
  inStock: "موجود در انبار",
  outOfStock: "ناموجود",
  lowStock: "تنها چند عدد باقی مانده",
  addToCart: "افزودن به سبد خرید",
  added: "افزوده شد",
  buyNow: "خرید سریع",
  wishlist: "افزودن به علاقه‌مندی‌ها",
  wished: "در علاقه‌مندی‌ها",
  share: "کپی لینک محصول",
  shared: "لینک کپی شد",
  sku: "کد محصول",
  brandLabel: "برند",
  deliveryTitle: "ارسال و تحویل",
  deliveryBody: "ارسال به سراسر کشور؛ سفارش‌های قبل از ساعت ۱۴ همان روز آماده‌سازی می‌شوند.",
  returnsTitle: "بازگشت کالا",
  returnsBody: "۷ روز مهلت بازگشت، به شرط باز نشدن بسته‌بندی اصلی.",
  authenticityTitle: "اصالت کالا",
  authenticityBody: "تأمین از توزیع‌کننده رسمی با بررسی تاریخ انقضا.",
  tabs: { description: "توضیحات", specs: "مشخصات", usage: "روش استفاده", reviews: "نظرات" },
  highlightsTitle: "ویژگی‌های کلیدی",
  ingredientsTitle: "ترکیبات",
  usageTitle: "روش استفاده و نگهداری",
  warningTitle: "هشدارها",
  reviewedBy: "بر اساس {count} نظر ثبت‌شده",
  noReviews: "هنوز نظری برای این محصول ثبت نشده است.",
  faqTitle: "پرسش‌های پرتکرار",
  relatedTitle: "محصولات مشابه",
  viewFullPage: "مشاهده صفحه کامل محصول",
  recentlyTitle: "پیشنهاد پتی‌پا",
  notFoundTitle: "این محصول پیدا نشد",
  notFoundBody: "ممکن است نشانی اشتباه باشد یا محصول از فروشگاه حذف شده باشد.",
  backToShop: "بازگشت به فروشگاه",
  secureNote: "پرداخت امن با درگاه‌های معتبر بانکی",
};

/** Category chips of the magazine index. `id` is also the filter value. */
export const ARTICLE_CATEGORIES = [
  { id: "all", label: "همه" },
  { id: "تغذیه", label: "تغذیه" },
  { id: "سلامت", label: "سلامت" },
  { id: "رفتارشناسی", label: "رفتارشناسی" },
  { id: "مراقبت", label: "مراقبت" },
];

export const MAGAZINE = {
  title: "مجله سلامت پتی‌پا",
  description:
    "راهنماهای کوتاه و کاربردی برای تغذیه، سلامت و رفتار دوست پشمالوی شما — نوشته‌شده برای زندگی واقعی، نه برای قفسه کتاب.",
  heroTitle: "مجله سلامت",
  heroSubtitle:
    "تغذیه، سلامت، رفتار و مراقبت روزمره؛ هر هفته یک راهنمای تازه از تیم پتی‌پا برای این‌که تصمیم‌های بهتری برای دوست پشمالوی خود بگیرید.",
  featuredLabel: "مقاله ویژه",
  readMore: "ادامه مطلب",
  backToMagazine: "بازگشت به مجله سلامت",
  relatedTitle: "مقالات مرتبط",
  contentsTitle: "در این مقاله می‌خوانید",
  faqTitle: "پرسش‌های پرتکرار",
  relatedProductsTitle: "محصولات مرتبط با این مقاله",
  emptyState: "مقاله‌ای با این دسته پیدا نشد.",
  disclaimer:
    "مطالب مجله سلامت پتی‌پا جنبه آموزشی دارد و جای معاینه دامپزشک را نمی‌گیرد. برای تشخیص و درمان با دامپزشک مشورت کنید.",
};

/**
 * The مجله سلامت route displays `/articles` and `/articles/:slug`; anything
 * else a link might contain should be treated as a 404 by the page itself.
 */
export const MAGAZINE_ROUTES = { index: ROUTES.articles, article: ROUTES.article };

/**
 * درباره ما — the story page. Numbers are deliberately qualitative where the
 * store has no verified figure, so nothing here claims a fake statistic.
 */
export const ABOUT = {
  title: "درباره پتی‌پا",
  description:
    "پتی‌پا یک فروشگاه اینترنتی تخصصی برای غذا، تشویقی و لوازم حیوانات خانگی است؛ ساخته‌شده توسط چند سرپرست حیوان که می‌دانند انتخاب درست چقدر مهم است.",
  hero: {
    eyebrow: "داستان ما",
    headline: "ما هم روزی نمی‌دانستیم کدام غذا درست است",
    body:
      "پتی‌پا از یک سؤال ساده شروع شد: چرا پیدا کردن غذای مناسب برای یک سگ یا گربه باید این‌قدر سخت باشد؟ قفسه‌ها پر از بسته‌های رنگارنگ است، اما اطلاعات واقعی کم. ما تصمیم گرفتیم فروشگاهی بسازیم که به‌جای فروختن «بیشترین»، درست‌ترین انتخاب را پیشنهاد بدهد.",
    image: IMAGES.promo,
    imageAlt: "سگ کورگی روی چمن سبز",
  },
  stats: [
    { id: "brands", value: "۶", label: "برند تخصصی انتخاب‌شده" },
    { id: "categories", value: "۲", label: "دسته اصلی: غذای خشک و لوازم" },
    { id: "shipping", value: "۲۴ ساعت", label: "هدف ما برای آماده‌سازی سفارش" },
    { id: "support", value: "۷ روز", label: "پاسخگویی در طول هفته" },
  ],
  values: [
    {
      id: "honest",
      title: "شفافیت در ترکیبات",
      description:
        "برای هر غذای خشک، ترکیبات اصلی و منبع پروتئین را می‌نویسیم؛ اگر اطلاعاتی را نمی‌دانیم، ادعا نمی‌کنیم.",
      icon: "search",
    },
    {
      id: "vet",
      title: "مشورت با دامپزشک",
      description:
        "محتوای مجله سلامت با نگاه آموزشی نوشته می‌شود و همیشه تأکید می‌کند که تشخیص و درمان کار دامپزشک است.",
      icon: "stethoscope",
    },
    {
      id: "care",
      title: "بسته‌بندی و ارسال مراقبتی",
      description:
        "بسته‌ها طوری بسته‌بندی می‌شوند که ظرف شیشه‌ای و غذای خشک سالم برسند؛ سفارش‌های حساس زودتر آماده می‌شوند.",
      icon: "package",
    },
    {
      id: "support",
      title: "پشتیبانی انسانی",
      description:
        "اگر محصولی مناسب حیوان شما نبود، پیش از هر چیز راه‌حل را با شما بررسی می‌کنیم؛ بازگشت کالا بخشی از کار ماست.",
      icon: "heart",
    },
  ],
  story: [
    {
      id: "start",
      title: "از یک دفترچه یادداشت",
      text: "اولین فهرست محصولات را روی دفترچه نوشتیم: غذاهایی که خودمان برای حیوان‌هایمان استفاده می‌کردیم و به آن‌ها اعتماد داشتیم.",
    },
    {
      id: "magazine",
      title: "مجله سلامت",
      text: "وقتی دیدیم بیشتر سؤال‌ها درباره «چطور» است نه «چه»، مجله سلامت را راه انداختیم؛ راهنماهای کوتاه، بدون اصطلاحات پیچیده.",
    },
    {
      id: "today",
      title: "امروز",
      text: "همان اصل اول را نگه داشته‌ایم: کمتر بفروش، درست‌تر راهنمایی کن. هر محصولی که در پتی‌پا می‌بینید از همین فیلتر گذشته است.",
    },
  ],
  faq: [
    {
      question: "پتی‌پا محصولات را از کجا تأمین می‌کند؟",
      answer:
        "محصولات از واردکنندگان و توزیع‌کنندگان رسمی برندها تأمین می‌شوند. برای هر کالا اصالت و تاریخ انقضا بررسی می‌شود.",
    },
    {
      question: "اگر محصول مناسب حیوان من نبود چه کنم؟",
      answer:
        "با پشتیبانی تماس بگیرید. اگر بسته باز نشده باشد، بازگشت کالا در بازه اعلام‌شده انجام می‌شود و هزینه به کیف پول یا حساب شما برمی‌گردد.",
    },
    {
      question: "ارسال چقدر طول می‌کشد؟",
      answer:
        "سفارش‌ها معمولاً در کمتر از ۲۴ ساعت کاری آماده و تحویل پست یا پیک می‌شوند؛ زمان رسیدن به مقصد به شهر شما بستگی دارد.",
    },
    {
      question: "آیا مشاوره تغذیه هم می‌دهید؟",
      answer:
        "راهنمای عمومی می‌دهیم، اما تشخیص و رژیم درمانی کار دامپزشک است. برای مشکلات پزشکی حتماً با دامپزشک مشورت کنید.",
    },
  ],
  /** Anchored sections the footer's legal links point to. */
  legal: {
    termsTitle: "قوانین و مقررات",
    terms: [
      "ثبت سفارش در پتی‌پا به معنی پذیرش قیمت‌ها و شرایط اعلام‌شده در صفحه محصول است.",
      "قیمت‌ها به تومان و شامل مالیات بر ارزش افزوده طبق قانون است.",
      "در صورت ناموجود شدن کالا پس از پرداخت، مبلغ کامل به کیف پول یا حساب شما بازگردانده می‌شود.",
    ],
    privacyTitle: "حریم خصوصی",
    privacy: [
      "اطلاعات تماس شما فقط برای پیگیری سفارش و پشتیبانی استفاده می‌شود.",
      "شماره یا ایمیل شما در خبرنامه فقط برای ارسال پیشنهادها و راهنماها ذخیره می‌شود و در اختیار شخص ثالث قرار نمی‌گیرد.",
      "می‌توانید هر زمان درخواست حذف اطلاعات خود را از طریق پشتیبانی ثبت کنید.",
    ],
  },
  cta: {
    title: "سؤالی دارید؟",
    body: "تیم پشتیبانی پتی‌پا در ساعات کاری پاسخ می‌دهد؛ درباره انتخاب غذا، اندازه قلاده یا هر چیز دیگری بپرسید.",
    primary: { label: "مشاهده محصولات", href: ROUTES.dryFood },
    secondary: { label: "خواندن مجله سلامت", href: ROUTES.articles },
  },
};

export const NEWSLETTER = {
  title: "در خبرنامه ما عضو شوید!",
  description:
    "کد تخفیف ۱۵٪ اولین خرید + راهنمای رایگان مراقبت از پت را همین حالا هدیه بگیرید.",
  placeholder: "ایمیل یا شماره موبایل خود را وارد کنید...",
  cta: "عضویت",
  code: "SHIRAZ15",
  codeLabel: "عضویت شما انجام شد! کد تخفیف ۱۵٪ شما:",
  copy: "کپی",
  copied: "کپی شد",
  invalid: "لطفاً یک ایمیل یا شماره موبایل معتبر وارد کنید.",
  imageAlt: "سگ بامزه عضویت خبرنامه",
};

export const FOOTER = {
  bio: "مرجع تخصصی خرید غذای خشک و تر، تشویقی، قلاده، تخت خواب و لوازم بهداشتی سگ و گربه با ضمانت اصالت و مشاوره دامپزشکی.",
  socials: [
    { id: "instagram", label: "اینستاگرام", href: "#" },
    { id: "telegram", label: "تلگرام", href: "#" },
    { id: "whatsapp", label: "واتساپ", href: "#" },
  ],
  quickLinksTitle: "دسترسی سریع",
  quickLinks: [
    { label: "صفحه اصلی", href: ROUTES.home },
    { label: "غذای خشک", href: ROUTES.dryFood },
    { label: "لوازم جانبی", href: ROUTES.accessories },
    { label: "مجله سلامت", href: ROUTES.articles },
    { label: "درباره ما", href: ROUTES.about },
  ],
  supportTitle: "خدمات مشتریان",
  /**
   * Phone, email and address are intentionally absent: the footer only shows
   * them when the store's own settings provide them (ecommerce plugin →
   * storefront settings), so the page never publishes invented contact data.
   */
  support: {
    hours: "پاسخگویی همه‌روزه، ۹ صبح تا ۹ شب",
    channels: "مشاوره تخصصی تغذیه و پیگیری سفارش‌ها",
  },
  trustTitle: "ضمانت و مجوزها",
  trust: [
    { id: "payment", label: "پرداخت امن", icon: "shield" },
    { id: "authentic", label: "ضمانت اصالت کالا", icon: "badge" },
    { id: "shipping", label: "ارسال سریع", icon: "truck" },
    { id: "returns", label: "بازگشت ۷ روزه", icon: "refresh" },
  ],
  legal: [
    { label: "قوانین و مقررات", href: `${ROUTES.about}#terms` },
    { label: "حریم خصوصی", href: `${ROUTES.about}#privacy` },
  ],
  copyright: "تمامی حقوق برای بوتیک حیوانات خانگی شیراز پاوز (Shiraz Paws & Co.) محفوظ است.",
};
