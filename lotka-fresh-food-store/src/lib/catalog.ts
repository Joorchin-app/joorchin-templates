import { db } from "@/db";
import { categories, products, testimonials } from "@/db/schema";
import { eq } from "drizzle-orm";

export type Category = {
  id: string;
  slug: string;
  nameFa: string;
  tagline: string | null;
  image: string | null;
  hue: string | null;
};

export type Variant = { label: string; mult: number };

export type Product = {
  id: string;
  slug: string;
  nameFa: string;
  categorySlug: string;
  description: string | null;
  image: string | null;
  priceToman: number;
  unit: string;
  variants: Variant[];
  stockKg: number;
  origin: string | null;
  tags: string[];
  rating: number;
  reviewCount: number;
  featured: boolean;
  active: boolean;
};

export type Testimonial = {
  id: string;
  nameFa: string;
  role: string | null;
  city: string | null;
  quote: string;
  rating: number;
  source: string;
};

const V = {
  kg: [
    { label: "نیم کیلو", mult: 0.5 },
    { label: "یک کیلو", mult: 1 },
    { label: "دو کیلو", mult: 2 },
  ],
  g: [
    { label: "۲۵۰ گرم", mult: 0.25 },
    { label: "۵۰۰ گرم", mult: 0.5 },
    { label: "یک کیلو", mult: 1 },
  ],
  size: [
    { label: "کوچک", mult: 0.7 },
    { label: "متوسط", mult: 1 },
    { label: "درشت", mult: 1.5 },
  ],
  pcs: [
    { label: "یک عدد", mult: 1 },
    { label: "دو عدد", mult: 2 },
    { label: "سه عدد", mult: 3 },
  ],
  flavor: [
    { label: "یک کیلو · ساده", mult: 1 },
    { label: "یک کیلو · زعفرانی", mult: 1.08 },
    { label: "نیم کیلو · فلفلی", mult: 0.55 },
  ],
} satisfies Record<string, Variant[]>;

export const CATEGORIES: Category[] = [
  {
    id: "poultry",
    slug: "poultry",
    nameFa: "مرغ",
    tagline: "مرغ تازهٔ بومی، سینه، ران و فیلهٔ آمادهٔ پخت",
    image: "images/cat-chicken.jpg",
    hue: "#17564A",
  },
  {
    id: "meat",
    slug: "meat",
    nameFa: "گوشت",
    tagline: "گوسفند و گوساله، چربی‌گیری‌شده روی تخته",
    image: "images/cat-meat.jpg",
    hue: "#7A2E24",
  },
  {
    id: "fish",
    slug: "fish",
    nameFa: "ماهی",
    tagline: "صید روز دریای خزر، روی یخ",
    image: "images/cat-fish.jpg",
    hue: "#1E5F7A",
  },
  {
    id: "shrimp",
    slug: "shrimp",
    nameFa: "میگو",
    tagline: "میگوی درشت، پاک‌شده و آمادهٔ سرخ کردن",
    image: "images/cat-shrimp.jpg",
    hue: "#C75B39",
  },
  {
    id: "salted",
    slug: "salted",
    nameFa: "ماهی شور",
    tagline: "شور و دودی به روش سنتی گیلان",
    image: "images/cat-salted.jpg",
    hue: "#4B5D67",
  },
];

type Seed = Omit<Product, "id"> & { id?: string };

const SEED_PRODUCTS: Seed[] = [
  // ── مرغ ───────────────────────────────────────────────
  {
    slug: "chicken-whole",
    nameFa: "مرغ کامل بومی",
    categorySlug: "poultry",
    description:
      "مرغ کامل از مرغداری بومی رودسر؛ پوکی گوشت، استخوان محکم و بوی کم. همان روز قطع و روی یخ می‌آید.",
    image: "images/cat-chicken.jpg",
    priceToman: 148000,
    unit: "کیلوگرم",
    variants: V.kg,
    stockKg: 46,
    origin: "رودسر، گیلان",
    tags: ["تازه", "بومی"],
    rating: 48,
    reviewCount: 62,
    featured: true,
    active: true,
  },
  {
    slug: "chicken-breast",
    nameFa: "سینه مرغ بدون استخوان",
    categorySlug: "poultry",
    description: "سینهٔ تمیزشده بدون پوک و بدون استخوان، مناسب رژیمی و رستورانی.",
    image: "images/cat-chicken.jpg",
    priceToman: 210000,
    unit: "کیلوگرم",
    variants: V.kg,
    stockKg: 38,
    origin: "رودسر، گیلان",
    tags: ["پرپروتئین", "رژیمی"],
    rating: 49,
    reviewCount: 84,
    featured: true,
    active: true,
  },
  {
    slug: "chicken-thigh",
    nameFa: "ران مرغ",
    categorySlug: "poultry",
    description: "ران کامل با پوک، برای کباب و خورشت؛ آبدار و نرم.",
    image: "images/cat-chicken.jpg",
    priceToman: 165000,
    unit: "کیلوگرم",
    variants: V.kg,
    stockKg: 30,
    origin: "رودسر، گیلان",
    tags: ["تازه"],
    rating: 47,
    reviewCount: 41,
    featured: false,
    active: true,
  },
  {
    slug: "chicken-wing",
    nameFa: "بال و جای مرغ",
    categorySlug: "poultry",
    description: "بال و جای تمیزشده، مناسب فینگر فود و مهمانی.",
    image: "images/cat-chicken.jpg",
    priceToman: 120000,
    unit: "کیلوگرم",
    variants: V.kg,
    stockKg: 25,
    origin: "رودسر، گیلان",
    tags: ["اقتصادی"],
    rating: 46,
    reviewCount: 27,
    featured: false,
    active: true,
  },
  {
    slug: "chicken-cut",
    nameFa: "مرغ تیکه‌شده",
    categorySlug: "poultry",
    description: "تیکه‌شدهٔ یک‌دست، آمادهٔ پخت؛ سرخ و تیکه را جدا می‌کنیم.",
    image: "images/cat-chicken.jpg",
    priceToman: 155000,
    unit: "کیلوگرم",
    variants: V.kg,
    stockKg: 34,
    origin: "رودسر، گیلان",
    tags: ["آماده"],
    rating: 47,
    reviewCount: 33,
    featured: false,
    active: true,
  },
  {
    slug: "minced-chicken",
    nameFa: "مرغ چرخ‌کرده",
    categorySlug: "poultry",
    description: "چرخ‌کردهٔ تازه با چربی کنترل‌شده، برای کتلت و شامی.",
    image: "images/cat-chicken.jpg",
    priceToman: 175000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 18,
    origin: "رودسر، گیلان",
    tags: ["چرخ‌کرده"],
    rating: 46,
    reviewCount: 22,
    featured: false,
    active: true,
  },
  {
    slug: "chicken-liver",
    nameFa: "جگر و دل مرغ",
    categorySlug: "poultry",
    description: "جگر و دل تازهٔ همان روز، خون‌گیری‌شده و شسته.",
    image: "images/cat-chicken.jpg",
    priceToman: 95000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 9,
    origin: "رودسر، گیلان",
    tags: ["آهن‌دار"],
    rating: 45,
    reviewCount: 14,
    featured: false,
    active: true,
  },
  {
    slug: "chicken-fillet-marinated",
    nameFa: "فیله مرغ مارینادشده",
    categorySlug: "poultry",
    description: "فیلهٔ نازک با ماریناد ساده، زعفرانی یا فلفلی؛ همان‌ شب قبل آماده می‌شود.",
    image: "images/cat-chicken.jpg",
    priceToman: 265000,
    unit: "کیلوگرم",
    variants: V.flavor,
    stockKg: 14,
    origin: "آشپزخانهٔ لوتکا",
    tags: ["ماریناد", "آماده"],
    rating: 50,
    reviewCount: 39,
    featured: true,
    active: true,
  },

  // ── گوشت ──────────────────────────────────────────────
  {
    slug: "lamb-leg",
    nameFa: "راسته گوسفندی",
    categorySlug: "meat",
    description: "راستهٔ گوسفند نر با چربی متعادل؛ برای کباب و جوجه‌کباب یک‌دست.",
    image: "images/cat-meat.jpg",
    priceToman: 1650000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 16,
    origin: "دامداری سحرخیز، رودبار",
    tags: ["کبابی"],
    rating: 49,
    reviewCount: 57,
    featured: true,
    active: true,
  },
  {
    slug: "lamb-minced",
    nameFa: "چرخ‌کرده گوسفندی",
    categorySlug: "meat",
    description: "چرخ‌کردهٔ دوباره با نسبت گوشت و چربی ۸۰ به ۲۰؛ خوش‌ریشه و پرطعم.",
    image: "images/cat-meat.jpg",
    priceToman: 1450000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 21,
    origin: "دامداری سحرخیز، رودبار",
    tags: ["چرخ‌کرده"],
    rating: 48,
    reviewCount: 66,
    featured: true,
    active: true,
  },
  {
    slug: "beef-minced",
    nameFa: "چرخ‌کرده گوساله",
    categorySlug: "meat",
    description: "گوسالهٔ تازه با چربی کم، مناسب قیمه و کتلت.",
    image: "images/cat-meat.jpg",
    priceToman: 1150000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 24,
    origin: "کشتارگاه مجاز لاهیجان",
    tags: ["کم‌چرب"],
    rating: 47,
    reviewCount: 48,
    featured: false,
    active: true,
  },
  {
    slug: "beef-fillet",
    nameFa: "فیله گوساله",
    categorySlug: "meat",
    description: "پشت‌گوسالهٔ بدون استخوان؛ نرم، برای استیک و تکه‌های درشت.",
    image: "images/cat-meat.jpg",
    priceToman: 1850000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 11,
    origin: "کشتارگاه مجاز لاهیجان",
    tags: ["لوکس"],
    rating: 50,
    reviewCount: 31,
    featured: true,
    active: true,
  },
  {
    slug: "lamb-ribs",
    nameFa: "دنده گوسفندی",
    categorySlug: "meat",
    description: "دندهٔ دست‌چین‌شده با گوشت روی استخوان؛ برای تنوری و کباب.",
    image: "images/cat-meat.jpg",
    priceToman: 1750000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 9,
    origin: "دامداری سحرخیز، رودبار",
    tags: ["کبابی"],
    rating: 49,
    reviewCount: 25,
    featured: false,
    active: true,
  },
  {
    slug: "lamb-shank",
    nameFa: "ماهیچه گوسفندی",
    categorySlug: "meat",
    description: "ماهیچهٔ یک‌دست با رگهٔ ظریف؛ عالی برای خورشت و آبگوشت.",
    image: "images/cat-meat.jpg",
    priceToman: 1550000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 13,
    origin: "دامداری سحرخیز، رودبار",
    tags: ["خورشتی"],
    rating: 48,
    reviewCount: 19,
    featured: false,
    active: true,
  },
  {
    slug: "beef-stew",
    nameFa: "گوشت خورشتی گوساله",
    categorySlug: "meat",
    description: "تکه‌های یک‌دست خورشتی، چربی‌گیری‌شده و آمادهٔ پخت.",
    image: "images/cat-meat.jpg",
    priceToman: 1250000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 19,
    origin: "کشتارگاه مجاز لاهیجان",
    tags: ["خورشتی"],
    rating: 46,
    reviewCount: 23,
    featured: false,
    active: true,
  },
  {
    slug: "lamb-variety",
    nameFa: "کله‌پاچه و امعاء",
    categorySlug: "meat",
    description: "تمیز و شسته‌شده، همان روز؛ برای کله‌پاچه و دل‌وجیگر.",
    image: "images/cat-meat.jpg",
    priceToman: 890000,
    unit: "کیلوگرم",
    variants: V.kg,
    stockKg: 7,
    origin: "کشتارگاه مجاز لاهیجان",
    tags: ["سنتی"],
    rating: 45,
    reviewCount: 12,
    featured: false,
    active: true,
  },

  // ── ماهی ──────────────────────────────────────────────
  {
    slug: "caspian-whitefish",
    nameFa: "ماهی سفید خزری",
    categorySlug: "fish",
    description: "صید شب بندرانزلی، چشم روشن و پولک سالم؛ شورپای گیلانی با آن بی‌رقیب است.",
    image: "images/cat-fish.jpg",
    priceToman: 720000,
    unit: "عدد",
    variants: V.size,
    stockKg: 22,
    origin: "بندرانزلی",
    tags: ["صید روز", "خزر"],
    rating: 50,
    reviewCount: 91,
    featured: true,
    active: true,
  },
  {
    slug: "rainbow-trout",
    nameFa: "قزل‌آلای رنگین‌کمان",
    categorySlug: "fish",
    description: "پرورشی سردآب، گوشت صورتی و محکم؛ برای سرخ کردن و فر.",
    image: "images/cat-fish.jpg",
    priceToman: 640000,
    unit: "عدد",
    variants: V.size,
    stockKg: 18,
    origin: "مزرعهٔ پرورش ماهی، اشکور",
    tags: ["پرورشی"],
    rating: 48,
    reviewCount: 44,
    featured: false,
    active: true,
  },
  {
    slug: "carp",
    nameFa: "کپور معمولی",
    categorySlug: "fish",
    description: "کپور درشت برای ماهی‌شور و کبابی؛ گوشت شیرین و استخوان نرم.",
    image: "images/cat-fish.jpg",
    priceToman: 380000,
    unit: "عدد",
    variants: V.size,
    stockKg: 26,
    origin: "برکه‌های رودسر",
    tags: ["اقتصادی"],
    rating: 45,
    reviewCount: 18,
    featured: false,
    active: true,
  },
  {
    slug: "salmon-fillet",
    nameFa: "فیله سلمون نروژی",
    categorySlug: "fish",
    description: "فیلهٔ بدون استخوان با رگهٔ چربی یک‌دست؛ مناسب ساشیمی و تنوری.",
    image: "images/cat-fish.jpg",
    priceToman: 890000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 12,
    origin: "وارداتی، زنجیرهٔ سرد",
    tags: ["لوکس", "بدون استخوان"],
    rating: 49,
    reviewCount: 37,
    featured: true,
    active: true,
  },
  {
    slug: "whitefish-fillet",
    nameFa: "فیله ماهی سفید",
    categorySlug: "fish",
    description: "فیلهٔ ماهی سفید خزری، پوک‌شده و آمادهٔ مصرف؛ بدون بو.",
    image: "images/cat-fish.jpg",
    priceToman: 980000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 10,
    origin: "بندرانزلی",
    tags: ["آماده"],
    rating: 49,
    reviewCount: 26,
    featured: false,
    active: true,
  },
  {
    slug: "mullet",
    nameFa: "شیرماهی",
    categorySlug: "fish",
    description: "شیرماهی چرب و خوش‌مزه، عالی برای دودی کردن و شور کردن.",
    image: "images/cat-fish.jpg",
    priceToman: 450000,
    unit: "عدد",
    variants: V.size,
    stockKg: 15,
    origin: "ساحل چابکسر",
    tags: ["چرب"],
    rating: 46,
    reviewCount: 21,
    featured: false,
    active: true,
  },
  {
    slug: "grey-mullet",
    nameFa: "کفال درشت",
    categorySlug: "fish",
    description: "کفال درشت صید تور، گوشت فشرده و کم‌تیغ؛ برای کباب روی زغال.",
    image: "images/cat-fish.jpg",
    priceToman: 520000,
    unit: "عدد",
    variants: V.size,
    stockKg: 14,
    origin: "ساحل چابکسر",
    tags: ["کبابی"],
    rating: 47,
    reviewCount: 16,
    featured: false,
    active: true,
  },

  // ── میگو ──────────────────────────────────────────────
  {
    slug: "vannamei-shrimp",
    nameFa: "میگوی وانامی درشت",
    categorySlug: "shrimp",
    description: "اندازهٔ ۱۶/۲۰، منجمد شوکه‌شده و بسته‌بندی‌شده در زنجیرهٔ سرد.",
    image: "images/cat-shrimp.jpg",
    priceToman: 950000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 20,
    origin: "بندرعباس",
    tags: ["درشت", "منجمد"],
    rating: 48,
    reviewCount: 43,
    featured: true,
    active: true,
  },
  {
    slug: "gulf-shrimp",
    nameFa: "میگوی خلیج فارس",
    categorySlug: "shrimp",
    description: "میگوی درشت تازهٔ جنوب، با سر؛ طعم دریایی پررنگ.",
    image: "images/cat-shrimp.jpg",
    priceToman: 1350000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 8,
    origin: "بندرلنگه",
    tags: ["تازه", "لوکس"],
    rating: 50,
    reviewCount: 29,
    featured: true,
    active: true,
  },
  {
    slug: "cleaned-shrimp",
    nameFa: "میگوی پاک‌شده",
    categorySlug: "shrimp",
    description: "پاک‌شده و روده‌گیری‌شده؛ فقط بشویید و سرخ کنید.",
    image: "images/cat-shrimp.jpg",
    priceToman: 1150000,
    unit: "کیلوگرم",
    variants: V.g,
    stockKg: 11,
    origin: "آشپزخانهٔ لوتکا",
    tags: ["آماده"],
    rating: 49,
    reviewCount: 34,
    featured: false,
    active: true,
  },
  {
    slug: "medium-shrimp",
    nameFa: "میگوی متوسط",
    categorySlug: "shrimp",
    description: "اندازهٔ متوسط برای پلو و سالاد؛ اقتصادی و پرمصرف.",
    image: "images/cat-shrimp.jpg",
    priceToman: 780000,
    unit: "کیلوگرم",
    variants: V.kg,
    stockKg: 17,
    origin: "بندرعباس",
    tags: ["اقتصادی"],
    rating: 46,
    reviewCount: 20,
    featured: false,
    active: true,
  },

  // ── ماهی شور و دودی ──────────────────────────────────
  {
    slug: "smoked-fish",
    nameFa: "ماهی دودی سنتی",
    categorySlug: "salted",
    description: "دودی‌شده با چوب درختان مرکبات، آرام و بلند؛ به روش گیلان.",
    image: "images/cat-salted.jpg",
    priceToman: 520000,
    unit: "کیلوگرم",
    variants: V.kg,
    stockKg: 12,
    origin: "لشت نشا، گیلان",
    tags: ["دودی", "سنتی"],
    rating: 49,
    reviewCount: 38,
    featured: true,
    active: true,
  },
  {
    slug: "kolmeh",
    nameFa: "کولمه شور",
    categorySlug: "salted",
    description: "کولمهٔ نمک‌سودهٔ ساحلی؛ برای شورپا و خورش ماست.",
    image: "images/cat-salted.jpg",
    priceToman: 480000,
    unit: "کیلوگرم",
    variants: V.kg,
    stockKg: 10,
    origin: "چابکسر",
    tags: ["شور"],
    rating: 47,
    reviewCount: 22,
    featured: false,
    active: true,
  },
  {
    slug: "salted-whitefish",
    nameFa: "سفید شور",
    categorySlug: "salted",
    description: "ماهی سفید نمک‌سودهٔ ملایم، آمادهٔ خیساندن و پخت.",
    image: "images/cat-salted.jpg",
    priceToman: 690000,
    unit: "کیلوگرم",
    variants: V.kg,
    stockKg: 9,
    origin: "لشت نشا، گیلان",
    tags: ["شور"],
    rating: 48,
    reviewCount: 17,
    featured: false,
    active: true,
  },
  {
    slug: "traditional-salted",
    nameFa: "ماهی شور سنتی گیلان",
    categorySlug: "salted",
    description: "شور سنتی با نمک دریا و آب چشمه؛ همان دستور مادربزرگ‌ها.",
    image: "images/cat-salted.jpg",
    priceToman: 430000,
    unit: "کیلوگرم",
    variants: V.kg,
    stockKg: 13,
    origin: "لاهیجان",
    tags: ["سنتی"],
    rating: 46,
    reviewCount: 15,
    featured: false,
    active: true,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    nameFa: "سمیرا رستگار",
    role: "سرپرست خانوار، لاهیجان",
    city: "لاهیجان",
    quote:
      "هفته‌ای دو بار سفارش می‌دهم. مرغ و گوشت همیشه همان روز می‌رسد و بسته‌بندی طوری است که تا خانه یخش باقی می‌ماند. تازگی‌اش از مغازهٔ سر کوچه معلوم است.",
    rating: 50,
    source: "review",
  },
  {
    id: "t2",
    nameFa: "بهزاد امیری",
    role: "صاحب رستوران باران",
    city: "لاهیجان",
    quote:
      "برای رستوران هم فاکتور رسمی می‌دهند هم تحویل ساعتی دارد. ماهی سفیدشان برای شورپای رستوران ثابت شده و هیچ‌وقت کم نیاورده‌اند.",
    rating: 50,
    source: "review",
  },
  {
    id: "t3",
    nameFa: "نگار کاظمی",
    role: "مربی بدنسازی",
    city: "رودسر",
    quote:
      "پروتئین تمیز و با وزن دقیق می‌خواهم. سینه و فیله‌شان بدون آب‌اندازی وزن می‌شود و بابت تخفیف تعداد سفارش، هزینه‌ام پایین می‌آید.",
    rating: 48,
    source: "review",
  },
  {
    id: "t4",
    nameFa: "هاتف صبوری",
    role: "کافه‌دار",
    city: "احمدسرگراب",
    quote:
      "میگوی پاک‌شده‌شان کار آشپزخانه را نصف کرد. زنجیرهٔ سرد را هم با پیک اختصاصی خودشان می‌آورند، نه باربری عمومی.",
    rating: 49,
    source: "review",
  },
];

/** درج داده‌های اولیه در صورت خالی بودن جدول‌ها */
export async function seedCatalog(): Promise<void> {
  await db
    .insert(categories)
    .values(
      CATEGORIES.map((c) => ({
        id: c.id,
        slug: c.slug,
        nameFa: c.nameFa,
        tagline: c.tagline,
        image: c.image,
        hue: c.hue,
      })),
    )
    .onConflictDoNothing();

  await db
    .insert(products)
    .values(
      SEED_PRODUCTS.map((p) => ({
        slug: p.slug,
        nameFa: p.nameFa,
        categorySlug: p.categorySlug,
        description: p.description,
        image: p.image,
        priceToman: p.priceToman,
        unit: p.unit,
        variants: p.variants,
        stockKg: p.stockKg,
        origin: p.origin,
        tags: p.tags,
        rating: p.rating,
        reviewCount: p.reviewCount,
        featured: p.featured,
        active: p.active,
      })),
    )
    .onConflictDoNothing();

  await db
    .insert(testimonials)
    .values(
      TESTIMONIALS.map((t) => ({
        nameFa: t.nameFa,
        role: t.role,
        city: t.city,
        quote: t.quote,
        rating: t.rating,
        source: t.source,
      })),
    )
    .onConflictDoNothing();
}

function mapProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id ?? ""),
    slug: String(row.slug),
    nameFa: String(row.nameFa),
    categorySlug: String(row.categorySlug),
    description: (row.description as string | null) ?? null,
    image: (row.image as string | null) ?? null,
    priceToman: Number(row.priceToman ?? 0),
    unit: String(row.unit ?? "کیلوگرم"),
    variants: (row.variants as Variant[]) ?? V.kg,
    stockKg: Number(row.stockKg ?? 0),
    origin: (row.origin as string | null) ?? null,
    tags: (row.tags as string[]) ?? [],
    rating: Number(row.rating ?? 50),
    reviewCount: Number(row.reviewCount ?? 0),
    featured: Boolean(row.featured),
    active: Boolean(row.active ?? true),
  };
}

export async function getCategories(): Promise<Category[]> {
  try {
    const rows = await db.select().from(categories);
    if (rows.length === 0) {
      await seedCatalog();
      return CATEGORIES;
    }
    return rows as Category[];
  } catch {
    return CATEGORIES;
  }
}

export async function getProducts(opts?: {
  category?: string;
  featured?: boolean;
}): Promise<Product[]> {
  try {
    let rows: Record<string, unknown>[] = await db.select().from(products);
    if (rows.length === 0) {
      await seedCatalog();
      rows = await db.select().from(products);
    }
    if (rows.length === 0) return fallbackProducts(opts);
    let list = rows.map(mapProduct);
    if (opts?.category) list = list.filter((p) => p.categorySlug === opts.category);
    if (opts?.featured) list = list.filter((p) => p.featured);
    return list;
  } catch {
    return fallbackProducts(opts);
  }
}

export async function getProduct(slug: string): Promise<Product | null> {
  const list = await getProducts();
  return list.find((p) => p.slug === slug) ?? null;
}

function fallbackProducts(opts?: { category?: string; featured?: boolean }): Product[] {
  let list: Product[] = SEED_PRODUCTS.map((p, i) => ({
    ...p,
    id: p.slug,
    variants: p.variants,
  }));
  if (opts?.category) list = list.filter((p) => p.categorySlug === opts.category);
  if (opts?.featured) list = list.filter((p) => p.featured);
  return list;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const rows = await db.select().from(testimonials);
    if (rows.length === 0) return TESTIMONIALS;
    return rows as Testimonial[];
  } catch {
    return TESTIMONIALS;
  }
}
