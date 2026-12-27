import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion as M } from 'framer-motion';
import {
  ArrowLeft,
  Car,
  Check,
  CheckCircle,
  CheckCircle2,
  ChevronLeft,
  Clock,
  FileText,
  Heart,
  Info,
  Layers,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trash2,
  Truck,
  Wrench,
  X,
} from 'lucide-react';
import ApexHeader, { ApexLogo } from '@/components/ApexHeader';
import { APP_ID, createEntity } from '@/api/joorchin';
import { image } from '@/lib/images';
import {
  APEX_EASE,
  APEX_SPRING,
  allStoreItems,
  formatPrice,
  toPersianDigits,
} from '@/data/apexData';
import '@/styles/apex.css';

const CART_STORAGE_KEY = 'apex_motor_cart_v1';
const WISHLIST_STORAGE_KEY = 'apex_motor_wishlist_v1';

// Products.jsx uses string ids p-01..p-09; resolve them cleanly so every link works
const SHOP_PRODUCT_MAP = {
  'p-01': {
    id: 'p-01',
    title: 'فرمان اسپرت D-Cut کربن خشک با نمایشگر LED شیفت‌لایت',
    brand: 'APEX CARBON',
    category: 'فرمان و شیفتر',
    badge: 'جدید',
    price: 48500000,
    originalPrice: 54000000,
    rating: 4.9,
    reviews: 42,
    finish: 'کربن خشک ۲×۲ + چرم آلکانترا',
    compatibility: 'BMW M-Series / Porsche',
    shortSpec: 'نمایشگر LED شیفت‌لایت | نصب فابریک سوکت‌به‌سوکت | ضمانت ۲ ساله',
    specs: [
      'نمایشگر OLED مرکزی برای نمایش دور موتور، سرعت و دمای آب',
      'نوار LED شیفت‌لایت هوشمند متصل به پورت OBD2 بی‌سیم',
      'گریپ ارگونومیک با روکش آلکانترا و دوخت نارنجی الکتریک',
      'تریم بالایی و پایینی از فیبرکربن خشک واقعی اتوکلاو',
    ],
    imageKey: 'steeringWheel',
  },
  'p-02': {
    id: 'p-02',
    title: 'صندلی باکت اسپرت پوسته کربن و چرم ناپا طبیعی',
    brand: 'RECARO',
    category: 'صندلی اسپرت',
    badge: 'پرفروش',
    price: 128000000,
    originalPrice: null,
    rating: 5.0,
    reviews: 19,
    finish: 'چرم ناپا طبیعی + پوسته فیبرکربن',
    compatibility: 'Universal Performance',
    shortSpec: 'پوسته عقب کربن خشک | نگه‌داری جانبی مسابقه‌ای',
    specs: [
      'کاهش وزن محسوس نسبت به صندلی‌های برقی فابریک',
      'چرم طبیعی ناپا با دوخت کنتراست مقاوم در برابر سایش',
      'ساختار فیبرکربن خشک با تأییدیه ایمنی استاندارد',
      'عرضه با ریل اختصاصی نصب تخصصی',
    ],
    imageKey: 'sportSeats',
  },
  'p-03': {
    id: 'p-03',
    title: 'کیت نورپردازی محیطی ۶۴ رنگ هوشمند فیبرنوری کامل',
    brand: 'APEX MOTOR',
    category: 'نورپردازی محیطی',
    badge: 'جدید',
    price: 16900000,
    originalPrice: 19500000,
    rating: 4.8,
    reviews: 86,
    finish: 'فیبرنوری LED یکنواخت بدون نقطه',
    compatibility: 'Mercedes-Benz / Audi / BMW',
    shortSpec: '۱۸ نقطه نوری کامل | نصب فابریک | کنترل از طریق اپلیکیشن',
    specs: [
      'شامل ۴ رودری، خط داشبورد، پا رکابی و نور فضای پا',
      'کنترل مستقل شدت روشنایی از طریق اپلیکیشن و کلید فابریک',
      'پخش نور یکدست بدون داغ شدن یا خیرگی در رانندگی شبانه',
      'نصب کاملاً سوکت‌به‌سوکت بدون آسیب به سیم‌کشی اصلی',
    ],
    imageKey: 'doorAmbient',
  },
  'p-04': {
    id: 'p-04',
    title: 'ست کامل تریم کنسول میانی و داشبورد کربن ۲×۲ اتوکلاو',
    brand: 'APEX CARBON',
    category: 'تریم فیبرکربن',
    badge: 'ویژه',
    price: 34200000,
    originalPrice: null,
    rating: 4.7,
    reviews: 31,
    finish: 'کربن خشک ۲×۲ با پوشش ضد UV',
    compatibility: 'Porsche 911 / Taycan',
    shortSpec: 'قالب‌گیری لیزری CNC | نصب فابریک کلیپسی',
    specs: [
      'تولیدشده با قالب‌گیری CNC و اتوکلاو صنعتی',
      'پوشش کیلر ضد UV شفاف با مقاومت بالا در برابر خط و خش',
      'تحمل حرارت بالای کابین در تابستان بدون تغییر شکل',
      'نصب مستقیم بدون نیاز به چسبکاری یا تغییر قطعه اصلی',
    ],
    imageKey: 'carbonConsole',
  },
  'p-05': {
    id: 'p-05',
    title: 'کفپوش سه‌بعدی چرم لوزی لیزری به همراه باکس صندوق',
    brand: 'BRABUS STYLE',
    category: 'کفپوش و باکس',
    badge: 'پرفروش',
    price: 11400000,
    originalPrice: 13200000,
    rating: 4.6,
    reviews: 64,
    finish: 'چرم ناپا میکروفایبر + مغزی نارنجی',
    compatibility: 'SUV & Sedan Custom Fit',
    shortSpec: 'برش لیزری سه‌بعدی | ضدآب کامل و زیره ضدلغزش',
    specs: [
      'پوشش ۹۸ درصدی موکت کف خودرو با لبه‌های بلند ضدنفوذ',
      'پد پاشنه مقاوم زیر پای راننده با طراحی ضدسایش',
      'همراه با باکس نظم‌دهنده صندوق هماهنگ',
      'بدون بو، قابل شستشو و نصب سریع در کمتر از ۱۰ دقیقه',
    ],
    imageKey: 'floorMats',
  },
  'p-06': {
    id: 'p-06',
    title: 'نمایشگر OLED تلمتری OBD-II به همراه هولدر مگنتی CNC',
    brand: 'APEX MOTOR',
    category: 'گجت کاکپیت',
    badge: 'جدید',
    price: 14800000,
    originalPrice: null,
    rating: 4.9,
    reviews: 53,
    finish: 'آلومینیوم CNC آنودایز شده',
    compatibility: 'All OBD-II Vehicles',
    shortSpec: 'دیتای زنده خودرو | هولدر مگنتی قوی | نصب فابریک',
    specs: [
      'نمایش هم‌زمان بوست توربو، ولتاژ باتری و دمای روغن',
      'اتصال بی‌سیم سریع و پایدار به پورت OBD-II خودرو',
      'بدنه ماشین‌کاری شده از آلومینیوم CNC مات ضدخش',
      'نورپردازی نارنجی هماهنگ با اتمسفر کابین در شب',
    ],
    imageKey: 'magsafeHud',
  },
  'p-07': {
    id: 'p-07',
    title: 'پدال شیفتر مگنتی پشت فرمان کربن فورج‌شده (Forged)',
    brand: 'SPARCO',
    category: 'فرمان و شیفتر',
    badge: 'پرفروش',
    price: 18500000,
    originalPrice: 21000000,
    rating: 4.8,
    reviews: 27,
    finish: 'کربن فورج‌شده + آلومینیوم آنودایز',
    compatibility: 'BMW F/G Series',
    shortSpec: 'مکانیزم مگنتی کلیک‌دار | نصب فابریک',
    specs: [
      'صدای کلیک دقیق و برگشت آنی در تعویض دنده معکوس',
      'ساخته‌شده از کربن فورج‌شده سبک با الگوی منحصربه‌فرد',
      'پایه‌های آلومینیومی آنودایز شده مقاوم در برابر لرزش',
      'نصب مستقیم بدون نیاز به تغییر در سیم‌کشی فرمان',
    ],
    imageKey: 'paddlesPedals',
  },
  'p-08': {
    id: 'p-08',
    title: 'کوسن و روکش ارگونومیک آلکانترا ایتالیایی با دوخت نارنجی',
    brand: 'SPARCO',
    category: 'صندلی اسپرت',
    badge: 'جدید',
    price: 22900000,
    originalPrice: null,
    rating: 4.5,
    reviews: 15,
    finish: 'آلکانترا ایتالیایی اصل',
    compatibility: 'Universal Sport Seats',
    shortSpec: 'ضدتعریق و تنفس‌پذیر | دوخت کنتراست نارنجی',
    specs: [
      'آلکانترا اصل ایتالیایی مقاوم در برابر پرز شدن و آفتاب',
      'پشتیبانی ارگونومیک از گودی کمر و گردن در سفرهای طولانی',
      'دوخت دوبل نارنجی الکتریک هماهنگ با تریم اسپرت کابین',
      'نصب سریع با بندهای الاستیک مخفی پشت صندلی',
    ],
    imageKey: 'cockpitHotspot',
  },
  'p-09': {
    id: 'p-09',
    title: 'کیت رکاب نورانی LED با لوگو اختصاصی و سنسور درب',
    brand: 'BRABUS STYLE',
    category: 'نورپردازی محیطی',
    badge: 'ویژه',
    price: 9800000,
    originalPrice: 11500000,
    rating: 4.7,
    reviews: 38,
    finish: 'آلومینیوم CNC + خط نوری LED',
    compatibility: 'Mercedes-Benz / Porsche',
    shortSpec: 'سنسور مغناطیسی بی‌سیم | استاندارد ضدآب IP67',
    specs: [
      'روشن‌شدن همزمان با باز شدن درب خودرو با انیمیشن نرم',
      'سنسور مغناطیسی بدون نیاز به سیم‌کشی پیچیده به بدنه',
      'مقاوم در برابر آب، گل و ضربه کفش در استفاده روزمره',
      'طراحی باریک و دقیق بدون گیر کردن به لبه درب',
    ],
    imageKey: 'cabinBuild',
  },
};

// Smart secondary gallery thumbnails per category using only declared asset keys
const CATEGORY_GALLERY = {
  'بدنه و کربن': ['prodSpoiler', 'prodTaillight', 'carbonConsole', 'heroCar'],
  'اگزوز و موتور': ['prodExhaust', 'prodIntake', 'heroCar', 'cabinBuild'],
  'رینگ و تایر': ['prodWheel', 'prodBrake', 'heroCar', 'cabinBuild'],
  'سیستم ترمز': ['prodBrake', 'prodCoilover', 'prodWheel', 'heroCar'],
  'کابین اسپرت': ['prodSteer', 'steeringWheel', 'cockpitHotspot', 'doorAmbient'],
  'فرمان و کنترل': ['steeringWheel', 'paddlesPedals', 'gearShifter', 'cockpitHotspot'],
  'فرمان و شیفتر': ['steeringWheel', 'paddlesPedals', 'gearShifter', 'carbonConsole'],
  'صندلی و چرم': ['sportSeats', 'cockpitHotspot', 'cabinBuild', 'materialSwatches'],
  'صندلی اسپرت': ['sportSeats', 'cockpitHotspot', 'cabinBuild', 'materialSwatches'],
  'تریم کربن': ['carbonConsole', 'materialSwatches', 'gearShifter', 'cockpitHotspot'],
  'تریم فیبرکربن': ['carbonConsole', 'materialSwatches', 'gearShifter', 'cockpitHotspot'],
  'نورپردازی کابین': ['doorAmbient', 'cockpitHotspot', 'cabinBuild', 'carbonConsole'],
  'نورپردازی محیطی': ['doorAmbient', 'cockpitHotspot', 'cabinBuild', 'carbonConsole'],
  'کفپوش و نظم‌دهنده': ['floorMats', 'trunkOrganizer', 'cabinBuild', 'cockpitHotspot'],
  'کفپوش و باکس': ['floorMats', 'trunkOrganizer', 'cabinBuild', 'cockpitHotspot'],
  'گجت و مالتی‌مدیا': ['magsafeHud', 'cockpitHotspot', 'carbonConsole', 'doorAmbient'],
  'گجت کاکپیت': ['magsafeHud', 'cockpitHotspot', 'carbonConsole', 'doorAmbient'],
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function findProductById(id) {
  if (!id) return null;
  if (SHOP_PRODUCT_MAP[id]) return SHOP_PRODUCT_MAP[id];
  const exact = allStoreItems.find((item) => String(item.id) === String(id));
  if (exact) return exact;
  return null;
}

export default function ProductPage() {
  const { id } = useParams();
  const configured = Boolean(APP_ID);
  const toastSeqRef = useRef(0);

  const product = useMemo(() => findProductById(id), [id]);

  // Gallery images (primary first, followed by 3 unique curated angle/category images)
  const galleryKeys = useMemo(() => {
    if (!product) return [];
    const defaults = CATEGORY_GALLERY[product.category] || ['cockpitHotspot', 'carbonConsole', 'cabinBuild', 'heroCar'];
    const merged = [product.imageKey, ...defaults].filter(Boolean);
    return [...new Set(merged)].slice(0, 4);
  }, [product]);

  const [activeImageKey, setActiveImageKey] = useState(() => galleryKeys[0] || product?.imageKey);
  const [activeTab, setActiveTab] = useState('description'); // 'description' | 'specs' | 'install'

  // Synced Cart & Wishlist
  const [cart, setCart] = useState(() => {
    const saved = readStorage(CART_STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPending, setOrderPending] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [wishlistIds, setWishlistIds] = useState(() => {
    const saved = readStorage(WISHLIST_STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [toasts, setToasts] = useState([]);

  // Reset active image, tab, and scroll when route param changes
  useEffect(() => {
    if (product) {
      setActiveImageKey(product.imageKey);
      document.title = `${product.title} | اپکس موتور`;
    } else {
      document.title = 'محصول یافت نشد | اپکس موتور';
    }
    setActiveTab('description');
    document.documentElement.lang = 'fa';
    document.documentElement.dir = 'rtl';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [product]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* optional storage */
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      /* optional storage */
    }
  }, [wishlistIds]);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [cartOpen]);

  function showToast(message) {
    toastSeqRef.current += 1;
    const toastId = `toast-${toastSeqRef.current}`;
    setToasts((prev) => [...prev, { id: toastId, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toastId));
    }, 3800);
  }

  function addToCart(targetItem) {
    if (!targetItem) return;
    setCart((prev) => {
      const existing = prev.find((c) => String(c.id) === String(targetItem.id));
      if (existing) {
        return prev.map((c) =>
          String(c.id) === String(targetItem.id) ? { ...c, quantity: c.quantity + 1 } : c,
        );
      }
      return [...prev, { ...targetItem, quantity: 1 }];
    });
    showToast(`«${targetItem.title}» به سبد خرید اضافه شد.`);
  }

  function updateQuantity(productId, delta) {
    setCart((prev) =>
      prev
        .map((c) =>
          String(c.id) === String(productId) ? { ...c, quantity: c.quantity + delta } : c,
        )
        .filter((c) => c.quantity > 0),
    );
  }

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((c) => String(c.id) !== String(productId)));
  }

  function toggleWishlist(productId) {
    setWishlistIds((prev) => {
      const exists = prev.some((wid) => String(wid) === String(productId));
      if (exists) {
        showToast('محصول از لیست علاقه‌مندی‌ها حذف شد.');
        return prev.filter((wid) => String(wid) !== String(productId));
      }
      showToast('محصول به لیست علاقه‌مندی‌های شما اضافه شد.');
      return [...prev, productId];
    });
  }

  async function submitOrderRequest(event) {
    event.preventDefault();
    if (cart.length === 0) return;
    if (!configured) {
      setOrderError('ثبت نهایی سفارش پس از اتصال فروشگاه به جورچین فعال می‌شود.');
      return;
    }
    const form = event.currentTarget;
    const data = new FormData(form);
    const itemsSummary = cart
      .map((i) => `${i.title} × ${i.quantity} (${i.price * i.quantity} تومان)`)
      .join(' | ')
      .slice(0, 1950);

    setOrderError('');
    setOrderPending(true);
    try {
      await createEntity('orderrequest', {
        customerName: String(data.get('customerName') || '').trim(),
        phone: String(data.get('phone') || '').trim(),
        city: String(data.get('city') || '').trim(),
        itemsSummary,
        totalToman: subtotal,
        note: String(data.get('note') || '').trim(),
      });
      setCart([]);
      setCheckoutOpen(false);
      setCartOpen(false);
      form.reset();
      showToast('درخواست سفارش شما ثبت شد. تیم اپکس موتور برای هماهنگی نهایی با شما تماس می‌گیرد.');
    } catch (error) {
      setOrderError(error instanceof Error ? error.message : 'ثبت سفارش انجام نشد. لطفاً دوباره تلاش کنید.');
    } finally {
      setOrderPending(false);
    }
  }

  // Related products: prefer same category, exclude current product
  const relatedProducts = useMemo(() => {
    if (!product) return allStoreItems.slice(0, 3);
    const sameCat = allStoreItems.filter(
      (item) => item.category === product.category && String(item.id) !== String(product.id),
    );
    const others = allStoreItems.filter(
      (item) => item.category !== product.category && String(item.id) !== String(product.id),
    );
    return [...sameCat, ...others].slice(0, 3);
  }, [product]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemForCurrent = product
    ? cart.find((c) => String(c.id) === String(product.id))
    : null;
  const isWished = product
    ? wishlistIds.some((wid) => String(wid) === String(product.id))
    : false;

  const ratingValue = product?.rating ?? 4.9;
  const reviewCount = product?.reviews ?? 32;

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-app min-h-screen flex flex-col" dir="rtl">
        {/* SHARED STICKY GLASSMORPHIC HEADER */}
        <ApexHeader
          position="sticky"
          cartCount={totalItems}
          onCartClick={() => {
            setCheckoutOpen(false);
            setCartOpen(true);
          }}
        />

        {/* NOT FOUND STATE */}
        {!product ? (
          <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-graphite border apex-border-subtle flex items-center justify-center text-electric mb-5">
              <Info className="w-8 h-8" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white mb-3">
              محصول مورد نظر پیدا نشد
            </h1>
            <p className="text-sm apex-text-muted max-w-md mb-8">
              ممکن است آدرس محصول تغییر کرده باشد یا این قطعه از کاتالوگ حذف شده باشد.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/products"
                className="px-6 py-3 rounded-xl apex-btn-electric text-white text-sm font-bold"
              >
                مشاهده فروشگاه قطعات
              </Link>
              <Link
                to="/"
                className="px-6 py-3 rounded-xl apex-glass-chip text-white text-sm font-semibold"
              >
                بازگشت به صفحه اصلی
              </Link>
            </div>
          </main>
        ) : (
          <main className="flex-1">
            {/* PRODUCT DETAILS HERO */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
              {/* Breadcrumbs */}
              <nav className="flex flex-wrap items-center gap-2 text-xs apex-text-muted mb-8">
                <Link to="/" className="hover:text-white transition-colors">صفحه اصلی</Link>
                <ChevronLeft className="w-3.5 h-3.5 opacity-40" />
                <Link to="/products" className="hover:text-white transition-colors">فروشگاه</Link>
                <ChevronLeft className="w-3.5 h-3.5 opacity-40" />
                <Link
                  to={`/products?category=${encodeURIComponent(product.category)}`}
                  className="hover:text-white transition-colors"
                >
                  {product.category}
                </Link>
                <ChevronLeft className="w-3.5 h-3.5 opacity-40" />
                <span className="text-white/90 font-medium line-clamp-1">{product.title}</span>
              </nav>

              {/* Main 2-Column Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Product Gallery */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden border apex-border-subtle bg-graphite shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                    <AnimatePresence mode="wait">
                      <M.img
                        key={activeImageKey}
                        src={image(activeImageKey || product.imageKey)}
                        alt={product.title}
                        initial={{ opacity: 0.25, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.25 }}
                        transition={{ duration: 0.32, ease: APEX_EASE }}
                        className="w-full h-full object-cover object-center"
                      />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/45 via-transparent to-black/15 pointer-events-none" />

                    {product.badge && (
                      <span className="absolute top-5 right-5 px-4 py-1.5 rounded-full bg-electric text-white text-xs font-bold shadow-[0_8px_24px_rgba(255,77,0,0.45)]">
                        {product.badge}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="افزودن به علاقه‌مندی‌ها"
                      className={`absolute top-5 left-5 w-10 h-10 rounded-full backdrop-blur-md border flex items-center justify-center transition-all cursor-pointer ${
                        isWished
                          ? 'bg-electric border-electric text-white shadow-[0_0_20px_rgba(255,77,0,0.5)]'
                          : 'bg-obsidian/75 border-white/15 text-white/80 hover:text-white hover:border-electric/60'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isWished ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Thumbnails */}
                  <div className="grid grid-cols-4 gap-3 sm:gap-4">
                    {galleryKeys.map((key, idx) => {
                      const isActive = key === activeImageKey;
                      return (
                        <button
                          key={`${key}-${idx}`}
                          type="button"
                          onClick={() => setActiveImageKey(key)}
                          aria-label={`تصویر ${toPersianDigits(idx + 1)} ${product.title}`}
                          className={`relative aspect-square rounded-2xl overflow-hidden border bg-graphite transition-all cursor-pointer ${
                            isActive
                              ? 'border-electric ring-2 ring-electric/35'
                              : 'apex-border-subtle opacity-70 hover:opacity-100 hover:border-electric/50'
                          }`}
                        >
                          <img
                            src={image(key)}
                            alt={`${product.title} - نمای ${toPersianDigits(idx + 1)}`}
                            className="w-full h-full object-cover object-center"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Product Info */}
                <M.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: APEX_EASE }}
                  className="lg:col-span-6 flex flex-col"
                >
                  <div className="flex items-center gap-2 mb-2.5 text-sm">
                    <span className="text-electric font-bold tracking-wider uppercase">
                      {product.brand}
                    </span>
                    <span className="text-white/25">•</span>
                    <span className="apex-text-muted">{product.category}</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl font-black text-white leading-[1.28] mb-3">
                    {product.title}
                  </h1>

                  <p className="text-sm sm:text-base apex-text-muted mb-5 leading-relaxed">
                    {product.shortSpec}
                  </p>

                  {/* Rating & Finish Chip */}
                  <div className="flex flex-wrap items-center gap-4 mb-7">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 text-electric">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-4 h-4 fill-electric text-electric" />
                        ))}
                      </div>
                      <span className="text-sm font-bold text-white">
                        {toPersianDigits(ratingValue)}
                      </span>
                      <span className="text-xs apex-text-muted">
                        ({toPersianDigits(reviewCount)} نظر خریداران)
                      </span>
                    </div>

                    {product.finish && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg apex-glass-chip text-xs apex-text-ink">
                        <Layers className="w-3.5 h-3.5 text-electric" />
                        <span>متریال: {product.finish}</span>
                      </div>
                    )}
                  </div>

                  {/* Vehicle Compatibility Card */}
                  <div className="bg-graphite border apex-border-subtle rounded-3xl p-5 sm:p-6 mb-7">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-electric/15 border border-electric/30 flex items-center justify-center text-electric shrink-0 mt-0.5">
                        <Car className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-electric block mb-1">
                          سازگاری خودروها:
                        </span>
                        <span className="text-sm sm:text-base font-semibold text-white leading-relaxed">
                          {product.compatibility}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Key Technical Specs */}
                  <div className="space-y-3.5 mb-9">
                    <h2 className="text-sm font-bold apex-text-muted">
                      مشخصات فنی کلیدی
                    </h2>
                    <ul className="space-y-3">
                      {product.specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-3 text-sm apex-text-ink leading-relaxed">
                          <div className="mt-0.5 w-5 h-5 rounded-full border border-electric/80 bg-electric/10 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-electric stroke-[2.8]" />
                          </div>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price & Primary CTA */}
                  <div className="mt-auto border-t apex-border-subtle pt-7">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                      <div>
                        <span className="text-xs apex-text-muted block mb-1">قیمت نهایی</span>
                        {product.originalPrice && (
                          <div className="text-xs apex-text-muted line-through mb-0.5">
                            {formatPrice(product.originalPrice)}
                          </div>
                        )}
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl sm:text-4xl font-black text-white">
                            {toPersianDigits(Number(product.price).toLocaleString('en-US'))}
                          </span>
                          <span className="text-base apex-text-muted font-semibold">تومان</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        {cartItemForCurrent && (
                          <div className="flex items-center gap-2 bg-graphite border apex-border-subtle rounded-2xl p-1.5 h-14">
                            <button
                              type="button"
                              aria-label="افزایش تعداد"
                              onClick={() => updateQuantity(product.id, 1)}
                              className="w-9 h-9 rounded-xl hover:bg-white/10 text-white flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                            <span className="min-w-[24px] text-center text-sm font-bold text-white">
                              {toPersianDigits(cartItemForCurrent.quantity)}
                            </span>
                            <button
                              type="button"
                              aria-label="کاهش تعداد"
                              onClick={() => updateQuantity(product.id, -1)}
                              className="w-9 h-9 rounded-xl hover:bg-white/10 text-white flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                          </div>
                        )}

                        <M.button
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() => addToCart(product)}
                          className="apex-sheen flex-1 sm:flex-initial sm:min-w-[220px] h-14 px-7 bg-electric hover:bg-electric-light text-white rounded-2xl flex items-center justify-center gap-2.5 text-base font-bold transition-all shadow-[0_12px_32px_-8px_rgba(255,77,0,0.55)] cursor-pointer"
                        >
                          <ShoppingBag className="w-5 h-5" />
                          <span>{cartItemForCurrent ? 'افزودن یک عدد دیگر' : 'افزودن به سبد خرید'}</span>
                        </M.button>
                      </div>
                    </div>
                  </div>
                </M.div>
              </div>

              {/* Trust / Features Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-16 border-t border-b apex-border-subtle py-9">
                <div className="flex flex-col items-center text-center gap-2.5">
                  <div className="w-12 h-12 bg-white/[0.04] border apex-border-subtle rounded-2xl flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-electric" />
                  </div>
                  <span className="text-sm font-bold text-white">ضمانت اصالت</span>
                  <span className="text-xs apex-text-muted">تضمین بهترین کیفیت متریال</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2.5">
                  <div className="w-12 h-12 bg-white/[0.04] border apex-border-subtle rounded-2xl flex items-center justify-center">
                    <Truck className="w-6 h-6 text-electric" />
                  </div>
                  <span className="text-sm font-bold text-white">ارسال سریع</span>
                  <span className="text-xs apex-text-muted">تحویل اکسپرس در سراسر کشور</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2.5">
                  <div className="w-12 h-12 bg-white/[0.04] border apex-border-subtle rounded-2xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-electric" />
                  </div>
                  <span className="text-sm font-bold text-white">پشتیبانی ۲۴ ساعته</span>
                  <span className="text-xs apex-text-muted">پاسخگویی آنلاین و تلفنی</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2.5">
                  <div className="w-12 h-12 bg-white/[0.04] border apex-border-subtle rounded-2xl flex items-center justify-center">
                    <Star className="w-6 h-6 text-electric" />
                  </div>
                  <span className="text-sm font-bold text-white">۱۵۰۰+ مشتری راضی</span>
                  <span className="text-xs apex-text-muted">اعتماد علاقه‌مندان به جزئیات</span>
                </div>
              </div>
            </section>

            {/* FULL-WIDTH VIBE BANNER */}
            <section className="relative w-full h-[48vh] min-h-[340px] max-h-[520px] my-10 overflow-hidden group">
              <img
                src={image(product.imageKey)}
                alt={product.title}
                className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/20" />
              <div className="absolute inset-0 bg-gradient-to-l from-obsidian/90 via-obsidian/35 to-transparent" />
              <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12 sm:pb-16">
                <div className="max-w-xl">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-electric mb-3">
                    <span className="w-6 h-0.5 bg-electric rounded-full" />
                    مهندسی دقیق برای رانندگان سخت‌پسند
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-black text-white leading-[1.2] mb-4">
                    هر نقطه خودرو را
                    <br />
                    لمس و ارتقا دهید
                  </h2>
                  <p className="text-sm sm:text-base apex-text-muted leading-relaxed">
                    تمام قطعات اپکس موتور بر اساس استانداردهای فابریک کارخانه‌ای و متریال گرید مسابقه‌ای انتخاب می‌شوند تا زیبایی و عملکرد را همزمان تجربه کنید.
                  </p>
                </div>
              </div>
            </section>

            {/* INTERACTIVE PRODUCT TABS */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="flex border-b apex-border-subtle mb-10 overflow-x-auto no-scrollbar gap-2">
                {[
                  { id: 'description', label: 'توضیحات محصول', Icon: Info },
                  { id: 'specs', label: 'مشخصات فنی', Icon: FileText },
                  { id: 'install', label: 'راهنمای نصب', Icon: Wrench },
                ].map(({ id: tabId, label, Icon }) => {
                  const isActive = activeTab === tabId;
                  return (
                    <button
                      key={tabId}
                      type="button"
                      onClick={() => setActiveTab(tabId)}
                      className={`relative px-6 sm:px-8 py-4 text-sm font-bold flex items-center gap-2 shrink-0 transition-colors cursor-pointer ${
                        isActive ? 'text-electric' : 'apex-text-muted hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{label}</span>
                      {isActive && (
                        <M.span
                          layoutId="product-tab-underline"
                          transition={APEX_SPRING}
                          className="absolute bottom-0 inset-x-0 h-0.5 bg-electric rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-8">
                  <AnimatePresence mode="wait">
                    {activeTab === 'description' && (
                      <M.div
                        key="tab-description"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-5"
                      >
                        <h3 className="text-2xl font-black text-white">بررسی تخصصی</h3>
                        <p className="text-sm sm:text-base apex-text-muted leading-loose text-justify">
                          «{product.title}» از برند <strong className="text-white">{product.brand}</strong> با هدف ارتقای عملکرد، ارگونومی و ظاهر خودرو طراحی و تولید شده است. {product.shortSpec}.
                        </p>
                        <p className="text-sm sm:text-base apex-text-muted leading-loose text-justify">
                          استفاده از متریال درجه یک در کنار کنترل کیفیت دقیق در خط تولید باعث می‌شود این قطعه در شرایط حرارتی و فشارهای استفاده روزمره یا پیست، ثبات رنگ، استحکام و هماهنگی میلی‌متری خود را حفظ کند.
                        </p>
                        <p className="text-sm sm:text-base apex-text-muted leading-loose text-justify">
                          این محصول برای خودروهای سازگار ({product.compatibility}) ارائه می‌شود و تمام متعلقات اصلی مورد نیاز جهت نصب استاندارد همراه با بسته‌بندی ضدضربه اختصاصی اپکس موتور ارسال می‌گردد.
                        </p>
                      </M.div>
                    )}

                    {activeTab === 'specs' && (
                      <M.div
                        key="tab-specs"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-6"
                      >
                        <h3 className="text-2xl font-black text-white">جدول مشخصات فنی</h3>
                        <div className="bg-graphite border apex-border-subtle rounded-3xl overflow-hidden divide-y divide-white/[0.06]">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-6 py-4 text-sm">
                            <span className="apex-text-muted font-medium">برند سازنده</span>
                            <span className="sm:col-span-2 text-white font-bold">{product.brand}</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-6 py-4 text-sm">
                            <span className="apex-text-muted font-medium">دسته‌بندی</span>
                            <span className="sm:col-span-2 text-white font-semibold">{product.category}</span>
                          </div>
                          {product.finish && (
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-6 py-4 text-sm">
                              <span className="apex-text-muted font-medium">متریال و پرداخت</span>
                              <span className="sm:col-span-2 text-white font-semibold">{product.finish}</span>
                            </div>
                          )}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-6 py-4 text-sm">
                            <span className="apex-text-muted font-medium">خودروهای سازگار</span>
                            <span className="sm:col-span-2 text-white font-semibold">{product.compatibility}</span>
                          </div>
                          {product.specs.map((spec, idx) => (
                            <div key={spec} className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-6 py-4 text-sm">
                              <span className="apex-text-muted font-medium">
                                ویژگی فنی {toPersianDigits(idx + 1)}
                              </span>
                              <span className="sm:col-span-2 apex-text-ink flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                                <span>{spec}</span>
                              </span>
                            </div>
                          ))}
                        </div>
                      </M.div>
                    )}

                    {activeTab === 'install' && (
                      <M.div
                        key="tab-install"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-6"
                      >
                        <h3 className="text-2xl font-black text-white">راهنمای نصب و پشتیبانی</h3>
                        <div className="space-y-4">
                          {[
                            {
                              step: '۱',
                              title: 'بررسی تطابق و شماره شاسی',
                              desc: 'پیش از باز کردن قطعه فابریک، سازگاری قطعه با سال و تیپ خودرو را با کارشناسان اپکس موتور تأیید کنید.',
                            },
                            {
                              step: '۲',
                              title: 'نصب فابریک بدون آسیب به سیم‌کشی',
                              desc: 'تمامی اتصالات بر پایه استاندارد Plug & Play طراحی شده‌اند و نیازی به برشکاری یا تغییر مدار اصلی نیست.',
                            },
                            {
                              step: '۳',
                              title: 'امکان نصب حضوری در مرکز اپکس',
                              desc: 'در صورت تمایل می‌توانید از طریق بخش مشاوره تیونینگ برای نصب تخصصی توسط تکنسین‌های ما وقت رزرو کنید.',
                            },
                          ].map((row) => (
                            <div
                              key={row.step}
                              className="flex items-start gap-4 p-5 rounded-2xl bg-graphite border apex-border-subtle"
                            >
                              <span className="w-9 h-9 rounded-xl bg-electric/15 border border-electric/30 text-electric font-black text-sm flex items-center justify-center shrink-0">
                                {row.step}
                              </span>
                              <div>
                                <h4 className="text-base font-bold text-white mb-1">{row.title}</h4>
                                <p className="text-sm apex-text-muted leading-relaxed">{row.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </M.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Right Sticky Buying Tips Card */}
                <aside className="lg:col-span-4">
                  <div className="bg-graphite rounded-[2rem] p-7 sm:p-8 border apex-border-subtle lg:sticky lg:top-28">
                    <h4 className="text-lg font-bold text-white mb-5 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 bg-electric rounded-full" />
                      نکات مهم قبل از خرید
                    </h4>
                    <ul className="space-y-4 text-sm apex-text-muted leading-relaxed">
                      <li className="flex items-start gap-2.5">
                        <span className="text-electric mt-0.5 font-bold">•</span>
                        <span>نصب این قطعه نیازمند دقت فنی یا مراجعه به متخصص مجاز می‌باشد.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="text-electric mt-0.5 font-bold">•</span>
                        <span>سازگار با مدل‌های ذکر شده در بخش مشخصات و سازگاری خودروها.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="text-electric mt-0.5 font-bold">•</span>
                        <span>۷ روز مهلت تست و مرجوعی در صورت عدم تطابق با سفارش.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="text-electric mt-0.5 font-bold">•</span>
                        <span>ارسال در بسته‌بندی فوم‌گذاری‌شده مخصوص ضد ضربه با بیمه کامل.</span>
                      </li>
                    </ul>
                    <Link
                      to="/#vip-booking"
                      className="mt-7 w-full py-3 rounded-xl apex-glass-chip hover:bg-white/10 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>درخواست مشاوره رایگان</span>
                      <ArrowLeft className="w-4 h-4 text-electric" />
                    </Link>
                  </div>
                </aside>
              </div>
            </section>

            {/* RELATED PRODUCTS */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t apex-border-subtle">
              <div className="flex items-center justify-between gap-4 mb-10">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">محصولات پیشنهادی</h3>
                  <p className="text-xs sm:text-sm apex-text-muted mt-1">
                    قطعات هماهنگ و منتخب برای ارتقای کامل‌تر خودرو
                  </p>
                </div>
                <Link
                  to="/products"
                  className="text-electric hover:text-electric-light text-sm font-bold border-b border-electric pb-0.5 shrink-0 transition-colors"
                >
                  مشاهده همه
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {relatedProducts.map((item) => (
                  <article
                    key={item.id}
                    className="group bg-graphite border apex-border-subtle rounded-[2rem] overflow-hidden p-5 hover:border-electric/45 transition-all duration-300 flex flex-col"
                  >
                    <Link
                      to={`/product/${item.id}`}
                      className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-obsidian block"
                    >
                      <img
                        src={image(item.imageKey)}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                      />
                      <span className="absolute top-3.5 right-3.5 px-3 py-1 bg-obsidian/70 backdrop-blur-md border border-white/10 rounded-full text-[11px] font-medium apex-text-ink">
                        {item.category}
                      </span>
                    </Link>

                    <Link to={`/product/${item.id}`}>
                      <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-electric transition-colors mb-4 line-clamp-2 leading-snug">
                        {item.title}
                      </h4>
                    </Link>

                    <div className="flex items-center justify-between gap-3 mt-auto pt-4 border-t apex-border-hair">
                      <div>
                        <span className="text-[11px] apex-text-muted block">قیمت محصول</span>
                        <span className="text-lg font-black text-white">
                          {formatPrice(item.price)}
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label={`افزودن ${item.title} به سبد`}
                        onClick={() => addToCart(item)}
                        className="w-12 h-12 bg-white/[0.06] hover:bg-electric border apex-border-subtle hover:border-electric rounded-2xl flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      >
                        <Plus className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </main>
        )}

        {/* FOOTER */}
        <footer className="apex-footer py-10 mt-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs apex-text-muted">
            <div className="flex items-center gap-3">
              <ApexLogo />
              <div>
                <span className="text-sm font-black text-white block leading-none">اپکس موتور</span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-electric uppercase">
                  APEX MOTOR
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-electric" />
                ضمانت اصالت
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-electric" />
                پرداخت امن
              </span>
            </div>
            <p>© ۱۴۰۴ اپکس موتور (APEX MOTOR). تمامی حقوق محفوظ است.</p>
          </div>
        </footer>

        {/* RTL SLIDE-OUT CART DRAWER */}
        <AnimatePresence>
          {cartOpen && (
            <M.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
            />
          )}
        </AnimatePresence>
        <aside
          className={`fixed top-0 left-0 z-50 h-full w-full max-w-md bg-graphite border-r border-white/10 shadow-2xl transform transition-transform duration-300 ease-out flex flex-col ${
            cartOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between p-6 border-b apex-border-subtle">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-electric/15 border border-electric/30 flex items-center justify-center text-electric">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">سبد خرید شما</h3>
                <p className="text-xs apex-text-muted">{toPersianDigits(totalItems)} کالا در سبد</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              aria-label="بستن سبد خرید"
              className="p-2 rounded-xl apex-surface-soft apex-text-muted hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-2xl apex-glass-chip flex items-center justify-center apex-text-muted mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-white mb-1">سبد خرید شما خالی است</h4>
                <p className="text-xs apex-text-muted max-w-[220px]">
                  محصولات مورد نظر خود را به سبد اضافه کنید.
                </p>
              </div>
            ) : checkoutOpen ? (
              <form id="product-order-form" onSubmit={submitOrderRequest} className="space-y-3.5">
                <div className="text-xs text-electric font-bold mb-1">اطلاعات هماهنگی ارسال و فاکتور</div>
                <input
                  name="customerName"
                  type="text"
                  required
                  placeholder="نام و نام خانوادگی"
                  className="w-full bg-obsidian border border-white/10 focus:border-electric rounded-xl px-4 py-3 text-sm text-white placeholder-[#94A3B8] outline-none"
                />
                <input
                  name="phone"
                  type="tel"
                  required
                  dir="ltr"
                  placeholder="09xx xxx xxxx"
                  className="w-full bg-obsidian border border-white/10 focus:border-electric rounded-xl px-4 py-3 text-sm text-white placeholder-[#94A3B8] text-right outline-none"
                />
                <input
                  name="city"
                  type="text"
                  required
                  placeholder="شهر مقصد"
                  className="w-full bg-obsidian border border-white/10 focus:border-electric rounded-xl px-4 py-3 text-sm text-white placeholder-[#94A3B8] outline-none"
                />
                <textarea
                  name="note"
                  rows={3}
                  placeholder="مدل خودرو یا رنگ دوخت دلخواه (اختیاری)"
                  className="w-full bg-obsidian border border-white/10 focus:border-electric rounded-xl px-4 py-3 text-sm text-white placeholder-[#94A3B8] outline-none resize-none"
                />
                {!configured && (
                  <p className="text-xs text-electric">
                    حالت پیش‌نمایش مستقل: برای ثبت واقعی سفارش، این پروژه را به جورچین متصل کنید.
                  </p>
                )}
                {orderError && <p className="text-xs text-red-400">{orderError}</p>}
              </form>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3.5 p-3.5 rounded-2xl bg-obsidian/70 border apex-border-hair"
                >
                  <img
                    src={image(item.imageKey)}
                    alt={item.title}
                    className="w-20 h-20 rounded-xl object-cover shrink-0 bg-graphite"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.id}`}
                        onClick={() => setCartOpen(false)}
                        className="text-sm font-bold text-white hover:text-electric leading-snug line-clamp-2 transition-colors"
                      >
                        {item.title}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="حذف"
                        className="apex-text-muted hover:text-red-400 p-1 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-3">
                      <span className="text-sm font-black text-electric">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                      <div className="flex items-center gap-1.5 bg-graphite rounded-lg border apex-border-subtle p-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 rounded-md hover:bg-white/10 text-white flex items-center justify-center text-sm font-bold cursor-pointer"
                        >
                          +
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-white">
                          {toPersianDigits(item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 rounded-md hover:bg-white/10 text-white flex items-center justify-center text-sm font-bold cursor-pointer"
                        >
                          -
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-6 border-t apex-border-subtle bg-obsidian/60 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="apex-text-muted">جمع کل سفارش:</span>
              <span className="text-xl font-black text-white">{formatPrice(subtotal)}</span>
            </div>
            {checkoutOpen ? (
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutOpen(false);
                    setOrderError('');
                  }}
                  className="col-span-1 py-3.5 rounded-xl apex-glass-chip text-white text-xs font-semibold cursor-pointer"
                >
                  بازگشت
                </button>
                <button
                  type="submit"
                  form="product-order-form"
                  disabled={orderPending || !configured}
                  className="col-span-2 py-3.5 rounded-xl apex-btn-electric text-white font-bold text-sm disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  {orderPending ? 'در حال ثبت...' : 'ثبت درخواست سفارش'}
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                <Link
                  to="/payment-flow"
                  onClick={() => setCartOpen(false)}
                  className={`w-full py-4 rounded-xl apex-btn-electric text-white font-bold text-sm shadow-[0_0_25px_rgba(255,77,0,0.35)] hover:shadow-[0_0_35px_rgba(255,77,0,0.6)] transition-all flex items-center justify-center ${
                    cart.length === 0 ? 'pointer-events-none opacity-40' : ''
                  }`}
                >
                  تکمیل خرید و پرداخت
                </Link>
                <button
                  type="button"
                  disabled={cart.length === 0}
                  onClick={() => setCheckoutOpen(true)}
                  className="w-full py-2.5 rounded-xl apex-glass-chip text-white/85 hover:text-white text-xs font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  ثبت سریع درخواست سفارش
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* TOAST NOTIFICATIONS */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm pointer-events-none">
          <AnimatePresence>
            {toasts.map((t) => (
              <M.div
                key={t.id}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                transition={APEX_SPRING}
                className="pointer-events-auto flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-graphite-light/95 backdrop-blur-xl border border-electric/40 text-white text-sm shadow-[0_10px_35px_rgba(0,0,0,0.6)]"
              >
                <div className="w-8 h-8 rounded-xl bg-electric/15 text-electric flex items-center justify-center shrink-0">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <span className="leading-relaxed">{t.message}</span>
              </M.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
