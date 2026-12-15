import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as t from "@/db/schema";
import { hashPassword } from "@/lib/auth";
import type { Product, Variant } from "@/lib/types";

const V: Record<string, Variant[]> = {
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
    { label: "یک عداد", mult: 1 },
    { label: "دو عداد", mult: 2 },
    { label: "سه عداد", mult: 3 },
  ],
  flavor: [
    { label: "یک کیلو · ساده", mult: 1 },
    { label: "یک کیلو · زعفرانی", mult: 1.08 },
    { label: "نیم کیلو · فلفلی", mult: 0.55 },
  ],
};

type Seed = Omit<Product, "id" | "sortOrder" | "active" | "variants"> & {
  variants?: Variant[];
  sortOrder?: number;
  active?: boolean;
};

const SEED: Seed[] = [
  // ── مرغ ───────────────────────────────────────────────
  { slug: "chicken-whole", name: "مرغ کامل بومی", categorySlug: "poultry", description: "مرغ کامل از مرغداری بومی رودسر؛ پوک گوشت، استخوان محکم و بوی کم. همان روز قطع و روزی‌خوری می‌شود.", image: "/images/cat-poultry.jpg", priceToman: 148000, unit: "کیلوگرم", variants: V.kg, stock: 46, origin: "رودسر، گیلان", tags: ["تازه", "بومی"], rating: 48, reviewCount: 62, featured: true },
  { slug: "chicken-breast", name: "سینه مرغ بدون استخوان", categorySlug: "poultry", description: "سینهٔ تمیزشده بومی و بدون استخوان، مناسب رژیمی و رستورانی.", image: "/images/cat-poultry.jpg", priceToman: 210000, unit: "کیلوگرم", variants: V.kg, stock: 38, origin: "رودسر، گیلان", tags: ["پروتئین", "رژیمی"], rating: 49, reviewCount: 84, featured: true },
  { slug: "chicken-thigh", name: "ران مرغ", categorySlug: "poultry", description: "ران کامل با پوک، برای کباب و خورشت؛ آبدار و نرم.", image: "/images/cat-poultry.jpg", priceToman: 165000, unit: "کیلوگرم", variants: V.kg, stock: 30, origin: "رودسر، گیلان", tags: ["تازه"], rating: 47, reviewCount: 41, featured: false },
  { slug: "chicken-wing", name: "بال و جای مرغ", categorySlug: "poultry", description: "بال و جای تمیزشده، مناسب فینگر فود و مهمانی.", image: "/images/cat-poultry.jpg", priceToman: 120000, unit: "کیلوگرم", variants: V.kg, stock: 25, origin: "رودسر، گیلان", tags: ["اقتصادی"], rating: 46, reviewCount: 27, featured: false },
  { slug: "chicken-cut", name: "مرغ تیکه‌شده", categorySlug: "poultry", description: "تیکه‌شدهٔ یک‌دست، آمادهٔ پخت؛ سرخ و تیکه را جدا می‌کنیم.", image: "/images/cat-poultry.jpg", priceToman: 155000, unit: "کیلوگرم", variants: V.kg, stock: 34, origin: "رودسر، گیلان", tags: ["آماده"], rating: 47, reviewCount: 33, featured: false },
  { slug: "minced-chicken", name: "مرغ چرخ‌کرده", categorySlug: "poultry", description: "چرخ‌کردهٔ تازه با چربی کنترل‌شده، برای کتلت و شامی.", image: "/images/cat-poultry.jpg", priceToman: 175000, unit: "کیلوگرم", variants: V.g, stock: 18, origin: "رودسر، گیلان", tags: ["چرخ‌کرده"], rating: 46, reviewCount: 22, featured: false },
  { slug: "chicken-liver", name: "جگر و دل مرغ", categorySlug: "poultry", description: "جگر و دل تازهٔ همان روز، خون‌گیری‌شده و شسته.", image: "/images/cat-poultry.jpg", priceToman: 95000, unit: "کیلوگرم", variants: V.g, stock: 9, origin: "رودسر، گیلان", tags: ["آهن‌دار"], rating: 45, reviewCount: 14, featured: false },
  { slug: "chicken-fillet-marinated", name: "فیله مرغ مارینادشده", categorySlug: "poultry", description: "فیلهٔ نازک با ماریناد ساده، زعفرانی یا فلفلی؛ همان شب قبل آماده می‌شود.", image: "/images/cat-poultry.jpg", priceToman: 265000, unit: "کیلوگرم", variants: V.flavor, stock: 14, origin: "آشپزخانهٔ لوتکا", tags: ["ماریناد", "آماده"], rating: 50, reviewCount: 39, featured: true },
  // ── گوشت ──────────────────────────────────────────────
  { slug: "lamb-leg", name: "راسته گوسفندی", categorySlug: "meat", description: "راستهٔ گوسفند نر با چربی متعادل؛ برای کباب و جوجه‌کباب یک‌دست.", image: "/images/cat-meat.jpg", priceToman: 1650000, unit: "کیلوگرم", variants: V.g, stock: 16, origin: "دامداری سحرخیز، رودبار", tags: ["کبابی"], rating: 49, reviewCount: 57, featured: true },
  { slug: "lamb-minced", name: "چرخ‌کرده گوسفندی", categorySlug: "meat", description: "چرخ‌کردهٔ دوباره با نسبت گوشت و چربی ۸۰ به ۲۰؛ خوش‌ریشه و پرطعم.", image: "/images/cat-meat.jpg", priceToman: 1450000, unit: "کیلوگرم", variants: V.g, stock: 21, origin: "دامداری سحرخیز، رودبار", tags: ["چرخ‌کرده"], rating: 48, reviewCount: 66, featured: true },
  { slug: "beef-minced", name: "چرخ‌کرده گوساله", categorySlug: "meat", description: "گوسالهٔ تازه با چربی کم، مناسب قیمه و کتلت.", image: "/images/cat-meat.jpg", priceToman: 1150000, unit: "کیلوگرم", variants: V.g, stock: 24, origin: "کشتارگاه مجاز لاهیجان", tags: ["کم‌چرب"], rating: 47, reviewCount: 48, featured: false },
  { slug: "beef-fillet", name: "فیله گوساله", categorySlug: "meat", description: "پشت‌گوسالهٔ بدون استخوان؛ نرم، برای استیک و تکه‌های درشت.", image: "/images/cat-meat.jpg", priceToman: 1850000, unit: "کیلوگرم", variants: V.g, stock: 11, origin: "کشتارگاه مجاز لاهیجان", tags: ["لوکس"], rating: 50, reviewCount: 31, featured: true },
  { slug: "lamb-ribs", name: "دنده گوسفندی", categorySlug: "meat", description: "دندهٔ دست‌چین‌شده با گوشت روی استخوان؛ برای تنوری و کباب.", image: "/images/cat-meat.jpg", priceToman: 1750000, unit: "کیلوگرم", variants: V.g, stock: 9, origin: "دامداری سحرخیز، رودبار", tags: ["کبابی"], rating: 49, reviewCount: 25, featured: false },
  { slug: "lamb-shank", name: "ماهیچه گوسفندی", categorySlug: "meat", description: "ماهیچهٔ یک‌دست با رگهٔ ظریف؛ عالی برای خورشت و آبگوشت.", image: "/images/cat-meat.jpg", priceToman: 1550000, unit: "کیلوگرم", variants: V.g, stock: 13, origin: "دامداری سحرخیز، رودبار", tags: ["خورشتی"], rating: 48, reviewCount: 19, featured: false },
  { slug: "beef-stew", name: "گوشت خورشتی گوساله", categorySlug: "meat", description: "تکه‌های یک‌دست خورشتی، چربی‌گیری‌شده و آمادهٔ پخت.", image: "/images/cat-meat.jpg", priceToman: 1250000, unit: "کیلوگرم", variants: V.g, stock: 19, origin: "کشتارگاه مجاز لاهیجان", tags: ["خورشتی"], rating: 46, reviewCount: 23, featured: false },
  { slug: "lamb-variety", name: "کله‌پاچه و امعاء", categorySlug: "meat", description: "تمیز و شسته‌شده، همان روز؛ برای کله‌پاچه و دل‌وجیگر.", image: "/images/cat-meat.jpg", priceToman: 890000, unit: "کیلوگرم", variants: V.kg, stock: 7, origin: "کشتارگاه مجاز لاهیجان", tags: ["سنتی"], rating: 45, reviewCount: 12, featured: false },
  // ── ماهی ──────────────────────────────────────────────
  { slug: "caspian-whitefish", name: "ماهی سفید خزری", categorySlug: "fish", description: "صید شب بندرانزلی، چشم روشن و پولک سالم؛ شورپای گیلانی با آن بی‌رقیب است.", image: "/images/cat-fish.jpg", priceToman: 720000, unit: "عدد", variants: V.size, stock: 22, origin: "بندرانزلی", tags: ["صید روز", "خزر"], rating: 50, reviewCount: 91, featured: true },
  { slug: "rainbow-trout", name: "قزل‌آلای رنگین‌کمان", categorySlug: "fish", description: "قزل‌آلای فارمی که روزِ سفارش از حوضچه برمی‌دارد؛ نرم و مناسب شیرینی‌پزی.", image: "/images/cat-fish.jpg", priceToman: 680000, unit: "عدد", variants: V.size, stock: 18, origin: "شیرینه، مازندران", tags: ["فارمی", "تازه"], rating: 49, reviewCount: 47, featured: true },
  { slug: "sturgeon", name: "کیلوئه خزری", categorySlug: "fish", description: "کیلوئه سالم با پولک و قشنگ؛ برای کبابی و شیرینی‌پزی سنتی.", image: "/images/cat-fish.jpg", priceToman: 950000, unit: "عدد", variants: V.size, stock: 12, origin: "بندرانزلی", tags: ["لوکس", "تازه"], rating: 50, reviewCount: 28, featured: true },
  { slug: "salmon-fillet", name: "فیله سالمون رز", categorySlug: "fish", description: "فیلهٔ سالمون نمک‌سود با بافتی یک‌دست؛ برای سرخ و گریل.", image: "/images/cat-fish.jpg", priceToman: 1350000, unit: "کیلوگرم", variants: V.g, stock: 15, origin: "وارداتی", tags: ["لوکس"], rating: 49, reviewCount: 36, featured: false },
  { slug: "caviar", name: "خاویار خزری", categorySlug: "fish", description: "خاویار قزل‌آلای خزری، تمیز و در دو بستهٔ ۳۰ و ۵۰ گرمی.", image: "/images/cat-fish.jpg", priceToman: 4500000, unit: "گرم", variants: V.pcs, stock: 4, origin: "بندرانزلی", tags: ["لوکس", "سبد"], rating: 50, reviewCount: 11, featured: true },
  // ── میگو ──────────────────────────────────────────────
  { slug: "shrimp-large", name: "میگوی درشت پاک‌شده", categorySlug: "shrimp", description: "میگوی درشت جنوب، تمیز و بدون شل، آمادهٔ سرخ؛ بسته‌بندی ۵۰۰ و ۱ کیلوگرمی.", image: "/images/cat-shrimp.jpg", priceToman: 580000, unit: "کیلوگرم", variants: V.g, stock: 28, origin: "خلیج گلدشت", tags: ["تازه", "پاک‌شده"], rating: 49, reviewCount: 54, featured: true },
  { slug: "shrimp-whole", name: "میگوی شل", categorySlug: "shrimp", description: "میگوی شل و درشت برای شامی و کتلت؛ تمیز و بدون سر و دود.", image: "/images/cat-shrimp.jpg", priceToman: 450000, unit: "کیلوگرم", variants: V.g, stock: 22, origin: "خلیج گلدشت", tags: ["اقتصادی"], rating: 47, reviewCount: 31, featured: false },
  { slug: "shrimp-frozen", name: "میگوی یخ‌زده", categorySlug: "shrimp", description: "میگوی یک‌دست یخ‌زده برای نگهداری طولانی؛ هر وقت لازم شد.", image: "/images/cat-shrimp.jpg", priceToman: 520000, unit: "کیلوگرم", variants: V.kg, stock: 35, origin: "یخچال لوتکا", tags: ["یخ‌زده"], rating: 46, reviewCount: 19, featured: false },
  { slug: "shrimp-skewer", name: "میگوی کریر", categorySlug: "shrimp", description: "میگوی پاک‌شده روی سیخ، برای منوی فینگر فود و مهمانی.", image: "/images/cat-shrimp.jpg", priceToman: 720000, unit: "عدد", variants: V.pcs, stock: 14, origin: "آشپزخانهٔ لوتکا", tags: ["آماده", "فینگر"], rating: 49, reviewCount: 24, featured: true },
  // ── ماهی شور ─────────────────────────────────────────
  { slug: "salted-whitefish", name: "ماهی سفید شور", categorySlug: "salted", description: "ماهی سفید شور و دودی به روش سنتی گیلان؛ برای آش رشته و سیر نخود.", image: "/images/cat-salted.jpg", priceToman: 620000, unit: "عدد", variants: V.size, stock: 16, origin: "ساحل چابکسر", tags: ["شور", "دودی"], rating: 48, reviewCount: 38, featured: true },
  { slug: "salted-trout", name: "قزل‌آلای شور", categorySlug: "salted", description: "قزل‌آلای شور و دودی، نرم و پرطعم؛ برای غذایی با برنج و سیر.", image: "/images/cat-salted.jpg", priceToman: 550000, unit: "عدد", variants: V.size, stock: 13, origin: "ساحل چابکسر", tags: ["شور", "دودی"], rating: 47, reviewCount: 26, featured: false },
  { slug: "caviar-salted", name: "خاویار شور", categorySlug: "salted", description: "خاویار قزل‌آلای شور، برای سرو با برنج یا خامه.", image: "/images/cat-salted.jpg", priceToman: 5200000, unit: "گرم", variants: V.pcs, stock: 3, origin: "ساحل چابکسر", tags: ["لوکس", "شور"], rating: 50, reviewCount: 8, featured: true },
  { slug: "dried-fish", name: "ماهی دودی", categorySlug: "salted", description: "ماهی سفید دودی کامل؛ برای قورمه‌های سنتی و سیر گیلانی.", image: "/images/cat-salted.jpg", priceToman: 780000, unit: "عدد", variants: V.size, stock: 10, origin: "ساحل چابکسر", tags: ["دودی"], rating: 48, reviewCount: 17, featured: false },
];

export const SEED_CATEGORIES = [
  { slug: "poultry", name: "مرغ", tagline: "مرغ تازهٔ بومی، سینه، ران و فیلهٔ آمادهٔ پخت", image: "/images/cat-poultry.jpg", hue: "#17564A", sortOrder: 1 },
  { slug: "meat", name: "گوشت", tagline: "گوسفند و گوساله، چرخ‌گیری‌شده روزی توسط قصاب", image: "/images/cat-meat.jpg", hue: "#7A2E24", sortOrder: 2 },
  { slug: "fish", name: "ماهی", tagline: "صید روز دریای خزر، روی یخ، روزی یک بار", image: "/images/cat-fish.jpg", hue: "#1E5F7A", sortOrder: 3 },
  { slug: "shrimp", name: "میگو", tagline: "میگوی درشت، پاک‌شده و آمادهٔ سرخ کردن", image: "/images/cat-shrimp.jpg", hue: "#C75B39", sortOrder: 4 },
  { slug: "salted", name: "ماهی شور", tagline: "شور و دودی به روش سنتی گیلان", image: "/images/cat-salted.jpg", hue: "#4B5D67", sortOrder: 5 },
];

export const SEED_CONTENT = [
  {
    key: "hero",
    title: "تازه از دل خزر",
    subtitle: "صید و کشتار امروز — ساعت ۶ صبح",
    body: "لوتکا از سال ۱۳۸۵ در لاهیجان کنار دریای خزر کار می‌کند: صید شب، گوشت روز و سبزی باغِ همان صبح. همه چیز روی یخ می‌نشیند تا ساعت ۱۸ به درِ خانهٔ شما برسد.",
    image: "/images/hero.jpg",
    link: "/products",
    meta: {
      badge: "تازه هر روز ★ لوتکا ★ تازه هر روز ★ لوتکا ★",
      place: "لاهیجان · دریای خزر · ۱۴۰۵",
      ctaPrimary: "دیدن همهٔ محصولات",
      ctaSecondary: "سبد را پر کن",
      note: "سفارش تا ساعت ۱۸ همان روز تحویل داده می‌شود. پرداخت آنلاین یا در محل، هر دو فعال است.",
    },
  },
  {
    key: "about",
    title: "یک پیشخوان، پنج دسته، یک قول",
    subtitle: "چرا مشتری‌های لاهیجان به لوتکا برمی‌گردند",
    body: "پیشخوان ما هر صبح شش تا دوازده پر می‌شود: مرغ بومی رودسر، گوشت دامداری رودبار، ماهی صید شب بندرانزلی، میگوی جنوب و شورِ ساحل چابکسر. هیچ‌چیز از دیروز روی یخ نمی‌ماند؛ اگر چیزی تمام شد، همان روز می‌نویسیم «تمام شد» و تا فردا نمی‌فروشیم.",
    image: "/images/gallery-shop.jpg",
    link: "/faq",
    meta: { stat1: "۲۰ سال", stat1Label: "در لاهیجان", stat2: "۶ صبح", stat2Label: "روی یخ", stat3: "۱۸", stat3Label: "آخرین ساعت سفارش" },
  },
  {
    key: "delivery",
    title: "بگذارید تازه‌اش را بفرستیم",
    subtitle: "تا درِ خانه، با یخ",
    body: "سفارش تا ساعت ۱۸ همان روز تحویل داده می‌شود. ارسال در شهر لاهیجان رایگان است و برای شهرهای اطراف با پشتیبانی هماهنگ می‌شود. بسته‌بندی روی یخ و جعبهٔ عایق انجام می‌شود.",
    image: "/images/gallery-courier.jpg",
    link: "/products",
    meta: { cta: "سفارش بدهید", note: "پرداخت در محل یا آنلاین — هر دو فعال" },
  },
  {
    key: "kitchen",
    title: "آشپزخانهٔ لوتکا",
    subtitle: "ماریناد، تیکه‌بندی و بسته‌بندی سفارشی",
    body: "اگر حوصلهٔ آماده‌سازی ندارید، آشپزخانهٔ لوتکا فیله، ماریناد و تیکه‌بندی را برایتان انجام می‌دهد؛ زعفرانی، ساده یا فلفلی، همان‌طور که سفارش دهید.",
    image: "/images/cta-kitchen.jpg",
    link: "/contact",
    meta: { cta: "سفارش سفارشی" },
  },
  {
    key: "testimonials",
    title: "مشتری‌ها چه می‌گویند",
    subtitle: "از بازار لاهیجان تا آشپزخانه‌های تهران",
    body: "",
    image: "",
    link: "",
    meta: {
      items: JSON.stringify([
        { name: "مریم رستمی", role: "لاهیجان", text: "ماهی سفیدشان را با پولک سالم می‌فرستند، همانطور که در بازار انتخاب می‌کنی. سال‌هاست هر جمعه سفارش می‌دهم." },
        { name: "کاوه اسدی", role: "رستوران ساحل", text: "گوشت و مرغ روزی می‌آید و هیچ‌وقت آب‌اندازی نکرده. پیک‌شان هم روی یخ می‌رساند، نه در ظهر." },
        { name: "نگار شکوری", role: "تهران", text: "ماریناد زعفرانی‌شان واقعاً کار راه‌انداز است. بسته‌بندی تمیز و یخ کافی تا درِ خانه." },
      ]),
    },
  },
  {
    key: "faq",
    title: "پرسش‌های پرتکرار",
    subtitle: "هر چه لازم است پیش از سفارش بدانید",
    body: "",
    image: "",
    link: "",
    meta: {
      items: JSON.stringify([
        { q: "سفارش چه ساعتی به دستمان می‌رسد؟", a: "سفارش‌های ثبت‌شده تا ساعت ۱۸ همان روز بین ۱۹ تا ۲۲ تحویل داده می‌شوند. سفارش‌های بعد از ۱۸ به روز بعد موکول می‌شوند." },
        { q: "آیا امکان پرداخت در محل هست؟", a: "بله، هم پرداخت نقدی و کارت در محل فعال است و هم پرداخت آنلاین. برای سفارش‌های بالای ۵ میلیون تومان پیش‌پرداخت درخواست می‌شود." },
        { q: "مواد غذایی روی یخ می‌آید؟", a: "همهٔ محصولات یخچالی در جعبهٔ عایق با یخ‌خشک یا پک یخ ارسال می‌شوند و دمای داخل بسته تا تحویل زیر ۴ درجه می‌ماند." },
        { q: "اگر محصولی تمام شد چه می‌شود؟", a: "موجودی لحظه‌ای است و اگر چیزی تمام شود، همان روز از پیشخوان حذف می‌شود. اگر پس از سفارش تمام شود، بلافاصله تماس می‌گیریم و جایگزین یا عودت می‌دهیم." },
        { q: "امکان تیکه‌بندی و ماریناد سفارشی هست؟", a: "بله. در صفحهٔ محصول نوع برش و ماریناد را انتخاب کنید یا از طریق تماس بگویید؛ آشپزخانهٔ لوتکا همان روز انجام می‌دهد." },
        { q: "به شهرستان ارسال دارید؟", a: "ارسال روزانه به لاهیجان، رودسر، انزلی و رشت داریم. برای سایر شهرها هماهنگی با پشتیبانی لازم است." },
      ]),
    },
  },
  {
    key: "gallery",
    title: "از پیشخوان تا درِ خانه",
    subtitle: "سه قدمِ هر سفارش",
    body: "انتخاب روی یخ، آماده‌سازی در آشپزخانه، تحویل در ساعت تعیین‌شده.",
    image: "",
    link: "/products",
    meta: {
      image1: "/images/gallery-shop.jpg",
      image1Caption: "پیشخوان، شش صبح",
      image2: "/images/cta-kitchen.jpg",
      image2Caption: "آماده‌سازی و بسته‌بندی",
      image3: "/images/gallery-courier.jpg",
      image3Caption: "تحویل روی یخ",
    },
  },
];

export const SEED_SETTINGS: Record<string, unknown> = {
  general: {
    storeName: "لوتکا",
    storeNameEn: "Lotka Fresh Food",
    tagline: "تازه از دل خزر",
    phone: "۰۱۳۴۲۲۲۰۰۰۰",
    mobile: "۰۹۱۲۳۴۵۶۷۸۹",
    whatsapp: "۰۹۱۲۳۴۵۶۷۸۹",
    address: "لاهیجان، خیابان شهید بهشتی، روبه‌روی بازار ماهی‌فروشان",
    hours: "هر روز ۶ صبح تا ۲۱ شب",
    instagram: "@lotka.fresh",
    telegram: "@lotka",
    email: "salam@lotka.ir",
    currency: "تومان",
    deliveryFee: 0,
    freeDeliveryOver: 3000000,
    minOrder: 500000,
  },
  ui: {
    ticker: "تازه هر روز ★ لوتکا ★ صید شب روی یخ ★ تحویل تا درِ خانه ★",
    announcement: "ارسال رایگان در لاهیجان برای سفارش بالای ۳ میلیون تومان",
  },
};

const ADMIN_PHONE = process.env.ADMIN_PHONE?.trim() || "09123456789";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD?.trim() || "lotka1234";

/** Inserts the demo catalogue. Called once, when the store is empty. */
export async function seedLocalStore(): Promise<void> {
  await db.insert(t.categories).values(SEED_CATEGORIES.map((c) => ({ ...c, active: true })));
  await db
    .insert(t.products)
    .values(
      SEED.map((p, i) => ({
        slug: p.slug,
        name: p.name,
        categorySlug: p.categorySlug,
        description: p.description,
        image: p.image,
        priceToman: p.priceToman,
        unit: p.unit,
        variants: p.variants ?? [],
        stock: p.stock,
        origin: p.origin,
        tags: p.tags,
        rating: p.rating,
        reviewCount: p.reviewCount,
        featured: p.featured,
        active: p.active ?? true,
        sortOrder: i,
      })),
    );
  await db.insert(t.contentBlocks).values(
    SEED_CONTENT.map((c) => ({
      key: c.key,
      title: c.title,
      subtitle: c.subtitle,
      body: c.body,
      image: c.image,
      link: c.link,
      meta: c.meta as unknown as Record<string, string>,
    })),
  );
  await db
    .insert(t.settings)
    .values(Object.entries(SEED_SETTINGS).map(([key, value]) => ({ key, value })));
  await db
    .insert(t.adminUsers)
    .values({
      phone: ADMIN_PHONE,
      name: "مدیر لوتکا",
      passwordHash: hashPassword(ADMIN_PASSWORD),
      role: "owner",
    })
    .onConflictDoNothing();
}

export interface LocalAdmin {
  phone: string;
  name: string;
  role: string;
  passwordHash: string;
}

/** Reads the seeded administrator row, ensuring it exists first. */
export async function getLocalAdmin(): Promise<LocalAdmin | null> {
  await ensureAdmin();
  const rows = await db
    .select({
      phone: t.adminUsers.phone,
      name: t.adminUsers.name,
      role: t.adminUsers.role,
      passwordHash: t.adminUsers.passwordHash,
    })
    .from(t.adminUsers)
    .limit(1);
  return rows[0] ?? null;
}

async function ensureAdmin(): Promise<void> {
  const rows = await db.select({ id: t.adminUsers.id }).from(t.adminUsers).limit(1);
  if (rows.length > 0) return;
  await db
    .insert(t.adminUsers)
    .values({
      phone: ADMIN_PHONE,
      name: "مدیر لوتکا",
      passwordHash: hashPassword(ADMIN_PASSWORD),
      role: "owner",
    })
    .onConflictDoNothing();
}

/** Credential hint shown on the local-mode login screen. */
export function localCredentialHint(): { phone: string; password: string } {
  return { phone: ADMIN_PHONE, password: ADMIN_PASSWORD };
}


