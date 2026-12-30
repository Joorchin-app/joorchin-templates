import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  CloudRain,
  Headphones,
  Moon,
  Plus,
  Minus,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Star,
  Video,
  X,
  Zap,
  ZoomIn,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { faNumber, isPersianPhone, toFa, toman } from "@/lib/format";
import { ROUTES } from "@/lib/nav";
import { CATEGORIES, IMG, PRODUCTS, type Product } from "@/data/catalog";
import { ProductCard } from "@/components/Cards";
import CompareSlider from "@/components/CompareSlider";
import { ActionLink, Img } from "@/components/ui";
import { useShop } from "@/store/shop";

/* ------------------------------- detail types ------------------------------ */

type GalleryItem = { src: string; label: string; alt: string };

type VariantOption = {
  id: string;
  label: string;
  sub: string;
  infoText: string;
  delta: number;
  ltr?: boolean;
};

type AddonOption = { id: string; label: string; price: number };

type BundleItem = {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  price: number;
  defaultChecked: boolean;
};

type SpecGroup = {
  title: string;
  rows: { label: string; value: string; ltr?: boolean }[];
};

type ReviewItem = {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  pros?: string[];
};

type QaItem = {
  id: string;
  question: string;
  answer: string;
};

type ProductProfile = {
  sku: string;
  subtitle: string;
  badges: string[];
  gallery: GalleryItem[];
  highlights: { label: string; value: string; icon: "video" | "moon" | "weather" | "power" }[];
  variantTitle: string;
  variantInfoPrefix: string;
  variants: VariantOption[];
  addons: AddonOption[];
  environments: string[];
  bundleTitle: string;
  bundleItems: BundleItem[];
  reviewHeading: string;
  reviewIntro: string;
  reviewCallouts: { title: string; desc: string }[];
  boxItems: { title: string; sub: string }[];
  specGroups: SpecGroup[];
  initialReviews: ReviewItem[];
  ratingBreakdown: { star: number; pct: number }[];
  qaItems: QaItem[];
  compareBase: string;
  compareOverlay: string;
  compareBaseLabel: string;
  compareOverlayLabel: string;
};

/* ----------------------------- profile builder ----------------------------- */

function buildProductSku(product: Product): string {
  if (product.id === "prod-hik-4mp") return "IMN-HK-4027";
  const parts = product.id.replace(/^prod-/, "").split("-");
  const code = parts
    .slice(0, 2)
    .map((p) => p.slice(0, 3).toUpperCase())
    .join("-");
  return `IMN-${code}-${String(Math.abs(product.popularity * 41) % 900 + 100)}`;
}

function buildProductProfile(product: Product): ProductProfile {
  const isFlagship = product.id === "prod-hik-4mp";
  const isCamera = ["bullet", "dome", "ptz", "ip"].includes(product.category);
  const isRecorder = product.category === "dvr";

  if (isFlagship) {
    return {
      sku: "IMN-HK-4027",
      subtitle: "Model: DS-2CD2T47G2-L • Pro Series with AcuSense AI",
      badges: ["4MP ColorVu", "IP67 ضدآب", "AcuSense AI"],
      gallery: [
        { src: product.image, label: "نمای روبرو", alt: "نمای روبرو دوربین بالت ۴ مگاپیکسل هایک‌ویژن" },
        { src: IMG.ptz, label: "نمای جانبی و پایه", alt: "نمای جانبی و پایه فلزی دوربین" },
        { src: IMG.night, label: "نمونه دید در شب", alt: "نمونه تصویر دید در شب رنگی ColorVu" },
        { src: IMG.dome, label: "محتویات جعبه", alt: "محتویات داخل جعبه دوربین" },
      ],
      highlights: [
        { label: "کیفیت تصویر", value: "رزولوشن ۴ مگاپیکسل", icon: "video" },
        { label: "دید در شب ColorVu", value: "رنگی تا ۶۰ متر", icon: "moon" },
        { label: "مقاومت محیطی", value: "استاندارد IP67 فلزی", icon: "weather" },
        { label: "تغذیه و انتقال", value: "پشتیبانی از PoE", icon: "power" },
      ],
      variantTitle: "انتخاب فاصله کانونی لنز:",
      variantInfoPrefix: "زاویه دید افقی:",
      variants: [
        { id: "2.8mm", label: "2.8 mm", sub: "زاویه باز", infoText: "۱۰۹ درجه", delta: 0, ltr: true },
        { id: "4mm", label: "4 mm", sub: "برد متوسط", infoText: "۸۸ درجه", delta: 150000, ltr: true },
        { id: "6mm", label: "6 mm", sub: "برد بلند", infoText: "۵۴ درجه", delta: 300000, ltr: true },
      ],
      addons: [
        { id: "addon-adapter", label: "آداپتور صنعتی ۱۲ ولت ۲ آمپر اصلی", price: 185000 },
        { id: "addon-box", label: "جعبه تقسیم ضدآب (کملات) IP66", price: 95000 },
      ],
      environments: ["منزل", "فروشگاه", "کارخانه", "باغ و ویلا"],
      bundleTitle: "تجهیزات مکمل و سازگار با این دوربین",
      bundleItems: [
        {
          id: "acc-nvr8",
          name: "دستگاه ضبط NVR ۸ کانال 4K هایک‌ویژن",
          badge: "پیشنهاد اصلی",
          subtitle: "پشتیبانی از AcuSense و H.265+",
          price: 8900000,
          defaultChecked: true,
        },
        {
          id: "acc-poe",
          name: "سوئیچ PoE صنعتی ۸ پورت گیگابیتی",
          badge: "انتقال برق و تصویر",
          subtitle: "پشتیبانی از برد ۲۵۰ متر Extend",
          price: 3200000,
          defaultChecked: true,
        },
        {
          id: "acc-cat6",
          name: "کابل شبکه Cat6 تمام مس (۵۰ متر)",
          badge: "تمام مس",
          subtitle: "مناسب فضای باز و انتقال PoE پایدار",
          price: 1450000,
          defaultChecked: false,
        },
      ],
      reviewHeading: "چرا DS-2CD2T47G2-L بهترین انتخاب برای نظارت ۲۴ ساعته است؟",
      reviewIntro:
        "دوربین بالت تحت شبکه هایک‌ویژن مدل DS-2CD2T47G2-L ترکیبی از دو فناوری کلیدی ColorVu (لنز سوپرآپرچر F1.0 با سنسور 1/1.8 اینچ) و AcuSense AI است. این دوربین حتی در تاریکی مطلق، تصاویر را به صورت کاملاً رنگی تا برد ۶۰ متر ثبت می‌کند و با الگوریتم یادگیری عمیق، انسان و خودرو را از حرکت شاخ‌وبرگ یا حیوانات تفکیک می‌نماید.",
      reviewCallouts: [
        { title: "WDR واقعی ۱۳۰ دسی‌بل", desc: "تصویر شفاف حتی در برابر نور مستقیم خورشید یا چراغ خودرو" },
        { title: "کدک فشرده‌سازی H.265+", desc: "کاهش تا ۷۰٪ مصرف فضای هارد بدون افت کیفیت تصویر" },
      ],
      boxItems: [
        { title: "دوربین DS-2CD2T47G2-L", sub: "۱ عدد با پایه فلزی متصل" },
        { title: "کاور ضدآب سوکت شبکه", sub: "محافظت کامل در برابر رطوبت" },
        { title: "شابلون و پیچ و رولپلاک", sub: "بسته کامل نصب دیواری" },
        { title: "کارت گارانتی ۳۶ ماهه", sub: "ضمانت طلایی ایمن صنعت" },
      ],
      specGroups: [
        {
          title: "تصویر و سنسور",
          rows: [
            { label: "سنسور تصویر", value: '1/1.8" Progressive Scan CMOS', ltr: true },
            { label: "حداکثر رزولوشن", value: "۴ مگاپیکسل (2688 × 1520) با نرخ ۳۰ فریم بر ثانیه" },
            { label: "تکنولوژی WDR", value: "130 dB True WDR + 3D DNR + BLC" },
          ],
        },
        {
          title: "لنز و دید در شب",
          rows: [
            { label: "فاصله کانونی لنز", value: "ثابت ۲.۸ / ۴ / ۶ میلی‌متر با دیافراگم F1.0" },
            { label: "برد دید در شب رنگی", value: "تا ۶۰ متر با نور مکمل هوشمند سفید (Smart Supplemental Light)" },
          ],
        },
        {
          title: "هوش مصنوعی و شبکه",
          rows: [
            { label: "قابلیت‌های هوشمند (AI)", value: "تشخیص انسان و خودرو (AcuSense)، عبور از خط، ورود به منطقه ممنوعه، تشخیص چهره" },
            { label: "فشرده‌سازی ویدیو", value: "H.265+ / H.265 / H.264+ / H.264", ltr: true },
            { label: "پشتیبانی از حافظه", value: "شیار کارت حافظه microSD تا ظرفیت ۵۱۲ گیگابایت" },
          ],
        },
        {
          title: "مشخصات فیزیکی و برق",
          rows: [
            { label: "استاندارد حفاظتی و جنس بدنه", value: "IP67 ضدآب و گردوغبار — بدنه تمام‌فلزی آلیاژ آلومینیوم" },
            { label: "منبع تغذیه", value: "12 VDC ± 25% یا PoE (802.3af) — حداکثر توان مصرفی ۹.۵ وات" },
          ],
        },
      ],
      initialReviews: [
        {
          id: "rev-1",
          name: "مهندس سعید کریمی",
          role: "نصاب حرفه‌ای",
          rating: 5,
          text: "روی بیش از ۱۵ پروژه سوله و ویلا این مدل را نصب کردم. کیفیت دید در شب رنگی با لنز ۲.۸ میلی‌متر واقعاً بی‌رقیب است و تشخیص انسان AcuSense باعث شده مشتری‌ها هیچ آلارم اشتباهی نگیرند.",
          pros: ["دید در شب فوق‌العاده شفاف", "بدنه تمام‌فلزی مستحکم"],
        },
        {
          id: "rev-2",
          name: "امیرحسین نادری",
          role: "خریدار تاییدشده",
          rating: 5,
          text: "برای حیاط و ورودی باغ تهیه کردم. ارسال ایمن صنعت بسیار سریع بود و بسته‌بندی پلمپ همراه با کارت گارانتی ۳۶ ماهه تحویل داده شد.",
          pros: ["ارسال فوری و اصالت کالا"],
        },
      ],
      ratingBreakdown: [
        { star: 5, pct: 82 },
        { star: 4, pct: 14 },
        { star: 3, pct: 4 },
      ],
      qaItems: [
        {
          id: "qa-1",
          question: "آیا این دوربین بدون دستگاه NVR و فقط با کارت حافظه هم ضبط می‌کند؟",
          answer:
            "بله، این مدل دارای شیار کارت حافظه microSD تا ۵۱۲ گیگابایت است و می‌تواند به صورت مستقل ضبط کرده و از طریق اپلیکیشن Hik-Connect روی موبایل مشاهده شود.",
        },
        {
          id: "qa-2",
          question: "برای نصب در فضای باز و زیر باران مستقیم نیاز به کاور اضافه دارد؟",
          answer:
            "خیر، بدنه فلزی دوربین دارای استاندارد IP67 است و کاملاً ضدآب می‌باشد. فقط توصیه می‌شود برای محافظت از اتصالات کابل شبکه، از جعبه تقسیم ضدآب (کملات) استفاده کنید.",
        },
      ],
      compareBase: IMG.night,
      compareOverlay: IMG.night,
      compareBaseLabel: "دید در شب معمولی IR",
      compareOverlayLabel: "دید در شب رنگی ColorVu",
    };
  }

  /* Generic profile derived cleanly from any catalog Product */
  const bundlePool = PRODUCTS.filter((p) => p.id !== product.id && (isCamera ? ["dvr", "accessory"].includes(p.category) : ["ip", "accessory"].includes(p.category))).slice(0, 3);
  const bundleItems: BundleItem[] = bundlePool.map((p, idx) => ({
    id: p.id,
    name: p.name,
    badge: idx === 0 ? "پیشنهاد اصلی" : p.form,
    subtitle: p.features.slice(0, 2).join(" • "),
    price: p.price,
    defaultChecked: idx < 2,
  }));

  return {
    sku: buildProductSku(product),
    subtitle: `${product.form} • ${product.brand}`,
    badges: product.features.slice(0, 3),
    gallery: [
      { src: product.image, label: "نمای اصلی", alt: product.name },
      { src: isCamera ? IMG.camWall : IMG.switchNet, label: "نمای جانبی", alt: `نمای جانبی ${product.name}` },
      { src: IMG.night, label: "محیط کاربری", alt: `کاربرد ${product.name}` },
      { src: IMG.rack, label: "متعلقات نصب", alt: `نصب و متعلقات ${product.name}` },
    ],
    highlights: [
      { label: "رزولوشن / خروجی", value: product.specs.resolution !== "—" ? product.specs.resolution : product.form, icon: "video" },
      { label: "دید در شب", value: product.specs.ir !== "—" ? product.specs.ir : "پشتیبانی استاندارد", icon: "moon" },
      { label: "استاندارد بدنه", value: product.specs.protection, icon: "weather" },
      { label: "گارانتی رسمی", value: product.warranty, icon: "power" },
    ],
    variantTitle: isCamera ? "انتخاب فاصله کانونی لنز:" : isRecorder ? "انتخاب پیکربندی هارد:" : "انتخاب بسته و نسخه:",
    variantInfoPrefix: isCamera ? "وضعیت انتخابی:" : "شرح نسخه:",
    variants: isCamera
      ? [
          { id: "2.8mm", label: "2.8 mm", sub: "زاویه باز", infoText: "پوشش گسترده محیط", delta: 0, ltr: true },
          { id: "4mm", label: "4 mm", sub: "برد متوسط", infoText: "تعادل زاویه و جزئیات", delta: 150000, ltr: true },
          { id: "6mm", label: "6 mm", sub: "برد بلند", infoText: "مناسب ورودی و فاصله دور", delta: 300000, ltr: true },
        ]
      : isRecorder
        ? [
            { id: "base", label: "بدون هارد", sub: "دستگاه استاندارد", infoText: "آماده نصب هارد بنفش", delta: 0 },
            { id: "1tb", label: "با هارد ۱TB", sub: "WD Purple", infoText: "نصب و تست‌شده", delta: 5400000 },
            { id: "2tb", label: "با هارد ۲TB", sub: "WD Purple", infoText: "ضبط طولانی‌تر", delta: 8900000 },
          ]
        : [
            { id: "std", label: "نسخه استاندارد", sub: "تک‌عدد پلمپ", infoText: product.warranty, delta: 0 },
            { id: "install", label: "همراه نصب", sub: "تهران و حومه", infoText: "اعزام تکنسین ایمن صنعت", delta: 950000 },
            { id: "pack2", label: "بسته ۲ عددی", sub: "اقتصادی", infoText: "مناسب پروژه‌ها", delta: product.price },
          ],
    addons: isCamera
      ? [
          { id: "addon-adapter", label: "آداپتور صنعتی ۱۲ ولت ۲ آمپر اصلی", price: 185000 },
          { id: "addon-box", label: "جعبه تقسیم ضدآب (کملات) IP66", price: 95000 },
        ]
      : [
          { id: "addon-surge", label: "محافظ برق و نوسان صنعتی", price: 420000 },
          { id: "addon-cable", label: "پچ‌کورد و اتصالات استاندارد نصب", price: 195000 },
        ],
    environments: isCamera ? ["منزل", "فروشگاه", "کارخانه", "باغ و ویلا"] : ["اداره", "فروشگاه", "سوله", "مجتمع مسکونی"],
    bundleTitle: isCamera ? "تجهیزات مکمل و سازگار با این دوربین" : "تجهیزات مکمل و سازگار با این محصول",
    bundleItems,
    reviewHeading: `بررسی تخصصی ${product.name}`,
    reviewIntro: `${product.summary} این محصول از برند معتبر ${product.brand} با ${product.warranty} توسط تیم مهندسی ایمن صنعت تامین، تست اصالت و عرضه می‌شود.`,
    reviewCallouts: [
      { title: product.specs.protection, desc: "طراحی صنعتی و دوام بالا برای کارکرد پیوسته ۲۴ ساعته" },
      { title: product.warranty, desc: "پشتیبانی فنی پیش و پس از خرید توسط مهندسان ایمن صنعت" },
    ],
    boxItems: [
      { title: product.form, sub: "۱ عدد اصلی پلمپ کارخانه" },
      { title: "دفترچه راهنمای راه‌اندازی", sub: "اطلاعات نصب و نگهداری" },
      { title: "متعلقات استاندارد نصب", sub: "بسته کارخانه‌ای سازنده" },
      { title: `کارت ${product.warranty}`, sub: "ضمانت اصالت ایمن صنعت" },
    ],
    specGroups: [
      {
        title: "مشخصات اصلی",
        rows: [
          { label: "برند سازنده", value: product.brand },
          { label: "نوع محصول", value: product.form },
          { label: "رزولوشن / خروجی", value: product.specs.resolution, ltr: product.specs.resolution !== "—" },
        ],
      },
      {
        title: "ویژگی‌های فنی",
        rows: [
          { label: "لنز", value: product.specs.lens },
          { label: "دید در شب", value: product.specs.ir },
          { label: "صدا و میکروفون", value: product.specs.audio },
        ],
      },
      {
        title: "بدنه، ضمانت و قابلیت‌ها",
        rows: [
          { label: "استاندارد حفاظتی", value: product.specs.protection },
          { label: "ویژگی‌های کلیدی", value: product.features.join(" • ") },
          { label: "گارانتی و خدمات", value: product.warranty },
        ],
      },
    ],
    initialReviews: [
      {
        id: "rev-gen-1",
        name: "مهندس رضا محمدی",
        role: "نصاب حرفه‌ای",
        rating: 5,
        text: "کیفیت ساخت و پایداری عملکرد کاملاً مطابق مشخصات اعلام‌شده است. بسته‌بندی پلمپ و ارسال ایمن صنعت دقیق و سریع بود.",
        pros: ["اصالت کالا", "پشتیبانی فنی مناسب"],
      },
    ],
    ratingBreakdown: [
      { star: 5, pct: 78 },
      { star: 4, pct: 16 },
      { star: 3, pct: 6 },
    ],
    qaItems: [
      {
        id: "qa-gen-1",
        question: "آیا این محصول با گارانتی اصلی و فاکتور رسمی عرضه می‌شود؟",
        answer: `بله، تمامی تجهیزات ایمن صنعت از جمله این مدل دارای ${product.warranty} و امکان صدور فاکتور رسمی برای شرکت‌ها و پروژه‌ها هستند.`,
      },
      {
        id: "qa-gen-2",
        question: "چطور مطمئن شوم این مدل با تجهیزات فعلی من سازگار است؟",
        answer: "می‌توانید از بخش درخواست مشاوره رایگان در همین صفحه شماره تماس خود را ثبت کنید تا مهندسان ما در کمتر از ۱۵ دقیقه سازگاری کامل را بررسی کنند.",
      },
    ],
    compareBase: IMG.night,
    compareOverlay: IMG.night,
    compareBaseLabel: "دید در شب معمولی IR",
    compareOverlayLabel: "دید در شب رنگی ColorVu",
  };
}

/* ------------------------------- sub-icons -------------------------------- */

function HighlightIcon({ kind }: { kind: ProductProfile["highlights"][number]["icon"] }) {
  const cls = "h-5 w-5";
  if (kind === "video") return <Video className={cls} strokeWidth={1.8} />;
  if (kind === "moon") return <Moon className={cls} strokeWidth={1.8} />;
  if (kind === "weather") return <CloudRain className={cls} strokeWidth={1.8} />;
  return <Zap className={cls} strokeWidth={1.8} />;
}

/* =============================== main page ================================ */

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = useMemo(() => PRODUCTS.find((p) => p.id === id), [id]);
  const profile = useMemo(() => (product ? buildProductProfile(product) : null), [product]);

  if (!product || !profile) {
    return (
      <section className="bg-brand-light py-24">
        <div className="mx-auto max-w-xl px-6 text-center">
          <p className="font-mono text-xs tracking-[0.2em] text-brand-steel uppercase" dir="ltr">
            404 / PRODUCT NOT FOUND
          </p>
          <h1 className="mt-3 text-2xl font-black text-brand-graphite">محصول مورد نظر یافت نشد</h1>
          <p className="mt-3 text-sm leading-7 text-brand-steel">
            احتمالاً کد محصول تغییر کرده یا از کاتالوگ حذف شده است. می‌توانید سایر محصولات ایمن صنعت را بررسی کنید.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ActionLink to={ROUTES.products}>بازگشت به کاتالوگ محصولات</ActionLink>
            <ActionLink variant="outline" to={`${ROUTES.products}/prod-hik-4mp`}>
              مشاهده مدل پرفروش هایک‌ویژن
            </ActionLink>
          </div>
        </div>
      </section>
    );
  }

  return <ProductDetailView key={product.id} product={product} profile={profile} />;
}

function ProductDetailView({ product, profile }: { product: Product; profile: ProductProfile }) {
  const { addToCart, setCartOpen, pushToast } = useShop();

  const categoryInfo = useMemo(
    () => CATEGORIES.find((c) => c.key === product.category),
    [product.category],
  );

  const relatedProducts = useMemo(() => {
    const sameCat = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category);
    const others = PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category).sort(
      (a, b) => b.popularity - a.popularity,
    );
    return [...sameCat, ...others].slice(0, 4);
  }, [product.id, product.category]);

  /* Interactive UI state */
  const [imgIdx, setImgIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const [variantIdx, setVariantIdx] = useState(0);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [qty, setQty] = useState(1);

  const [bundleChecked, setBundleChecked] = useState<Record<string, boolean>>(() => {
    const defaults: Record<string, boolean> = {};
    for (const item of profile.bundleItems) {
      defaults[item.id] = item.defaultChecked;
    }
    return defaults;
  });
  const [activeTab, setActiveTab] = useState<"review" | "specs" | "reviews" | "qa">("review");
  const [openQaId, setOpenQaId] = useState<string | null>(null);

  const [extraReviews, setExtraReviews] = useState<ReviewItem[]>([]);
  const [revName, setRevName] = useState("");
  const [revRole, setRevRole] = useState("خریدار تاییدشده");
  const [revText, setRevText] = useState("");

  const [qaInput, setQaInput] = useState("");
  const [bannerName, setBannerName] = useState("");
  const [bannerPhone, setBannerPhone] = useState("");
  const [modalName, setModalName] = useState("");
  const [modalPhone, setModalPhone] = useState("");

  /* Modal Escape key */
  useEffect(() => {
    const anyOpen = zoomOpen || consultOpen;
    if (!anyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomOpen(false);
        setConsultOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomOpen, consultOpen]);

  /* Derived pricing */
  const activeVariant = profile.variants[variantIdx] ?? profile.variants[0];
  const addonsTotal = profile.addons
    .filter((a) => selectedAddons.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);

  const unitPrice = product.price + activeVariant.delta + addonsTotal;
  const unitOriginal = product.oldPrice ? product.oldPrice + activeVariant.delta : undefined;
  const discountPct = unitOriginal && unitOriginal > unitPrice ? Math.round((1 - unitPrice / unitOriginal) * 100) : 0;

  const selectedBundleItems = profile.bundleItems.filter((item) => bundleChecked[item.id]);
  const bundleTotal =
    product.price + activeVariant.delta + selectedBundleItems.reduce((sum, item) => sum + item.price, 0);

  const allReviews = [...extraReviews, ...profile.initialReviews];
  const reviewCount = product.id === "prod-hik-4mp" ? 42 + extraReviews.length : product.reviews + extraReviews.length;

  /* Handlers */
  async function handleShare() {
    const url = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const temp = document.createElement("input");
        temp.value = url;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      pushToast("لینک محصول در کلیپ‌بورد کپی شد.", "success");
    } catch {
      pushToast("امکان کپی لینک وجود ندارد.", "info");
    }
  }

  function toggleBookmark() {
    setBookmarked((prev) => {
      const next = !prev;
      pushToast(next ? "محصول به لیست علاقه‌مندی‌ها اضافه شد." : "محصول از علاقه‌مندی‌ها حذف شد.", "success");
      return next;
    });
  }

  function toggleAddon(addonId: string) {
    setSelectedAddons((prev) => (prev.includes(addonId) ? prev.filter((x) => x !== addonId) : [...prev, addonId]));
  }

  function handleAddMainToCart() {
    const addonSuffix = selectedAddons.length ? `-${selectedAddons.slice().sort().join("_")}` : "";
    const addonNote = selectedAddons.length
      ? ` + ${profile.addons.filter((a) => selectedAddons.includes(a.id)).map((a) => a.label).join("، ")}`
      : "";
    addToCart(
      {
        id: `${product.id}-${activeVariant.id}${addonSuffix}`,
        title: `${product.name} (${activeVariant.label})`,
        price: unitPrice,
        kind: "product",
        meta: `${product.brand}${addonNote}`,
      },
      qty,
    );
    pushToast(`${toFa(qty)} عدد «${product.name}» به سبد خرید اضافه شد.`, "success");
  }

  function handleAddBundleToCart() {
    addToCart(
      {
        id: `${product.id}-${activeVariant.id}`,
        title: `${product.name} (${activeVariant.label})`,
        price: product.price + activeVariant.delta,
        kind: "product",
        meta: product.brand,
      },
      1,
    );
    for (const item of selectedBundleItems) {
      addToCart({
        id: item.id,
        title: item.name,
        price: item.price,
        kind: "product",
        meta: "تجهیزات مکمل سازگار",
      });
    }
    pushToast("پکیج منتخب به همراه تجهیزات مکمل به سبد خرید اضافه شد.", "success");
    setCartOpen(true);
  }

  function jumpToReviews() {
    setActiveTab("reviews");
    window.setTimeout(() => {
      document.getElementById("deep-dive")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }

  function handleReviewSubmit(e: React.FormEvent) {
    e.preventDefault();
    const name = revName.trim();
    const text = revText.trim();
    if (!name || !text) return;
    setExtraReviews((prev) => [
      { id: `user-rev-${Date.now()}`, name, role: revRole, rating: 5, text },
      ...prev,
    ]);
    setRevName("");
    setRevText("");
    pushToast("دیدگاه شما با موفقیت ثبت شد.", "success");
  }

  function handleQuestionSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!qaInput.trim()) return;
    setQaInput("");
    pushToast("پرسش فنی شما ثبت شد و پاسخ کارشناسان به‌زودی نمایش داده می‌شود.", "success");
  }

  function handleConsultForm(e: React.FormEvent, name: string, phone: string, onSuccess: () => void) {
    e.preventDefault();
    if (!name.trim()) {
      pushToast("لطفاً نام و نام خانوادگی خود را وارد کنید.", "warn");
      return;
    }
    if (!isPersianPhone(phone)) {
      pushToast("لطفاً شماره تماس معتبر وارد کنید (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).", "warn");
      return;
    }
    onSuccess();
    pushToast(`درخواست مشاوره برای ${name.trim()} ثبت شد. به‌زودی تماس می‌گیریم.`, "success");
  }

  const activeImage = profile.gallery[imgIdx] ?? profile.gallery[0];

  return (
    <div className="bg-brand-light">
      {/* =========================================================
           1. BREADCRUMB & PRODUCT META BAR
      ========================================================== */}
      <div className="border-b border-brand-mist bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-1.5 text-xs text-brand-steel">
            <Link to={ROUTES.home} className="transition hover:text-brand-graphite">
              صفحه اصلی
            </Link>
            <span>/</span>
            <Link to={ROUTES.products} className="transition hover:text-brand-graphite">
              محصولات
            </Link>
            {categoryInfo && (
              <>
                <span>/</span>
                <Link
                  to={`${ROUTES.products}?cat=${categoryInfo.key}`}
                  className="transition hover:text-brand-graphite"
                >
                  {categoryInfo.fa}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="font-semibold text-brand-graphite">{product.name}</span>
          </nav>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-brand-mist bg-brand-light px-2.5 py-1 text-[11px] font-bold text-brand-graphite">
              <span className="font-normal text-brand-steel">کد کالا:</span>
              <span dir="ltr" className="font-mono">
                {profile.sku}
              </span>
            </span>

            <button
              type="button"
              onClick={handleShare}
              title="اشتراک‌گذاری لینک محصول"
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-brand-light px-2.5 py-1.5 text-xs font-medium text-brand-steel transition hover:bg-gray-200 hover:text-brand-graphite"
            >
              <Share2 className="h-4 w-4" />
              <span className="hidden sm:inline">اشتراک</span>
            </button>

            <button
              type="button"
              onClick={toggleBookmark}
              title="افزودن به علاقه‌مندی‌ها"
              aria-pressed={bookmarked}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition",
                bookmarked
                  ? "bg-brand-yellow/20 text-brand-graphite"
                  : "bg-brand-light text-brand-steel hover:bg-gray-200 hover:text-brand-graphite",
              )}
            >
              <Bookmark className={cn("h-4 w-4", bookmarked && "fill-brand-yellow text-brand-graphite")} />
              <span className="hidden sm:inline">ذخیره</span>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================
           2. MAIN PRODUCT HERO (3-COLUMN INDUSTRIAL LAYOUT)
      ========================================================== */}
      <div id="product-hero" className="mx-auto max-w-7xl scroll-mt-32 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* RIGHT COLUMN: INTERACTIVE GALLERY (4 cols) */}
          <div className="rounded-2xl border border-brand-mist bg-white p-4 shadow-sm lg:col-span-4">
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="بزرگ‌نمایی تصویر محصول"
              className="group relative flex aspect-square w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-brand-mist bg-brand-light text-right"
            >
              <Img
                src={activeImage.src}
                alt={activeImage.alt}
                eager
                fallbackText={product.form}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />

              {/* Floating Technical Badges */}
              <div className="absolute top-3 right-3 z-10 flex flex-col items-start gap-1.5">
                {profile.badges.map((badge, i) => (
                  <span
                    key={badge}
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-[11px] shadow-sm",
                      i === 0 && "bg-brand-graphite/90 font-black text-brand-yellow backdrop-blur",
                      i === 1 && "border border-brand-mist bg-white/95 font-bold text-brand-graphite",
                      i >= 2 && "bg-brand-yellow font-extrabold text-brand-graphite",
                    )}
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* Zoom Hint */}
              <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-brand-graphite/80 px-2.5 py-1 text-[11px] text-white opacity-90 transition group-hover:opacity-100">
                <ZoomIn className="h-3.5 w-3.5 text-brand-yellow" />
                <span>بزرگ‌نمایی</span>
              </span>
            </button>

            {/* 4 Thumbnails */}
            <div className="mt-3.5 grid grid-cols-4 gap-2.5">
              {profile.gallery.map((item, i) => {
                const active = i === imgIdx;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setImgIdx(i)}
                    className={cn(
                      "relative cursor-pointer overflow-hidden rounded-xl border-2 bg-brand-light p-1 text-center transition",
                      active ? "border-brand-yellow" : "border-brand-mist hover:border-brand-steel",
                    )}
                  >
                    <Img
                      src={item.src}
                      alt={item.alt}
                      fallbackText={item.label}
                      className="aspect-square w-full rounded-lg object-cover"
                    />
                    <span
                      className={cn(
                        "mt-1 block truncate text-[10px]",
                        active ? "font-bold text-brand-graphite" : "font-semibold text-brand-steel",
                      )}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CENTER COLUMN: CORE SPECS, VARIANT SELECTOR & ADD-ONS (5 cols) */}
          <div className="space-y-5 rounded-2xl border border-brand-mist bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
            {/* Brand & Rating */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-graphite px-3 py-1 text-xs font-bold text-white">
                {product.id === "prod-hik-4mp" ? (
                  <>
                    <span className="text-brand-yellow">HIKVISION</span>
                    <span className="text-gray-400">|</span>
                    <span>هایک‌ویژن</span>
                  </>
                ) : (
                  <span className="text-brand-yellow">{product.brand}</span>
                )}
              </span>

              <button
                type="button"
                onClick={jumpToReviews}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-brand-graphite transition hover:text-brand-yellow-hover"
              >
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span>{toFa(product.rating.toFixed(1))} از ۵</span>
                <span className="font-normal text-brand-steel">({toFa(reviewCount)} دیدگاه ثبت‌شده)</span>
              </button>
            </div>

            {/* Product Title & Model */}
            <div>
              <h1 className="text-xl leading-snug font-black text-brand-graphite sm:text-2xl">{product.name}</h1>
              <div className="mt-1.5 font-mono text-xs text-brand-steel" dir="ltr">
                {profile.subtitle}
              </div>
            </div>

            {/* 4 Key Highlight Cards */}
            <div className="grid grid-cols-2 gap-2.5">
              {profile.highlights.map((h) => (
                <div
                  key={h.label}
                  className="flex items-center gap-2.5 rounded-xl border border-brand-mist bg-brand-light p-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-mist bg-white text-brand-graphite">
                    <HighlightIcon kind={h.icon} />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[11px] text-brand-steel">{h.label}</div>
                    <div className="truncate text-xs font-extrabold text-brand-graphite">{h.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Lens / Variant Selector */}
            <div className="border-t border-brand-mist pt-3">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-brand-graphite">{profile.variantTitle}</span>
                <span className="rounded-md bg-brand-light px-2.5 py-0.5 text-[11px] font-semibold text-brand-steel">
                  {profile.variantInfoPrefix} {activeVariant.infoText}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {profile.variants.map((variant, i) => {
                  const active = i === variantIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setVariantIdx(i)}
                      className={cn(
                        "cursor-pointer rounded-xl border-2 p-2.5 text-center transition",
                        active
                          ? "border-brand-yellow bg-brand-yellow/10"
                          : "border-brand-mist bg-white hover:border-brand-steel",
                      )}
                    >
                      <div className="text-xs font-black text-brand-graphite" dir={variant.ltr ? "ltr" : "rtl"}>
                        {variant.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-brand-steel">{variant.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Add-on Checkboxes */}
            <div className="space-y-2 border-t border-brand-mist pt-3">
              <div className="mb-1 text-xs font-extrabold text-brand-graphite">افزودنی‌های پیشنهادی همراه محصول:</div>
              {profile.addons.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-2.5 transition",
                      checked
                        ? "border-brand-yellow bg-brand-yellow/10"
                        : "border-brand-mist bg-brand-light hover:border-brand-yellow",
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id)}
                        className="h-4 w-4 rounded accent-brand-graphite"
                      />
                      <span className="text-xs font-semibold text-brand-graphite">{addon.label}</span>
                    </span>
                    <span className="tnum shrink-0 text-xs font-bold text-brand-graphite">
                      + {toman(addon.price)}
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Suitable Environments */}
            <div className="flex flex-wrap items-center gap-2 border-t border-brand-mist pt-3">
              <span className="ml-1 text-xs font-bold text-brand-steel">مناسب برای محیط‌های:</span>
              {profile.environments.map((env) => (
                <span
                  key={env}
                  className="rounded-lg border border-brand-mist bg-brand-light px-2.5 py-1 text-[11px] font-semibold text-brand-graphite"
                >
                  {env}
                </span>
              ))}
            </div>
          </div>

          {/* LEFT COLUMN: STICKY INDUSTRIAL BUY BOX (3 cols) */}
          <aside className="overflow-hidden rounded-2xl border border-brand-mist bg-white shadow-industrial lg:sticky lg:top-28 lg:col-span-3">
            <div className="flex items-center justify-between bg-brand-graphite px-4 py-3">
              <span className="text-xs font-bold text-white">فروشنده رسمی ایمن صنعت</span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-brand-yellow">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                تایید اصالت
              </span>
            </div>

            <div className="space-y-4 p-5">
              {/* Stock & Warranty */}
              <div className="space-y-2.5 text-xs">
                <div
                  className={cn(
                    "flex items-center gap-2 rounded-xl border px-3 py-2 font-bold",
                    product.stock === "in" && "border-emerald-200 bg-emerald-50 text-emerald-700",
                    product.stock === "low" && "border-amber-200 bg-amber-50 text-amber-700",
                    product.stock === "order" && "border-gray-200 bg-brand-light text-brand-steel",
                  )}
                >
                  <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                  <span>
                    {product.stock === "in"
                      ? "موجود در انبار ایمن صنعت — ارسال فوری"
                      : product.stock === "low"
                        ? "تعداد محدود در انبار — ارسال سریع"
                        : "سفارشی — تحویل ۷ روز کاری"}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-brand-graphite">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-brand-steel" />
                  <span>{product.warranty} ایمن صنعت</span>
                </div>

                <div className="flex items-center gap-2 text-brand-graphite">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-steel" />
                  <span>تضمین ۱۰۰٪ اصالت و پلمپ کارخانه</span>
                </div>
              </div>

              {/* Dynamic Price */}
              <div className="border-t border-brand-mist pt-3">
                {unitOriginal && discountPct > 0 && (
                  <div className="mb-1 flex items-center justify-between">
                    <span className="rounded-md bg-red-500 px-2 py-0.5 text-[11px] font-black text-white">
                      {toFa(discountPct)}٪ تخفیف
                    </span>
                    <span className="tnum text-xs text-brand-steel line-through">{toman(unitOriginal * qty)}</span>
                  </div>
                )}
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-xs text-brand-steel">قیمت نهایی:</span>
                  <div className="text-left">
                    <span className="tnum text-2xl font-black text-brand-graphite">{faNumber(unitPrice * qty)}</span>
                    <span className="mr-1 text-xs font-medium text-brand-steel">تومان</span>
                  </div>
                </div>
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center justify-between rounded-xl border border-brand-mist bg-brand-light p-2">
                <span className="pr-2 text-xs font-bold text-brand-graphite">تعداد:</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="افزایش تعداد"
                    onClick={() => setQty((q) => q + 1)}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-brand-mist bg-white font-black text-brand-graphite transition hover:border-brand-yellow"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  <span className="tnum w-7 text-center text-sm font-extrabold text-brand-graphite">{toFa(qty)}</span>
                  <button
                    type="button"
                    aria-label="کاهش تعداد"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-brand-mist bg-white font-black text-brand-graphite transition hover:border-brand-steel"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleAddMainToCart}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-yellow py-3.5 text-sm font-extrabold text-brand-graphite shadow-yellow-glow transition hover:bg-brand-yellow-hover active:scale-[0.98]"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>افزودن به سبد خرید</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConsultOpen(true)}
                  className="w-full cursor-pointer rounded-xl border-2 border-brand-graphite bg-white py-3 text-xs font-bold text-brand-graphite transition hover:bg-brand-graphite hover:text-white sm:text-sm"
                >
                  مشاوره رایگان خرید این مدل
                </button>
              </div>

              {/* Trust Icons */}
              <div className="grid grid-cols-3 gap-2 border-t border-brand-mist pt-3 text-center text-[10px] font-semibold text-brand-steel">
                <div className="flex flex-col items-center gap-1">
                  <Zap className="h-4 w-4 text-brand-graphite" />
                  <span>ارسال سریع</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Headphones className="h-4 w-4 text-brand-graphite" />
                  <span>پشتیبانی نصب</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <CheckCircle2 className="h-4 w-4 text-brand-graphite" />
                  <span>ضمانت بازگشت</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* =========================================================
             3. FREQUENTLY BOUGHT TOGETHER / COMPATIBLE ACCESSORIES
        ========================================================== */}
        <section
          id="compatible-bundle"
          className="mt-8 scroll-mt-32 rounded-2xl border border-brand-mist bg-white p-5 shadow-sm sm:p-6 lg:scroll-mt-36"
        >
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-bold text-brand-steel">سازگاری ۱۰۰٪ تاییدشده توسط تیم مهندسی</span>
              <h2 className="mt-0.5 text-lg font-black text-brand-graphite sm:text-xl">{profile.bundleTitle}</h2>
            </div>
            <span className="inline-flex w-fit items-center rounded-lg border border-brand-yellow/40 bg-brand-yellow/20 px-3 py-1 text-xs font-semibold text-brand-graphite">
              خرید یکجا بدون دغدغه عدم سازگاری
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
            {/* 3 Compatible Accessories Checklist */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:col-span-8">
              {profile.bundleItems.map((item) => {
                const checked = !!bundleChecked[item.id];
                return (
                  <label
                    key={item.id}
                    className={cn(
                      "relative flex cursor-pointer flex-col justify-between rounded-xl border-2 bg-brand-light p-3.5 transition",
                      checked ? "border-brand-yellow" : "border-brand-mist hover:border-brand-steel/50",
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setBundleChecked((prev) => ({
                            ...prev,
                            [item.id]: !prev[item.id],
                          }))
                        }
                        className="mt-0.5 h-4 w-4 accent-brand-graphite"
                      />
                      <span
                        className={cn(
                          "rounded border border-brand-mist bg-white px-2 py-0.5 text-[10px] font-bold",
                          checked ? "text-brand-graphite" : "text-brand-steel",
                        )}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <div className="my-3">
                      <div className="text-xs leading-5 font-extrabold text-brand-graphite">{item.name}</div>
                      <div className="mt-1 text-[11px] text-brand-steel">{item.subtitle}</div>
                    </div>
                    <div className="tnum text-xs font-black text-brand-graphite">{toman(item.price)}</div>
                  </label>
                );
              })}
            </div>

            {/* Bundle Summary & Add Button */}
            <div className="flex flex-col justify-between gap-4 rounded-xl bg-brand-graphite p-5 text-white lg:col-span-4">
              <div>
                <div className="text-xs text-gray-300">
                  محصول اصلی +{" "}
                  <span className="font-bold text-brand-yellow">{toFa(selectedBundleItems.length)}</span> تجهیزات مکمل
                  انتخاب‌شده:
                </div>
                <div className="tnum mt-2 text-2xl font-black text-brand-yellow">{toman(bundleTotal)}</div>
              </div>
              <button
                type="button"
                onClick={handleAddBundleToCart}
                className="w-full cursor-pointer rounded-xl bg-brand-yellow py-3 text-xs font-extrabold text-brand-graphite transition hover:bg-brand-yellow-hover sm:text-sm"
              >
                افزودن پکیج منتخب به سبد خرید
              </button>
            </div>
          </div>
        </section>

        {/* =========================================================
             4. STICKY TABBED DEEP-DIVE SECTION
        ========================================================== */}
        <section
          id="deep-dive"
          className="mt-8 scroll-mt-32 rounded-2xl border border-brand-mist bg-white shadow-sm lg:scroll-mt-36"
        >
          {/* Sticky Tabs Bar */}
          <div className="sticky top-[68px] z-30 rounded-t-2xl border-b border-brand-mist bg-white px-4 sm:px-6 lg:top-[104px]">
            <div className="flex items-center gap-4 overflow-x-auto [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden">
              {(
                [
                  { id: "review", label: "نقد و بررسی تخصصی" },
                  { id: "specs", label: "مشخصات فنی کامل" },
                  { id: "reviews", label: `دیدگاه خریداران و نصابان (${toFa(reviewCount)})` },
                  { id: "qa", label: "پرسش و پاسخ فنی" },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "cursor-pointer whitespace-nowrap border-b-2 py-4 text-xs transition sm:text-sm",
                      active
                        ? "border-brand-yellow font-extrabold text-brand-graphite"
                        : "border-transparent font-bold text-brand-steel hover:text-brand-graphite",
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 1: REVIEW + DAY/NIGHT SLIDER + BOX CONTENTS */}
          {activeTab === "review" && (
            <div className="space-y-8 p-5 sm:p-8">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-6">
                  <span className="inline-block rounded-lg bg-brand-graphite px-3 py-1 text-xs font-bold text-brand-yellow">
                    تحلیل مهندسی ایمن صنعت
                  </span>
                  <h3 className="text-xl font-black text-brand-graphite sm:text-2xl">{profile.reviewHeading}</h3>
                  <p className="text-sm leading-7 text-brand-steel">{profile.reviewIntro}</p>
                  <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                    {profile.reviewCallouts.map((c) => (
                      <div key={c.title} className="rounded-xl border border-brand-mist bg-brand-light p-3.5">
                        <div className="text-xs font-extrabold text-brand-graphite">{c.title}</div>
                        <div className="mt-1 text-[11px] leading-5 text-brand-steel">{c.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <CompareSlider
                    base={profile.compareBase}
                    overlay={profile.compareOverlay}
                    baseLabel={profile.compareBaseLabel}
                    overlayLabel={profile.compareOverlayLabel}
                    className="border-brand-graphite shadow-industrial"
                  />
                  <div className="mt-2 text-center text-xs text-brand-steel">
                    دستگیره زرد را به چپ و راست بکشید تا عملکرد ColorVu در شب را مقایسه کنید
                  </div>
                </div>
              </div>

              {/* What's in the Box */}
              <div className="border-t border-brand-mist pt-6">
                <h4 className="mb-4 text-base font-black text-brand-graphite">محتویات داخل جعبه</h4>
                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                  {profile.boxItems.map((box) => (
                    <div
                      key={box.title}
                      className="rounded-xl border border-brand-mist bg-brand-light p-4 text-center"
                    >
                      <div className="text-xs font-extrabold text-brand-graphite">{box.title}</div>
                      <div className="mt-1 text-[11px] text-brand-steel">{box.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: COMPLETE TECHNICAL SPECIFICATIONS */}
          {activeTab === "specs" && (
            <div className="space-y-6 p-5 sm:p-8">
              {profile.specGroups.map((group) => (
                <div key={group.title}>
                  <h4 className="flex items-center gap-2 rounded-t-xl border border-brand-mist bg-brand-light px-4 py-2.5 text-sm font-black text-brand-graphite">
                    <span className="h-2 w-2 rounded-full bg-brand-yellow" />
                    {group.title}
                  </h4>
                  <div className="overflow-hidden rounded-b-xl border-x border-b border-brand-mist text-xs sm:text-sm">
                    {group.rows.map((row, idx) => (
                      <div
                        key={row.label}
                        className={cn(
                          "grid grid-cols-1 gap-1 p-3.5 sm:grid-cols-3",
                          idx % 2 === 0 ? "bg-white" : "bg-brand-light/60",
                          idx < group.rows.length - 1 && "border-b border-brand-mist",
                        )}
                      >
                        <div className="font-bold text-brand-steel">{row.label}</div>
                        <div
                          className="font-semibold text-brand-graphite sm:col-span-2"
                          dir={row.ltr ? "ltr" : "rtl"}
                        >
                          {row.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: REVIEWS & RATINGS */}
          {activeTab === "reviews" && (
            <div id="tab-reviews" className="p-5 sm:p-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-4">
                  <div className="rounded-2xl border border-brand-mist bg-brand-light p-5 text-center">
                    <div className="tnum text-4xl font-black text-brand-graphite">
                      {toFa(product.rating.toFixed(1))}{" "}
                      <span className="text-base font-normal text-brand-steel">از ۵</span>
                    </div>
                    <div className="mt-1 flex justify-center gap-0.5 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <div className="mt-1 text-xs text-brand-steel">بر اساس {toFa(reviewCount)} دیدگاه تاییدشده</div>

                    <div className="mt-5 space-y-2 text-xs">
                      {profile.ratingBreakdown.map((bar) => (
                        <div key={bar.star} className="flex items-center gap-2">
                          <span className="w-11 text-right">{toFa(bar.star)} ستاره</span>
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                            <div className="h-full bg-brand-yellow" style={{ width: `${bar.pct}%` }} />
                          </div>
                          <span className="tnum w-8 text-left">{toFa(bar.pct)}٪</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Add Review Form */}
                  <form
                    onSubmit={handleReviewSubmit}
                    className="space-y-3 rounded-2xl border border-brand-mist bg-white p-5"
                  >
                    <h4 className="text-sm font-black text-brand-graphite">ثبت دیدگاه جدید</h4>
                    <input
                      type="text"
                      required
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                      placeholder="نام شما (مثلاً مهندس رضایی)"
                      className="w-full rounded-xl border border-brand-mist bg-brand-light px-3.5 py-2.5 text-xs focus:border-brand-yellow focus:outline-none"
                    />
                    <select
                      value={revRole}
                      onChange={(e) => setRevRole(e.target.value)}
                      className="w-full rounded-xl border border-brand-mist bg-brand-light px-3.5 py-2.5 text-xs focus:border-brand-yellow focus:outline-none"
                    >
                      <option value="خریدار تاییدشده">خریدار محصول</option>
                      <option value="نصاب حرفه‌ای">نصاب و تکنسین</option>
                    </select>
                    <textarea
                      rows={3}
                      required
                      value={revText}
                      onChange={(e) => setRevText(e.target.value)}
                      placeholder="تجربه خود از کیفیت تصویر، دید در شب و نصب این محصول را بنویسید..."
                      className="w-full rounded-xl border border-brand-mist bg-brand-light px-3.5 py-2.5 text-xs focus:border-brand-yellow focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full cursor-pointer rounded-xl bg-brand-graphite py-2.5 text-xs font-bold text-brand-yellow transition hover:bg-brand-surface"
                    >
                      ارسال دیدگاه
                    </button>
                  </form>
                </div>

                <div className="space-y-4 lg:col-span-8">
                  {allReviews.map((rev) => {
                    const isUserAdded = rev.id.startsWith("user-rev-");
                    return (
                      <article
                        key={rev.id}
                        className={cn(
                          "rounded-2xl border bg-brand-light/70 p-5",
                          isUserAdded ? "border-brand-yellow" : "border-brand-mist",
                        )}
                      >
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-extrabold text-brand-graphite">{rev.name}</span>
                            <span
                              className={cn(
                                "rounded px-2 py-0.5 text-[10px] font-bold",
                                rev.role === "نصاب حرفه‌ای"
                                  ? "bg-brand-graphite text-brand-yellow"
                                  : "bg-emerald-100 text-emerald-800",
                              )}
                            >
                              {rev.role}
                            </span>
                          </div>
                          <div className="flex items-center gap-0.5 text-amber-400">
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs leading-6 text-brand-graphite sm:text-sm">{rev.text}</p>
                        {rev.pros && rev.pros.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                            {rev.pros.map((pro) => (
                              <span
                                key={pro}
                                className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-emerald-700"
                              >
                                + {pro}
                              </span>
                            ))}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TECHNICAL Q&A */}
          {activeTab === "qa" && (
            <div id="tab-qa" className="space-y-6 p-5 sm:p-8">
              <div className="space-y-3">
                {profile.qaItems.map((item) => {
                  const open = openQaId === item.id;
                  return (
                    <div key={item.id} className="overflow-hidden rounded-xl border border-brand-mist">
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpenQaId(open ? null : item.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 bg-brand-light p-4 text-right text-xs font-extrabold text-brand-graphite sm:text-sm"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={cn("h-4 w-4 shrink-0 text-brand-steel transition-transform", open && "rotate-180")}
                        />
                      </button>
                      {open && (
                        <div className="border-t border-brand-mist bg-white p-4 text-xs leading-6 text-brand-steel sm:text-sm">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={handleQuestionSubmit}
                className="flex flex-col gap-3 rounded-2xl border border-brand-mist bg-brand-light p-5 sm:flex-row"
              >
                <input
                  type="text"
                  required
                  value={qaInput}
                  onChange={(e) => setQaInput(e.target.value)}
                  placeholder="سوال فنی خود را درباره این محصول بپرسید..."
                  className="flex-1 rounded-xl border border-brand-mist bg-white px-4 py-2.5 text-xs focus:border-brand-yellow focus:outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-xl bg-brand-yellow px-6 py-2.5 text-xs font-extrabold text-brand-graphite transition hover:bg-brand-yellow-hover sm:text-sm"
                >
                  ثبت پرسش فنی
                </button>
              </form>
            </div>
          )}
        </section>

        {/* =========================================================
             5. RELATED PRODUCTS SECTION
        ========================================================== */}
        <section id="related-products" className="mt-10 scroll-mt-32">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <span className="text-xs font-bold text-brand-steel">پیشنهاد کارشناسان ایمن صنعت</span>
              <h2 className="mt-1 text-xl font-black text-brand-graphite sm:text-2xl">محصولات مشابه و جایگزین</h2>
            </div>
            <Link
              to={ROUTES.products}
              className="text-xs font-bold text-brand-graphite transition hover:text-brand-yellow-hover"
            >
              مشاهده همه محصولات
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} dense />
            ))}
          </div>
        </section>

        {/* =========================================================
             6. EXPERT CONSULTATION BANNER
        ========================================================== */}
        <section
          id="consultation"
          className="mt-12 scroll-mt-32 rounded-2xl border-r-4 border-brand-yellow bg-brand-graphite p-6 shadow-industrial sm:p-9"
        >
          <div className="mb-5 max-w-2xl">
            <h2 className="text-lg font-black text-white sm:text-2xl">
              مطمئن نیستید این مدل با دستگاه ضبط یا محیط شما سازگار است؟
            </h2>
            <p className="mt-1.5 text-xs text-gray-300 sm:text-sm">
              شماره تماس خود را ثبت کنید تا مهندسان فنی ایمن صنعت در کمتر از ۱۵ دقیقه رایگان راهنمایی‌تان کنند.
            </p>
          </div>
          <form
            onSubmit={(e) =>
              handleConsultForm(e, bannerName, bannerPhone, () => {
                setBannerName("");
                setBannerPhone("");
              })
            }
            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            <input
              type="text"
              required
              value={bannerName}
              onChange={(e) => setBannerName(e.target.value)}
              placeholder="نام و نام خانوادگی"
              className="rounded-xl border border-white/15 bg-brand-surface px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:border-brand-yellow focus:outline-none"
            />
            <input
              type="tel"
              required
              dir="ltr"
              value={bannerPhone}
              onChange={(e) => setBannerPhone(e.target.value)}
              placeholder="شماره تماس (۰۹۱۲...)"
              className="rounded-xl border border-white/15 bg-brand-surface px-4 py-3 text-right text-sm text-white placeholder:text-gray-400 focus:border-brand-yellow focus:outline-none"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-brand-yellow px-6 py-3 text-sm font-extrabold text-brand-graphite transition hover:bg-brand-yellow-hover"
            >
              ثبت درخواست مشاوره رایگان
            </button>
          </form>
        </section>
      </div>

      {/* =========================================================
           MODALS: IMAGE ZOOM & EXPERT CONSULTATION
      ========================================================== */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="بزرگ‌نمایی تصویر محصول"
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl bg-white p-3 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="بستن"
              className="absolute -top-3 -left-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-brand-yellow font-black text-brand-graphite shadow-lg"
            >
              <X className="h-5 w-5" />
            </button>
            <Img
              src={activeImage.src}
              alt={activeImage.alt}
              eager
              fallbackText={product.form}
              className="max-h-[75vh] w-full rounded-xl bg-brand-light object-contain"
            />
          </div>
        </div>
      )}

      {consultOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="مشاوره رایگان خرید محصول"
          onClick={() => setConsultOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-brand-mist bg-white p-6 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="text-base font-black text-brand-graphite">
                مشاوره رایگان خرید {product.id === "prod-hik-4mp" ? "DS-2CD2T47G2-L" : product.form}
              </h3>
              <button
                type="button"
                onClick={() => setConsultOpen(false)}
                aria-label="بستن"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-brand-light text-brand-graphite"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mb-4 text-xs leading-6 text-brand-steel">
              شماره تماس خود را وارد کنید تا کارشناسان فنی ایمن صنعت درباره انتخاب لنز، سازگاری با دستگاه ضبط و هزینه
              نصب با شما تماس بگیرند.
            </p>
            <form
              onSubmit={(e) =>
                handleConsultForm(e, modalName, modalPhone, () => {
                  setModalName("");
                  setModalPhone("");
                  setConsultOpen(false);
                })
              }
              className="space-y-3"
            >
              <input
                type="text"
                required
                value={modalName}
                onChange={(e) => setModalName(e.target.value)}
                placeholder="نام و نام خانوادگی"
                className="w-full rounded-xl border border-brand-mist bg-brand-light px-4 py-2.5 text-sm focus:border-brand-yellow focus:outline-none"
              />
              <input
                type="tel"
                required
                dir="ltr"
                value={modalPhone}
                onChange={(e) => setModalPhone(e.target.value)}
                placeholder="شماره تماس (۰۹۱۲...)"
                className="w-full rounded-xl border border-brand-mist bg-brand-light px-4 py-2.5 text-right text-sm focus:border-brand-yellow focus:outline-none"
              />
              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-brand-yellow py-3 text-sm font-extrabold text-brand-graphite transition hover:bg-brand-yellow-hover"
              >
                ثبت درخواست تماس
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
