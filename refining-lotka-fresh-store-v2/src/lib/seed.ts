import type { db as Database } from "@/db";
import { categories, contentBlocks, products } from "@/db/schema";

type Db = typeof Database;

export const SEED_CATEGORIES = [
  {
    id: "poultry",
    name: "مرغ",
    tagline: "مرغ تازهٔ بومی، سینه، ران و فیله",
    description:
      "مرغ از مرغداری‌های گیلان، کشتار صبح همان روز؛ بدون فریز، بدون آنتی‌بیوتیک اضافه.",
    image: "/images/cat-poultry.jpg",
    hue: "#17564A",
    sortOrder: 1,
    visible: true,
  },
  {
    id: "meat",
    name: "گوشت",
    tagline: "گوسفند و گوساله، چربی‌گیری روزانه",
    description:
      "گوشت تازهٔ قرمز با استخوان‌بندی تمیز، آویزان شده در سردخانهٔ اختصاصی لوتکا.",
    image: "/images/cat-meat.jpg",
    hue: "#7A2E24",
    sortOrder: 2,
    visible: true,
  },
  {
    id: "fish",
    name: "ماهی تازه",
    tagline: "صید روز دریای خزر، تمیزکاری رایگان",
    description:
      "هر صبح از بندرگاه آستانهٔ اشرفیه می‌رسد؛ سالمون، قزل‌آلا، کپور و ماهی‌های فصلی.",
    image: "/images/cat-fish.jpg",
    hue: "#1E5F7A",
    sortOrder: 3,
    visible: true,
  },
  {
    id: "shrimp",
    name: "میگو",
    tagline: "میگوی درشت، پاک‌شده و آمادهٔ پخت",
    description:
      "میگوی پرورشی چابهار و صید طبیعی خزر؛ درشت، تازه و بی‌بو.",
    image: "/images/cat-shrimp.jpg",
    hue: "#C75B39",
    sortOrder: 4,
    visible: true,
  },
  {
    id: "salted",
    name: "ماهی شور و دودی",
    tagline: "شور و دودی به روش سنتی گیلان",
    description:
      "ماهی شور، دودی و مباله با نمک دریا و چوب توسک؛ دست‌ساز همان‌جا کنار پیشخوان.",
    image: "/images/cat-salted.jpg",
    hue: "#4B5D67",
    sortOrder: 5,
    visible: true,
  },
] as const;

const V = {
  kg: ["نیم کیلو", "یک کیلو", "دو کیلو"],
  g: ["۲۵۰ گرم", "۵۰۰ گرم", "یک کیلو"],
  size: ["کوچک", "متوسط", "درشت"],
  pcs: ["یک عدد", "دو عدد", "سه عدد"],
};

type SeedProduct = {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  price: number;
  unit: string;
  stock: number;
  origin: string;
  tags: string[];
  image: string;
  gallery: string[];
  featured: boolean;
  visible: boolean;
  rating: number;
  reviewCount: number;
  sortOrder: number;
};

export const SEED_PRODUCTS: SeedProduct[] = [
  {
    id: "chicken-whole",
    name: "مرغ کامل بومی",
    description:
      "مرغ کامل از مرغداری بومی رودسر؛ پوکی گوشت، استخوان محکم و بوی طبیعی. همان روز کشتار می‌شود، هیچ‌وقت منجمد نمی‌شود. مناسب خورش، مرغ‌شکم‌پر و سوپ.",
    categoryId: "poultry",
    price: 148000,
    unit: "کیلوگرم",
    stock: 46,
    origin: "رودسر، گیلان",
    tags: ["تازه", "بومی"],
    image: "/images/cat-poultry.jpg",
    gallery: ["/images/cat-poultry.jpg", "/images/gallery-prep.jpg"],
    featured: true,
    visible: true,
    rating: 48,
    reviewCount: 62,
    sortOrder: 1,
  },
  {
    id: "chicken-breast",
    name: "سینه مرغ بدون استخوان",
    description:
      "سینهٔ تمزشده، پوک و بدون استخوان، مناسب رژیمی و رستورانی. برش یکنواخت، وزن خالص تحویلی.",
    categoryId: "poultry",
    price: 210000,
    unit: "کیلوگرم",
    stock: 38,
    origin: "رودسر، گیلان",
    tags: ["پروتئین", "رژیمی"],
    image: "/images/cat-poultry.jpg",
    gallery: ["/images/cat-poultry.jpg"],
    featured: true,
    visible: true,
    rating: 49,
    reviewCount: 84,
    sortOrder: 2,
  },
  {
    id: "chicken-thigh",
    name: "ران مرغ",
    description:
      "ران کامل با پوست، برای کباب و خورشت؛ آبدارتر از سینه و بافت نرم.",
    categoryId: "poultry",
    price: 165000,
    unit: "کیلوگرم",
    stock: 30,
    origin: "رودسر، گیلان",
    tags: ["تازه"],
    image: "/images/cat-poultry.jpg",
    gallery: ["/images/cat-poultry.jpg"],
    featured: false,
    visible: true,
    rating: 47,
    reviewCount: 41,
    sortOrder: 3,
  },
  {
    id: "chicken-wing",
    name: "بال و جای مرغ",
    description:
      "بال و جای تمزشده، مناسب فینگر‌فود و مهمانی؛ تمیزکاری و بندبندی رایگان.",
    categoryId: "poultry",
    price: 120000,
    unit: "کیلوگرم",
    stock: 25,
    origin: "رودسر، گیلان",
    tags: ["اقتصادی"],
    image: "/images/cat-poultry.jpg",
    gallery: ["/images/cat-poultry.jpg"],
    featured: false,
    visible: true,
    rating: 46,
    reviewCount: 27,
    sortOrder: 4,
  },
  {
    id: "lamb-shoulder",
    name: "گوشت گوسفندی چرخ‌کرده",
    description:
      "گوشت ران و کتف گوسفند، چرخ دوباره با چربی کنترل‌شدهٔ ۲۰٪؛ مناسب کباب کوبیده و جوجه‌کباب.",
    categoryId: "meat",
    price: 890000,
    unit: "کیلوگرم",
    stock: 22,
    origin: "تالش، گیلان",
    tags: ["کبابی", "تازه"],
    image: "/images/cat-meat.jpg",
    gallery: ["/images/cat-meat.jpg", "/images/gallery-shop.jpg"],
    featured: true,
    visible: true,
    rating: 50,
    reviewCount: 96,
    sortOrder: 5,
  },
  {
    id: "lamb-leg",
    name: "ران گوسفندی با استخوان",
    description:
      "ران کامل با استخوان ران، برای شام میهمانی و جوجه‌گری. استخوان‌بندی تمیز و چربی رویی کم.",
    categoryId: "meat",
    price: 1180000,
    unit: "کیلوگرم",
    stock: 12,
    origin: "تالش، گیلان",
    tags: ["مناسبتی"],
    image: "/images/cat-meat.jpg",
    gallery: ["/images/cat-meat.jpg"],
    featured: false,
    visible: true,
    rating: 49,
    reviewCount: 38,
    sortOrder: 6,
  },
  {
    id: "beef-chunk",
    name: "گوشت گوساله تکه‌ای",
    description:
      "گوشت گردن و سینهٔ گوساله، برای خورش و قورمه‌سبزی؛ رنگ روشن و بافت یکنواخت.",
    categoryId: "meat",
    price: 1420000,
    unit: "کیلوگرم",
    stock: 18,
    origin: "اردبیل",
    tags: ["خورشتی"],
    image: "/images/cat-meat.jpg",
    gallery: ["/images/cat-meat.jpg"],
    featured: true,
    visible: true,
    rating: 48,
    reviewCount: 54,
    sortOrder: 7,
  },
  {
    id: "beef-mince",
    name: "گوشت گوساله چرخ‌کرده",
    description:
      "چرخ‌کردهٔ دوباره با چربی ۱۰٪، مناسب شامپوری و کتلت؛ رطوبت کنترل‌شده.",
    categoryId: "meat",
    price: 1350000,
    unit: "کیلوگرم",
    stock: 20,
    origin: "اردبیل",
    tags: ["روزمره"],
    image: "/images/cat-meat.jpg",
    gallery: ["/images/cat-meat.jpg"],
    featured: false,
    visible: true,
    rating: 47,
    reviewCount: 45,
    sortOrder: 8,
  },
  {
    id: "salmon",
    name: "سالمون تازه",
    description:
      "سالمون پرورشی با فیلهٔ تمیز، چربی یکنواخت و بوی دریایی ملایم. فیله‌بندی رایگان طبق سفارش.",
    categoryId: "fish",
    price: 1290000,
    unit: "کیلوگرم",
    stock: 14,
    origin: "پره‌سر، گیلان",
    tags: ["اُمگا۳", "فیله"],
    image: "/images/cat-fish.jpg",
    gallery: ["/images/cat-fish.jpg", "/images/hero-counter.jpg"],
    featured: true,
    visible: true,
    rating: 50,
    reviewCount: 71,
    sortOrder: 9,
  },
  {
    id: "trout",
    name: "قزل‌آلا",
    description:
      "قزل‌آلای تازهٔ مزارع سلیمان‌آباد؛ گوشت صورتی، مناسب سرخ کردن و بخارپز.",
    categoryId: "fish",
    price: 720000,
    unit: "کیلوگرم",
    stock: 26,
    origin: "شمال تهران",
    tags: ["روزانه"],
    image: "/images/cat-fish.jpg",
    gallery: ["/images/cat-fish.jpg"],
    featured: false,
    visible: true,
    rating: 47,
    reviewCount: 33,
    sortOrder: 10,
  },
  {
    id: "carp",
    name: "کپور درشت",
    description:
      "کپور درشت برای ماهی‌شور و کباب؛ تمیزکاری و فلس‌گیری رایگان انجام می‌شود.",
    categoryId: "fish",
    price: 380000,
    unit: "کیلوگرم",
    stock: 30,
    origin: "دریای خزر",
    tags: ["اقتصادی"],
    image: "/images/cat-fish.jpg",
    gallery: ["/images/cat-fish.jpg"],
    featured: false,
    visible: true,
    rating: 45,
    reviewCount: 22,
    sortOrder: 11,
  },
  {
    id: "shrimp-large",
    name: "میگوی درشت",
    description:
      "میگوی درشت پرورشی با سر و رودهٔ تمیز؛ بافت سفت، مناسب گریل و پلو.",
    categoryId: "shrimp",
    price: 980000,
    unit: "کیلوگرم",
    stock: 16,
    origin: "چابهار",
    tags: ["درشت", "پاک‌شده"],
    image: "/images/cat-shrimp.jpg",
    gallery: ["/images/cat-shrimp.jpg"],
    featured: true,
    visible: true,
    rating: 49,
    reviewCount: 58,
    sortOrder: 12,
  },
  {
    id: "shrimp-medium",
    name: "میگوی متوسط",
    description:
      "میگوی متوسط مناسب خورش میگو و سوپ؛ نسبت قیمت به حجم عالی.",
    categoryId: "shrimp",
    price: 640000,
    unit: "کیلوگرم",
    stock: 24,
    origin: "چابهار",
    tags: ["روزانه"],
    image: "/images/cat-shrimp.jpg",
    gallery: ["/images/cat-shrimp.jpg"],
    featured: false,
    visible: true,
    rating: 46,
    reviewCount: 29,
    sortOrder: 13,
  },
  {
    id: "salted-fish",
    name: "ماهی شور",
    description:
      "ماهی شور با نمک دریا و دو روز ماندن در تشت سفالی؛ طعم شور و کلاسیک گیلان.",
    categoryId: "salted",
    price: 460000,
    unit: "کیلوگرم",
    stock: 20,
    origin: "لاهیجان، گیلان",
    tags: ["سنتی"],
    image: "/images/cat-salted.jpg",
    gallery: ["/images/cat-salted.jpg"],
    featured: false,
    visible: true,
    rating: 48,
    reviewCount: 40,
    sortOrder: 14,
  },
  {
    id: "smoked-fish",
    name: "ماهی دودی",
    description:
      "دودی شده با چوب توسک و آتش کم؛ گوشت فشرده، مناسب صبحانه و مزه.",
    categoryId: "salted",
    price: 890000,
    unit: "کیلوگرم",
    stock: 9,
    origin: "لاهیجان، گیلان",
    tags: ["دودی", "محدود"],
    image: "/images/cat-salted.jpg",
    gallery: ["/images/cat-salted.jpg", "/images/gallery-prep.jpg"],
    featured: true,
    visible: true,
    rating: 50,
    reviewCount: 61,
    sortOrder: 15,
  },
  {
    id: "mullet-roe",
    name: " تخ ماهی (میل‌ماهی)",
    description:
      "تخ ماهی کاملاً تمیز و آمادهٔ سرخ کردن؛ کمیاب فصلی، فقط تا آخر پاییز.",
    categoryId: "salted",
    price: 2450000,
    unit: "کیلوگرم",
    stock: 4,
    origin: "انزلی، گیلان",
    tags: ["فصلی", "کمیاب"],
    image: "/images/cat-salted.jpg",
    gallery: ["/images/cat-salted.jpg"],
    featured: false,
    visible: true,
    rating: 50,
    reviewCount: 18,
    sortOrder: 16,
  },
];

export const SEED_CONTENT: Record<string, unknown> = {
  site: {
    name: "لوتکا",
    tagline: "پیشخوان تازه",
    latin: "LOTKA · FRESH COUNTER",
    city: "لاهیجان",
    phone: "۰۱۳ ۴۲۲۲ ۰۰۰۰",
    phoneHref: "+981342220000",
    address: "گیلان، لاهیجان، خیابان شهید بهشتی، نبش بازار ماهی‌فروشان",
    hours: "هر روز ۶:۰۰ صبح تا ۲۲:۰۰ · جمعه ۶:۰۰ تا ۱۳:۰۰",
    announcement: "زنجیرهٔ سرد تا درِ خانه · ارسال رایگان بالای ۲٬۰۰۰٬۰۰۰ تومان",
    freeShippingFrom: 2000000,
    currency: "تومان",
    taxId: "۴۱۱۳۸۷۶۵۴۳۲۱",
    instagram: "@lotka.fresh",
  },
  hero: {
    eyebrow: "لاهیجان · از سال ۱۳۸۹",
    title: "هر صبح ساعت شش، پیشخوان پر می‌شود",
    body: "گوشت، مرغ و ماهی تازه که همان روز کشتار و صید شده؛ تمیزکاری رایگان، بسته‌بندی در کاغذ کرافت و ارسال با زنجیرهٔ سرد تا درِ خانه.",
    ctaPrimary: "مشاهدهٔ محصولات",
    ctaSecondary: "خدمات لوتکا",
    image: "/images/hero-counter.jpg",
    stats: [
      { value: "۶:۰۰", label: "ساعت ورود بار به پیشخوان" },
      { value: "۰٪", label: "مواد نگهدارنده و فریز" },
      { value: "۲۴س", label: "از صید تا درِ خانه" },
    ],
  },
  promo: {
    eyebrow: "پیشنهاد این هفته",
    title: "بستهٔ صبحانهٔ شمال",
    body: "ماهی دودی، تخ ماهی و پنیر لیقوان با کاغذ کرافت و روبان؛ آمادهٔ هدیه دادن.",
    price: 1890000,
    image: "/images/gallery-prep.jpg",
    cta: "سفارش بسته",
  },
  home: {
    categoriesTitle: "پیشخوان را ببین",
    categoriesBody: "پنج دسته، هر کدام با صف اختصاصی و فروشندهٔ ثابت.",
    featuredTitle: "امروز تازه رسید",
    featuredBody: "انتخاب پیشخوان‌دار لوتکا برای امروز — تا اتمام بار.",
    servicesTitle: "خدماتی که پشت پیشخوان انجام می‌شود",
    quote:
      "چیزی که روی پیشخوان می‌بینید، همان چیزی است که ساعت شش صبح از ماشین پایین آمده.",
    quoteBy: "کامران لوتکا · پیشخوان‌دار",
  },
  about: {
    title: "یک پیشخوان کوچک، یک زنجیرهٔ سرد بلند",
    body: "لوتکا از یک مغازهٔ ده متری در بازار ماهی‌فروشان لاهیجان شروع شد. امروز همان صف صبحگاهی هست، فقط بزرگ‌تر: سردخانهٔ اختصاصی، پیک‌های ثابت و پیشخوانی که هر روز ساعت شش پر می‌شود.",
    image: "/images/gallery-shop.jpg",
    points: [
      "کشتار و صید همان روز؛ هیچ محصولی منجمد نمی‌شود",
      "تمیزکاری، فیله‌بندی و بندبندی بدون هزینهٔ اضافه",
      "بسته‌بندی در کاغذ کرافت، بدون یونولیت",
      "ارسال با کیف یخ‌خورده تا درِ خانه در لاهیجان و رشت",
    ],
  },
  services: [
    {
      key: "delivery",
      title: "ارسال و زنجیرهٔ سرد",
      body: "سفارش تا ساعت ۱۴ همان روز می‌رسد؛ کیف یخ‌خورده و پیک اختصاصی در لاهیجان و رشت.",
      icon: "truck",
    },
    {
      key: "cleaning",
      title: "تمیزکاری و فیله‌بندی",
      body: "ماهی را پولک می‌زنیم، استخوان در می‌آوریم، مرغ را تکه می‌کنیم — بدون هزینهٔ اضافه.",
      icon: "scissors",
    },
    {
      key: "b2b",
      title: "سفارش رستوران و کافه",
      body: "قیمت عمده، فاکتور رسمی و تحویل ثابت هفتگی برای آشپزخانه‌های شهر.",
      icon: "store",
    },
    {
      key: "bulk",
      title: "تخفیف تعداد و وفاداری",
      body: "از ده کیلو به بالا قیمت پیشخوان اعمال می‌شود؛ مشتریان ثابت اعتبار ماهانه می‌گیرند.",
      icon: "badge",
    },
  ],
  faq: [
    {
      q: "بار تازه چه ساعتی می‌رسد؟",
      a: "هر صبح حدود ساعت شش بار از بندر و مرغداری می‌رسد و تا ساعت هشت روی پیشخوانچیده می‌شود. اگر دیرتر بیایید، بعضی اقلام تمام شده‌اند.",
    },
    {
      q: "تمیزکاری ماهی رایگان است؟",
      a: "بله. پولک‌گیری، شکم‌پارکی، فیله‌بندی و تکه‌کردن مرغ بدون هزینه انجام می‌شود. فقط کافی است هنگام سفارش بنویسید چه برشی می‌خواهید.",
    },
    {
      q: "ارسال چطور انجام می‌شود؟",
      a: "با کیف یخ‌خورده و پیک اختصاصی. در لاهیجان همان روز، در رشت فردا صبح. سفارش‌های بالای ۲٬۰۰۰٬۰۰۰ تومان رایگان ارسال می‌شود.",
    },
    {
      q: "امکان بازگشت کالا هست؟",
      a: "به دلیل ماهیت فرآورده‌های پروتئینی تازه، بازگشت نداریم؛ اما اگر محصول معیوب یا نامرغوب باشد، همان روز تعویض یا بازپرداخت می‌شود.",
    },
    {
      q: "فاکتور رسمی می‌دهید؟",
      a: "بله، برای رستوران‌ها و شرکت‌ها با شناسهٔ مالیاتی فاکتور رسمی صادر می‌کنیم.",
    },
  ],
  gallery: [
    { image: "/images/hero-counter.jpg", caption: "پیشخوان، ساعت شش و ربع" },
    { image: "/images/gallery-shop.jpg", caption: "مغازه در نور صبح" },
    { image: "/images/gallery-prep.jpg", caption: "اتاق آماده‌سازی" },
    { image: "/images/gallery-delivery.jpg", caption: "بارگیری برای ارسال" },
    { image: "/images/cat-fish.jpg", caption: "یخ، ماهی، کاغذ کرافت" },
    { image: "/images/cat-meat.jpg", caption: "گوشت روز روی بلوک" },
  ],
  testimonials: [
    {
      name: "مریم رستگار",
      city: "لاهیجان",
      text: "سال‌هاست صبح‌ها از این صف رد می‌شوم و هر بار همان بوی تازه را دارد. بسته‌بندی کاغذی‌شان واقعاً فکر شده.",
    },
    {
      name: "بهزاد کاظمی",
      city: "رشت",
      text: "رستورانم هر هفته گوشت و مرغ را از لوتکا می‌گیرد. فاکتور رسمی، ساعت ثابت و هیچ‌وقت کیفیت پایین نیامده.",
    },
    {
      name: "نگار امینی",
      city: "تهران",
      text: "ماهی دودی‌شان را با پست سرد فرستادند، بسته سالم رسید. تخ ماهی فصلی‌اش را حتماً امتحان کنید.",
    },
  ],
};

export async function seedIfEmpty(database: Db) {
  const cats = await database.select({ id: categories.id }).from(categories).limit(1);
  if (cats.length === 0) {
    await database
      .insert(categories)
      .values(SEED_CATEGORIES as never)
      .onConflictDoNothing();
  }

  const prods = await database.select({ id: products.id }).from(products).limit(1);
  if (prods.length === 0) {
    await database.insert(products).values(SEED_PRODUCTS).onConflictDoNothing();
  }

  for (const [key, value] of Object.entries(SEED_CONTENT)) {
    await database
      .insert(contentBlocks)
      .values({ key, value })
      .onConflictDoNothing();
  }
}
