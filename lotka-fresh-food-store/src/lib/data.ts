/* ------------------------------------------------------------------ */
/* Seed catalogue — replaces the PostgreSQL-backed catalog.ts           */
/* ------------------------------------------------------------------ */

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
  { id: "poultry", slug: "poultry", nameFa: "مرغ", tagline: "مرغ تازهٔ بومی، سینه، ران و فیلهٔ آمادهٔ پخت", image: "images/cat-chicken.jpg", hue: "#17564A" },
  { id: "meat", slug: "meat", nameFa: "گوشت", tagline: "گوسفند و گوساله، چربی‌گیری‌شده روی تخته", image: "images/cat-meat.jpg", hue: "#7A2E24" },
  { id: "fish", slug: "fish", nameFa: "ماهی", tagline: "صید روز دریای خزر، روی یخ", image: "images/cat-fish.jpg", hue: "#1E5F7A" },
  { id: "shrimp", slug: "shrimp", nameFa: "میگو", tagline: "میگوی درشت، پاک‌شده و آمادهٔ سرخ کردن", image: "images/cat-shrimp.jpg", hue: "#C75B39" },
  { id: "salted", slug: "salted", nameFa: "ماهی شور", tagline: "شور و دودی به روش سنتی گیلان", image: "images/cat-salted.jpg", hue: "#4B5D67" },
];

type Seed = Omit<Product, "id"> & { id?: string };

const SEED_PRODUCTS: Seed[] = [
  // ── مرغ ───────────────────────────────────────────────
  { slug: "chicken-whole", nameFa: "مرغ کامل بومی", categorySlug: "poultry", description: "مرغ کامل از مرغداری بومی رودسر؛ پوکی گوشت، استخوان محکم و بوی کم. همان روز قطع و روی یخ می‌آید.", image: "images/cat-chicken.jpg", priceToman: 148000, unit: "کیلوگرم", variants: V.kg, stockKg: 46, origin: "رودسر، گیلان", tags: ["تازه", "بومی"], rating: 48, reviewCount: 62, featured: true, active: true },
  { slug: "chicken-breast", nameFa: "سینه مرغ بدون استخوان", categorySlug: "poultry", description: "سینهٔ تمیزشده بدون پوک و بدون استخوان، مناسب رژیمی و رستورانی.", image: "images/cat-chicken.jpg", priceToman: 210000, unit: "کیلوگرم", variants: V.kg, stockKg: 38, origin: "رودسر، گیلان", tags: ["پرپروتئین", "رژیمی"], rating: 49, reviewCount: 84, featured: true, active: true },
  { slug: "chicken-thigh", nameFa: "ران مرغ", categorySlug: "poultry", description: "ران کامل با پوک، برای کباب و خورشت؛ آبدار و نرم.", image: "images/cat-chicken.jpg", priceToman: 165000, unit: "کیلوگرم", variants: V.kg, stockKg: 30, origin: "رودسر، گیلان", tags: ["تازه"], rating: 47, reviewCount: 41, featured: false, active: true },
  { slug: "chicken-wing", nameFa: "بال و جای مرغ", categorySlug: "poultry", description: "بال و جای تمیزشده، مناسب فینگر فود و مهمانی.", image: "images/cat-chicken.jpg", priceToman: 120000, unit: "کیلوگرم", variants: V.kg, stockKg: 25, origin: "رودسر، گیلان", tags: ["اقتصادی"], rating: 46, reviewCount: 27, featured: false, active: true },
  { slug: "chicken-cut", nameFa: "مرغ تیکه‌شده", categorySlug: "poultry", description: "تیکه‌شدهٔ یک‌دست، آمادهٔ پخت؛ سرخ و تیکه را جدا می‌کنیم.", image: "images/cat-chicken.jpg", priceToman: 155000, unit: "کیلوگرم", variants: V.kg, stockKg: 34, origin: "رودسر، گیلان", tags: ["آماده"], rating: 47, reviewCount: 33, featured: false, active: true },
  { slug: "minced-chicken", nameFa: "مرغ چرخ‌کرده", categorySlug: "poultry", description: "چرخ‌کردهٔ تازه با چربی کنترل‌شده، برای کتلت و شامی.", image: "images/cat-chicken.jpg", priceToman: 175000, unit: "کیلوگرم", variants: V.g, stockKg: 18, origin: "رودسر، گیلان", tags: ["چرخ‌کرده"], rating: 46, reviewCount: 22, featured: false, active: true },
  { slug: "chicken-liver", nameFa: "جگر و دل مرغ", categorySlug: "poultry", description: "جگر و دل تازهٔ همان روز، خون‌گیری‌شده و شسته.", image: "images/cat-chicken.jpg", priceToman: 95000, unit: "کیلوگرم", variants: V.g, stockKg: 9, origin: "رودسر، گیلان", tags: ["آهن‌دار"], rating: 45, reviewCount: 14, featured: false, active: true },
  { slug: "chicken-fillet-marinated", nameFa: "فیله مرغ مارینادشده", categorySlug: "poultry", description: "فیلهٔ نازک با ماریناد ساده، زعفرانی یا فلفلی؛ همان‌ شب قبل آماده می‌شود.", image: "images/cat-chicken.jpg", priceToman: 265000, unit: "کیلوگرم", variants: V.flavor, stockKg: 14, origin: "آشپزخانهٔ لوتکا", tags: ["ماریناد", "آماده"], rating: 50, reviewCount: 39, featured: true, active: true },
  // ── گوشت ──────────────────────────────────────────────
  { slug: "lamb-leg", nameFa: "راسته گوسفندی", categorySlug: "meat", description: "راستهٔ گوسفند نر با چربی متعادل؛ برای کباب و جوجه‌کباب یک‌دست.", image: "images/cat-meat.jpg", priceToman: 1650000, unit: "کیلوگرم", variants: V.g, stockKg: 16, origin: "دامداری سحرخیز، رودبار", tags: ["کبابی"], rating: 49, reviewCount: 57, featured: true, active: true },
  { slug: "lamb-minced", nameFa: "چرخ‌کرده گوسفندی", categorySlug: "meat", description: "چرخ‌کردهٔ دوباره با نسبت گوشت و چربی ۸۰ به ۲۰؛ خوش‌ریشه و پرطعم.", image: "images/cat-meat.jpg", priceToman: 1450000, unit: "کیلوگرم", variants: V.g, stockKg: 21, origin: "دامداری سحرخیز، رودبار", tags: ["چرخ‌کرده"], rating: 48, reviewCount: 66, featured: true, active: true },
  { slug: "beef-minced", nameFa: "چرخ‌کرده گوساله", categorySlug: "meat", description: "گوسالهٔ تازه با چربی کم، مناسب قیمه و کتلت.", image: "images/cat-meat.jpg", priceToman: 1150000, unit: "کیلوگرم", variants: V.g, stockKg: 24, origin: "کشتارگاه مجاز لاهیجان", tags: ["کم‌چرب"], rating: 47, reviewCount: 48, featured: false, active: true },
  { slug: "beef-fillet", nameFa: "فیله گوساله", categorySlug: "meat", description: "پشت‌گوسالهٔ بدون استخوان؛ نرم، برای استیک و تکه‌های درشت.", image: "images/cat-meat.jpg", priceToman: 1850000, unit: "کیلوگرم", variants: V.g, stockKg: 11, origin: "کشتارگاه مجاز لاهیجان", tags: ["لوکس"], rating: 50, reviewCount: 31, featured: true, active: true },
  { slug: "lamb-ribs", nameFa: "دنده گوسفندی", categorySlug: "meat", description: "دندهٔ دست‌چین‌شده با گوشت روی استخوان؛ برای تنوری و کباب.", image: "images/cat-meat.jpg", priceToman: 1750000, unit: "کیلوگرم", variants: V.g, stockKg: 9, origin: "دامداری سحرخیز، رودبار", tags: ["کبابی"], rating: 49, reviewCount: 25, featured: false, active: true },
  { slug: "lamb-shank", nameFa: "ماهیچه گوسفندی", categorySlug: "meat", description: "ماهیچهٔ یک‌دست با رگهٔ ظریف؛ عالی برای خورشت و آبگوشت.", image: "images/cat-meat.jpg", priceToman: 1550000, unit: "کیلوگرم", variants: V.g, stockKg: 13, origin: "دامداری سحرخیز، رودبار", tags: ["خورشتی"], rating: 48, reviewCount: 19, featured: false, active: true },
  { slug: "beef-stew", nameFa: "گوشت خورشتی گوساله", categorySlug: "meat", description: "تکه‌های یک‌دست خورشتی، چربی‌گیری‌شده و آمادهٔ پخت.", image: "images/cat-meat.jpg", priceToman: 1250000, unit: "کیلوگرم", variants: V.g, stockKg: 19, origin: "کشتارگاه مجاز لاهیجان", tags: ["خورشتی"], rating: 46, reviewCount: 23, featured: false, active: true },
  { slug: "lamb-variety", nameFa: "کله‌پاچه و امعاء", categorySlug: "meat", description: "تمیز و شسته‌شده، همان روز؛ برای کله‌پاچه و دل‌وجیگر.", image: "images/cat-meat.jpg", priceToman: 890000, unit: "کیلوگرم", variants: V.kg, stockKg: 7, origin: "کشتارگاه مجاز لاهیجان", tags: ["سنتی"], rating: 45, reviewCount: 12, featured: false, active: true },
  // ── ماهی ──────────────────────────────────────────────
  { slug: "caspian-whitefish", nameFa: "ماهی سفید خزری", categorySlug: "fish", description: "صید شب بندرانزلی، چشم روشن و پولک سالم؛ شورپای گیلانی با آن بی‌رقیب است.", image: "images/cat-fish.jpg", priceToman: 720000, unit: "عدد", variants: V.size, stockKg: 22, origin: "بندرانزلی", tags: ["صید روز", "خزر"], rating: 50, reviewCount: 91, featured: true, active: true },
  { slug: "rainbow-trout", nameFa: "قزل‌آلای رنگین‌کمان", categorySlug: "fish", description: "قزل‌آلای فارمی که روزِ سفارش از حوضچه برمی‌دارد؛ نرم، استخوانی و مناسب شیرینی‌پزی.", image: "images/cat-fish.jpg", priceToman: 680000, unit: "عدد", variants: V.size, stockKg: 18, origin: "شیرینه، مازندران", tags: ["فارمی", "تازه"], rating: 49, reviewCount: 47, featured: true, active: true },
  { slug: "sturgeon", nameFa: "کیلوئه خزری", categorySlug: "fish", description: "کیلوئه سالم با پولک و قشنگ؛ برای کبابی و شیرینی‌پزی سنتی.", image: "images/cat-fish.jpg", priceToman: 950000, unit: "عدد", variants: V.size, stockKg: 12, origin: "بندرانزلی", tags: ["لوکس", "تازه"], rating: 50, reviewCount: 28, featured: true, active: true },
  { slug: "salmon-fillet", nameFa: "فیله سالمون رز", categorySlug: "fish", description: "فیلهٔ سالمون نمک‌سود با بافتی یک‌دست؛ برای سرخ و گریل.", image: "images/cat-fish.jpg", priceToman: 1350000, unit: "کیلوگرم", variants: V.g, stockKg: 15, origin: "وارداتی", tags: ["لوکس"], rating: 49, reviewCount: 36, featured: false, active: true },
  { slug: "caviar", nameFa: "خاویار خزری", categorySlug: "fish", description: "خاویار قزل‌آلای خزری، تمیز و در دو بستهٔ ۳۰ و ۵۰ گرمی.", image: "images/cat-fish.jpg", priceToman: 4500000, unit: "گرم", variants: V.pcs, stockKg: 4, origin: "بندرانزلی", tags: ["لوکس", "سبد"], rating: 50, reviewCount: 11, featured: true, active: true },
  // ── میگو ──────────────────────────────────────────────
  { slug: "shrimp-large", nameFa: "میگوی درشت پاک‌شده", categorySlug: "shrimp", description: "میگوی درشت جنوب، تمیز و بدون شَل، آمادهٔ سرخ؛ بسته‌بندی ۵۰۰ و ۱ کیلوگرمی.", image: "images/cat-shrimp.jpg", priceToman: 580000, unit: "کیلوگرم", variants: V.g, stockKg: 28, origin: "خلیج گلدشت", tags: ["تازه", "پاک‌شده"], rating: 49, reviewCount: 54, featured: true, active: true },
  { slug: "shrimp-whole", nameFa: "میگوی شَل", categorySlug: "shrimp", description: "میگوی شَل و درشت برای شامی و کتلت؛ تمیز و بدون سر و دود.", image: "images/cat-shrimp.jpg", priceToman: 450000, unit: "کیلوگرم", variants: V.g, stockKg: 22, origin: "خلیج گلدشت", tags: ["اقتصادی"], rating: 47, reviewCount: 31, featured: false, active: true },
  { slug: "shrimp-frozen", nameFa: "میگوی یخ‌زده", categorySlug: "shrimp", description: "میگوی یک‌دست یخ‌زده برای نگهداری طولانی؛ همین เมื่อ نیاز گشاید.", image: "images/cat-shrimp.jpg", priceToman: 520000, unit: "کیلوگرم", variants: V.kg, stockKg: 35, origin: "یخچهٔ لوتکا", tags: ["یخ‌زده"], rating: 46, reviewCount: 19, featured: false, active: true },
  { slug: "shrimp-skewer", nameFa: "میگوی کریر", categorySlug: "shrimp", description: "میگوی پاک‌شده روی ک升級، برای منوی فینگر فود و مهمانی.", image: "images/cat-shrimp.jpg", priceToman: 720000, unit: "عدد", variants: V.pcs, stockKg: 14, origin: "آشپزخانهٔ لوتکا", tags: ["آماده", "فینگر"], rating: 49, reviewCount: 24, featured: true, active: true },
  // ── ماهی شور ─────────────────────────────────────────
  { slug: "salted-whitefish", nameFa: "ماهی سفید شور", categorySlug: "salted", description: "ماهی سفید شور و دودی به روش سنتی گیلان؛ برای acıq و سیر نخود.", image: "images/cat-salted.jpg", priceToman: 620000, unit: "عدد", variants: V.size, stockKg: 16, origin: "ساحل چابکسر", tags: ["شور", "دودی"], rating: 48, reviewCount: 38, featured: true, active: true },
  { slug: "salted-trout", nameFa: "قزل‌آلای شور", categorySlug: "salted", description: "قزل‌آلای شور و دودی، نرم و پرطعم؛ برای غذایی با برنج و سیر.", image: "images/cat-salted.jpg", priceToman: 550000, unit: "عدد", variants: V.size, stockKg: 13, origin: "ساحل چابکسر", tags: ["شور", "دودی"], rating: 47, reviewCount: 26, featured: false, active: true },
  { slug: "caviar-salted", nameFa: "خاویار شور", categorySlug: "salted", description: "خاویار قزل‌آلای شور، برای سرو با برنجی یا خامه.", image: "images/cat-salted.jpg", priceToman: 5200000, unit: "گرم", variants: V.pcs, stockKg: 3, origin: "ساحل چابکسر", tags: ["لوکس", "شور"], rating: 50, reviewCount: 8, featured: true, active: true },
  { slug: "dried-fish", nameFa: "ماهی دودی", categorySlug: "salted", description: "ماهی سفید دودی کامل؛ برای قورت‌های سنتی و سیر گیلانی.", image: "images/cat-salted.jpg", priceToman: 780000, unit: "عدد", variants: V.size, stockKg: 10, origin: "ساحل چابکسر", tags: ["دودی"], rating: 46, reviewCount: 15, featured: false, active: true },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: "t1", nameFa: "سمیرا رستگار", role: "سرپرست خانوار، لاهیجان", city: "لاهیجان", quote: "هفته‌ای دو بار سفارش می‌دهم. مرغ و گوشت همیشه همان روز می‌رسد و بسته‌بندی طوری است که تا خانه یخش باقی می‌ماند. تازگی‌اش از مغازهٔ سر کوچه معلوم است.", rating: 50, source: "review" },
  { id: "t2", nameFa: "بهزاد امیری", role: "صاحب رستوران باران", city: "لاهیجان", quote: "برای رستوران هم فاکتور رسمی می‌دهند هم تحویل ساعتی دارد. ماهی سفیدشان برای شورپای رستوران ثابت شده و هیچ‌وقت کم نیاورده‌اند.", rating: 50, source: "review" },
  { id: "t3", nameFa: "نگار کاظمی", role: "مربی بدنسازی", city: "رودسر", quote: "پروتئین تمیز و با وزن دقیق می‌خواهم. سینه و فیله‌شان بدون آب‌اندازی وزن می‌شود و بابت تخفیف تعداد سفارش، هزینه‌ام پایین می‌آید.", rating: 48, source: "review" },
  { id: "t4", nameFa: "هاتف صبوری", role: "کافه‌دار", city: "احمدسرگراب", quote: "میگوی پاک‌شده‌شان کار آشپزخانه را نصف کرد. زنجیرهٔ سرد را هم با پیک اختصاصی خودشان می‌آورند، نه باربری عمومی.", rating: 49, source: "review" },
];

/* ------------------------------ queries ------------------------------ */

function mapSeed(p: Seed): Product {
  return {
    id: p.slug,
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
  };
}

export function getCategories(): Category[] {
  return CATEGORIES;
}

export function getProducts(opts?: {
  category?: string;
  featured?: boolean;
}): Product[] {
  let list = SEED_PRODUCTS.map(mapSeed);
  if (opts?.category) list = list.filter((p) => p.categorySlug === opts.category);
  if (opts?.featured) list = list.filter((p) => p.featured);
  return list;
}

export function getProduct(slug: string): Product | null {
  return SEED_PRODUCTS.map(mapSeed).find((p) => p.slug === slug) ?? null;
}

export function getTestimonials(): Testimonial[] {
  return TESTIMONIALS;
}
