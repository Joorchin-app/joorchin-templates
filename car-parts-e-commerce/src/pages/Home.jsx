import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  MotionConfig,
  motion as M,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  CountUpPersian,
  MagneticButton,
  ScrollDepthPanel,
  ScrollParallaxImage,
  ScrollParallaxOffset,
  ScrollProgressBar,
} from '@/components/ApexMotion';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  BookOpen,
  Box,
  CalendarCheck,
  Car,
  Check,
  CheckCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Eye,
  Flame,
  Headphones,
  Heart,
  Layers,
  Lock,
  Menu,
  PackageSearch,
  Plus,
  RotateCcw,
  ScanLine,
  Search,
  SearchX,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  Star,
  Trash2,
  Truck,
  Wrench,
  X,
} from 'lucide-react';
import { APP_ID, createEntity } from '@/api/joorchin';
import { image } from '@/lib/images';
import {
  APEX_EASE,
  APEX_SPRING,
  allStoreItems,
  buildsData,
  cockpitHotspots,
  faqItems,
  flashDealBundle,
  formatPrice,
  interiorBundles,
  interiorCategories,
  interiorProducts,
  journalArticles,
  materialsData,
  originalCategories,
  originalProducts,
  reviewsData,
  toPersianDigits,
  vehicleDatabase,
} from '@/data/apexData';
import '@/styles/apex.css';

const CART_STORAGE_KEY = 'apex_motor_cart_v1';
const WISHLIST_STORAGE_KEY = 'apex_motor_wishlist_v1';
const PARTNER_BRANDS = ['ALCANTARA', 'RECARO', 'SPARCO', 'MOMO', 'BREMBO', 'OHLINS', 'EVENTURI', 'DRYCARBON'];

// Duration each close-up hero clip stays active before crossfading (in ms)
const HERO_SLIDE_DURATION_MS = 5500;

// Drop matching MP4 clips in public/videos/ — poster images are declared in joorchin/assets.json
const HERO_VIDEO_SLIDES = [
  {
    id: 'steering-wheel',
    label: 'نمای نزدیک فرمان اسپرت فیبرکربن و آلکانترا',
    src: `${import.meta.env.BASE_URL}videos/hero-steering-wheel.mp4`,
    posterKey: 'steeringWheel',
  },
  {
    id: 'headlights',
    label: 'نمای نزدیک چراغ‌های جلو LED خودروی اسپرت',
    src: `${import.meta.env.BASE_URL}videos/hero-headlights.mp4`,
    posterKey: 'heroCar',
  },
  {
    id: 'wheel-rim',
    label: 'نمای نزدیک رینگ فورج‌شده اسپرت',
    src: `${import.meta.env.BASE_URL}videos/hero-wheel-rim.mp4`,
    posterKey: 'prodWheel',
  },
];

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function ApexLogo() {
  return (
    <div className="w-10 h-10 rounded-xl flex items-center justify-center apex-btn-electric shadow-[0_0_20px_rgba(255,77,0,0.4)] group-hover:shadow-[0_0_28px_rgba(255,77,0,0.65)] transition-all duration-300 shrink-0">
      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 22 19 17 19 12 10 7 19 2 19 12 2" />
        <line x1="9" y1="19" x2="15" y2="19" />
      </svg>
    </div>
  );
}

export default function Home() {
  const configured = Boolean(APP_ID);
  const location = useLocation();

  // Original catalog state
  const [activeCategory, setActiveCategory] = useState('همه');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef(null);
  const toastSeqRef = useRef(0);
  const heroSectionRef = useRef(null);
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothHeroScroll = useSpring(heroScrollProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.45,
    restDelta: 0.001,
  });
  const heroBgY = useTransform(smoothHeroScroll, [0, 1], ['0%', '22%']);
  const heroBgScale = useTransform(smoothHeroScroll, [0, 1], [1.05, 1.16]);
  const heroCopyY = useTransform(smoothHeroScroll, [0, 1], ['0%', '14%']);
  const heroCopyOpacity = useTransform(smoothHeroScroll, [0, 0.85], [1, 0.2]);

  // Shared Cart & Wishlist state
  const [cart, setCart] = useState(() => {
    const saved = readStorage(CART_STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistIds, setWishlistIds] = useState(() => {
    const saved = readStorage(WISHLIST_STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });

  // Modals & Toasts
  const [quickViewId, setQuickViewId] = useState(null);
  const [activeArticleId, setActiveArticleId] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Vehicle Fitment Finder state
  const [finderBrand, setFinderBrand] = useState('');
  const [finderModel, setFinderModel] = useState('');
  const [finderYear, setFinderYear] = useState('');
  const [appliedBrand, setAppliedBrand] = useState('');
  const [appliedModel, setAppliedModel] = useState('');
  const [appliedYear, setAppliedYear] = useState('');

  // Interior Catalog state
  const [interiorCat, setInteriorCat] = useState(() => {
    const catParam = new URLSearchParams(location.search).get('cat');
    return catParam && interiorCategories.includes(catParam) ? catParam : 'همه';
  });
  const [interiorSort, setInteriorSort] = useState('featured');
  const [wishlistOnly, setWishlistOnly] = useState(false);

  // Interactive sections state
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [dealSeconds, setDealSeconds] = useState(8 * 3600 + 42 * 60 + 19);
  const [hotspotIdx, setHotspotIdx] = useState(0);
  const [materialIdx, setMaterialIdx] = useState(0);
  const [buildBrand, setBuildBrand] = useState('همه');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Joorchin real form submission states
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPending, setOrderPending] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [vipCar, setVipCar] = useState('');
  const [vipPhone, setVipPhone] = useState('');
  const [vipPending, setVipPending] = useState(false);
  const [vipStatus, setVipStatus] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsPending, setNewsPending] = useState(false);

  useEffect(() => {
    document.documentElement.lang = 'fa';
    document.documentElement.dir = 'rtl';
    document.title = 'اپکس موتور | فروشگاه تخصصی قطعات پرفورمنس و اکسسوری‌های داخلی خودرو';
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  }, [location.hash]);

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
    const heroTimer = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % HERO_VIDEO_SLIDES.length);
    }, HERO_SLIDE_DURATION_MS);
    return () => window.clearInterval(heroTimer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setDealSeconds((prev) => (prev > 0 ? prev - 1 : 12 * 3600));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (cartOpen || quickViewId !== null || activeArticleId !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [cartOpen, quickViewId, activeArticleId]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  function showToast(message) {
    toastSeqRef.current += 1;
    const id = `toast-${toastSeqRef.current}`;
    setToasts((prev) => [...prev, { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }

  function findItem(id) {
    return allStoreItems.find((item) => item.id === id);
  }

  function addToCart(productId) {
    const item = findItem(productId);
    if (!item) return;
    setCart((prev) => {
      const existing = prev.find((c) => c.id === productId);
      if (existing) {
        return prev.map((c) => (c.id === productId ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    showToast(`«${item.title}» به سبد خرید اضافه شد.`);
  }

  function updateQuantity(productId, delta) {
    setCart((prev) =>
      prev
        .map((c) => (c.id === productId ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0),
    );
  }

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((c) => c.id !== productId));
  }

  function toggleWishlist(productId) {
    setWishlistIds((prev) => {
      if (prev.includes(productId)) {
        showToast('محصول از لیست علاقه‌مندی‌ها حذف شد.');
        return prev.filter((id) => id !== productId);
      }
      showToast('محصول به لیست علاقه‌مندی‌های شما اضافه شد.');
      return [...prev, productId];
    });
  }

  function filterByCategory(cat) {
    setActiveCategory(cat);
  }

  function resetOriginalFilters() {
    setActiveCategory('همه');
    setSearchQuery('');
  }

  function jumpToInteriorCategory(cat) {
    setInteriorCat(cat);
    setWishlistOnly(false);
    document.getElementById('interior-catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function applyVehicleFitment() {
    if (!finderBrand) {
      resetVehicleFitment();
      showToast('لطفاً ابتدا برند خودروی خود را انتخاب کنید.');
      return;
    }
    setAppliedBrand(finderBrand);
    setAppliedModel(finderModel);
    setAppliedYear(finderYear);
    setInteriorCat('همه');
    const matched = interiorProducts.filter((p) => p.fitmentBrands.includes(finderBrand)).length;
    document.getElementById('interior-catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`${toPersianDigits(matched)} قطعه داخلی سازگار با ${finderBrand} نمایش داده شد.`);
  }

  function resetVehicleFitment() {
    setFinderBrand('');
    setFinderModel('');
    setFinderYear('');
    setAppliedBrand('');
    setAppliedModel('');
    setAppliedYear('');
  }

  function resetInteriorFilters() {
    setInteriorCat('همه');
    setInteriorSort('featured');
    setWishlistOnly(false);
    resetVehicleFitment();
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

  async function handleVipBooking(event) {
    event.preventDefault();
    if (!vipCar.trim() || !vipPhone.trim()) return;
    if (!configured) {
      setVipStatus('درخواست مشاوره پس از اتصال این وب‌سایت به جورچین فعال می‌شود.');
      return;
    }
    setVipStatus('');
    setVipPending(true);
    try {
      await createEntity('consultationrequest', {
        carModel: vipCar.trim(),
        phone: vipPhone.trim(),
        requestType: 'مشاوره کابین و تریم داخلی',
        note: '',
      });
      showToast(`درخواست مشاوره برای «${vipCar.trim()}» ثبت شد. متخصص اپکس موتور با شما تماس می‌گیرد.`);
      setVipCar('');
      setVipPhone('');
    } catch (error) {
      setVipStatus(error instanceof Error ? error.message : 'ارسال درخواست ناموفق بود. لطفاً دوباره تلاش کنید.');
    } finally {
      setVipPending(false);
    }
  }

  async function handleNewsletter(event) {
    event.preventDefault();
    const email = newsletterEmail.trim();
    if (!email) return;
    if (!configured) {
      showToast('عضویت در باشگاه مشتریان پس از اتصال به جورچین فعال می‌شود.');
      return;
    }
    setNewsPending(true);
    try {
      await createEntity('newslettersubscriber', { email });
      setNewsletterEmail('');
      showToast('عضویت شما در باشگاه مشتریان اپکس موتور با موفقیت انجام شد.');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'ثبت ایمیل ناموفق بود. لطفاً دوباره تلاش کنید.');
    } finally {
      setNewsPending(false);
    }
  }

  // Computed lists
  const filteredOriginal = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return originalProducts.filter((p) => {
      const matchesCat = activeCategory === 'همه' || p.category === activeCategory;
      const matchesQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortSpec.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [activeCategory, searchQuery]);

  const filteredInterior = useMemo(() => {
    let list = interiorProducts.filter((p) => {
      const matchCat = interiorCat === 'همه' || p.category === interiorCat;
      const matchBrand = !appliedBrand || p.fitmentBrands.includes(appliedBrand);
      const matchWish = !wishlistOnly || wishlistIds.includes(p.id);
      return matchCat && matchBrand && matchWish;
    });
    if (interiorSort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (interiorSort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (interiorSort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    return list;
  }, [interiorCat, appliedBrand, wishlistOnly, wishlistIds, interiorSort]);

  const filteredBuilds = useMemo(
    () => buildsData.filter((b) => buildBrand === 'همه' || b.brand === buildBrand),
    [buildBrand],
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const pad2 = (n) => toPersianDigits(String(n).padStart(2, '0'));
  const dealH = pad2(Math.floor(dealSeconds / 3600));
  const dealM = pad2(Math.floor((dealSeconds % 3600) / 60));
  const dealS = pad2(dealSeconds % 60);

  const activeHotspot = cockpitHotspots[hotspotIdx];
  const activeMaterial = materialsData[materialIdx];
  const quickViewProduct = quickViewId !== null ? findItem(quickViewId) : null;
  const activeArticle = activeArticleId !== null ? journalArticles.find((a) => a.id === activeArticleId) : null;

  const badgeClass = (badge) => {
    if (badge === 'پرفروش') return 'bg-electric text-white';
    if (badge === 'ویژه') return 'bg-white text-obsidian';
    return 'bg-obsidian/80 text-electric border border-electric/40';
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="apex-app" dir="rtl">
      {/* 1. STICKY GLASSMORPHIC HEADER */}
      <header className="fixed top-0 inset-x-0 z-40 transition-all duration-300 bg-obsidian/75 backdrop-blur-xl border-b apex-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            <a href="#top" className="flex items-center gap-3 group shrink-0">
              <ApexLogo />
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight text-white leading-none">اپکس موتور</span>
                <span className="text-[10px] font-bold tracking-[0.22em] text-electric uppercase mt-1">APEX MOTOR</span>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-8 text-sm font-medium apex-text-muted">
              <a href="#catalog" onClick={() => filterByCategory('همه')} className="hover:text-white transition-colors relative py-2 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-electric hover:after:w-full after:transition-all">فروشگاه</a>
              <Link to="/categories" className="hover:text-white transition-colors relative py-2 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-electric hover:after:w-full after:transition-all">دسته‌بندی‌ها</Link>
              <a href="#catalog" onClick={() => filterByCategory('اگزوز و موتور')} className="hover:text-white transition-colors relative py-2 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-electric hover:after:w-full after:transition-all">قطعات پرفورمنس</a>
              <a href="#catalog" onClick={() => filterByCategory('رینگ و تایر')} className="hover:text-white transition-colors relative py-2 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-electric hover:after:w-full after:transition-all">رینگ و تایر</a>
              <a href="#catalog" onClick={() => filterByCategory('بدنه و کربن')} className="hover:text-white transition-colors relative py-2 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-electric hover:after:w-full after:transition-all">آیرودینامیک</a>
              <a href="#showcase" className="hover:text-white transition-colors relative py-2 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-electric hover:after:w-full after:transition-all">مشاوره تیونینگ</a>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <button type="button" onClick={() => setSearchOpen((v) => !v)} aria-label="جستجو" className="p-2.5 rounded-xl bg-graphite-light/80 border apex-border-subtle apex-text-muted hover:text-white hover:border-electric/50 transition-all">
                <Search className="w-5 h-5" />
              </button>

              <button type="button" onClick={() => { setCheckoutOpen(false); setCartOpen(true); }} aria-label="سبد خرید" className="relative flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-graphite-light/80 border apex-border-subtle text-white hover:border-electric/60 hover:shadow-[0_0_20px_rgba(255,77,0,0.2)] transition-all">
                <ShoppingBag className="w-5 h-5 text-electric" />
                <span className="hidden sm:inline text-sm font-semibold">سبد خرید</span>
                <M.span
                  key={totalItems}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  transition={APEX_SPRING}
                  className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-electric text-white text-xs font-bold flex items-center justify-center shadow-[0_0_12px_rgba(255,77,0,0.6)]"
                >
                  {toPersianDigits(totalItems)}
                </M.span>
              </button>

              <button type="button" onClick={() => setMobileMenuOpen((v) => !v)} aria-label="منو" className="lg:hidden p-2.5 rounded-xl bg-graphite-light/80 border apex-border-subtle apex-text-muted hover:text-white transition-all">
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {searchOpen && (
              <M.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: APEX_EASE }}
                className="overflow-hidden"
              >
                <div className="pb-4">
                  <div className="relative flex items-center">
                    <Search className="w-5 h-5 apex-text-muted absolute right-4 pointer-events-none" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="جستجوی قطعات، برندها (مثلاً: Akrapovic، رینگ BBS، برمبو، کربن...)"
                      className="w-full bg-graphite border border-white/10 focus:border-electric rounded-xl py-3 pr-12 pl-12 text-sm text-white placeholder-[#94A3B8] outline-none focus:shadow-[0_0_20px_rgba(255,77,0,0.18)] transition-all"
                    />
                    {searchQuery.trim() && (
                      <button type="button" onClick={() => setSearchQuery('')} aria-label="پاک کردن جستجو" className="absolute left-3 p-1.5 rounded-lg apex-text-muted hover:text-white apex-surface-soft">
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </M.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <M.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: APEX_EASE }}
              className="lg:hidden bg-graphite border-t apex-border-subtle overflow-hidden"
            >
              <div className="px-4 py-4 space-y-2">
                <a href="#catalog" onClick={() => { filterByCategory('همه'); setMobileMenuOpen(false); }} className="block px-4 py-3 rounded-xl text-sm font-medium apex-text-muted hover:text-white apex-surface-soft">فروشگاه</a>
                <Link to="/categories" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium apex-text-muted hover:text-white apex-surface-soft">دسته‌بندی‌ها</Link>
                <a href="#catalog" onClick={() => { filterByCategory('اگزوز و موتور'); setMobileMenuOpen(false); }} className="block px-4 py-3 rounded-xl text-sm font-medium apex-text-muted hover:text-white apex-surface-soft">قطعات پرفورمنس</a>
                <a href="#catalog" onClick={() => { filterByCategory('رینگ و تایر'); setMobileMenuOpen(false); }} className="block px-4 py-3 rounded-xl text-sm font-medium apex-text-muted hover:text-white apex-surface-soft">رینگ و تایر</a>
                <a href="#catalog" onClick={() => { filterByCategory('بدنه و کربن'); setMobileMenuOpen(false); }} className="block px-4 py-3 rounded-xl text-sm font-medium apex-text-muted hover:text-white apex-surface-soft">آیرودینامیک</a>
                <a href="#showcase" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium apex-text-muted hover:text-white apex-surface-soft">مشاوره تیونینگ</a>
              </div>
            </M.div>
          )}
        </AnimatePresence>
        <ScrollProgressBar />
      </header>

      {/* 2. CINEMATIC HERO SECTION — SEAMLESS AUTO-CROSSFADING VIDEO SLIDESHOW */}
      <section ref={heroSectionRef} id="top" className="relative min-h-[92vh] flex flex-col justify-between pt-28 pb-8 overflow-hidden">
        <M.div
          style={{ y: heroBgY, scale: heroBgScale }}
          className="absolute inset-0 z-0 overflow-hidden pointer-events-none will-change-transform"
        >
          {HERO_VIDEO_SLIDES.map((slide, index) => {
            const isActive = index === heroSlideIdx;
            const posterUrl = image(slide.posterKey);
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
                  isActive ? 'opacity-80 z-[1]' : 'opacity-0 z-0'
                }`}
              >
                {/* Poster fallback with subtle Ken Burns motion while clip loads or is not yet supplied */}
                <img
                  src={posterUrl}
                  alt={slide.label}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[5800ms] ease-out ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                />
                <video
                  src={slide.src}
                  poster={posterUrl}
                  aria-label={slide.label}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className={`relative w-full h-full object-cover object-center transition-transform duration-[5800ms] ease-out ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                />
              </div>
            );
          })}
          <div className="absolute inset-0 z-[2] apex-hero-fade-l" />
          <div className="absolute inset-0 z-[2] apex-hero-fade-t" />
          <div className="apex-ambient-orb z-[2] absolute -bottom-24 -right-24 w-96 h-96 bg-electric/20 rounded-full blur-[120px] pointer-events-none" />
        </M.div>

        <M.div
          style={{ y: heroCopyY, opacity: heroCopyOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-12"
        >
          <div className="max-w-2xl">
            <M.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: APEX_EASE }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full apex-glass-chip backdrop-blur-md mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-electric animate-pulse" />
              <span className="text-xs sm:text-sm font-medium apex-text-ink">کلکسیون ۲۰۲۵ قطعات پرفورمنس و کربن</span>
            </M.div>

            <M.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: APEX_EASE }}
              className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight text-white leading-[1.15] mb-6"
            >
              قدرت مطلق.
              <M.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28, ease: APEX_EASE }}
                className="block apex-text-electric-grad mt-2"
              >
                طراحی بی‌نقص.
              </M.span>
            </M.h1>

            <M.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: APEX_EASE }}
              className="text-base sm:text-lg apex-text-muted leading-relaxed mb-9 max-w-xl"
            >
              مرجع تخصصی تأمین قطعات افترمارکت لوکس، سیستم‌های اگزوز تیتانیومی، رینگ‌های فورج‌شده و کیت‌های آیرودینامیک فیبرکربن برای خودروهای اسپرت و پریمیوم.
            </M.p>

            <M.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.44, ease: APEX_EASE }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <a href="#catalog" className="apex-sheen inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl apex-btn-electric text-white font-bold text-sm sm:text-base shadow-[0_0_30px_rgba(255,77,0,0.4)] hover:shadow-[0_0_40px_rgba(255,77,0,0.65)] transition-shadow">
                  <span>مشاهده محصولات</span>
                  <ArrowLeft className="w-5 h-5" />
                </a>
              </MagneticButton>
              <a href="#showcase" className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl apex-glass-chip hover:bg-white/10 backdrop-blur-md text-white font-semibold text-sm sm:text-base transition-all">
                <Sliders className="w-5 h-5 text-electric" />
                <span>پکیج‌های تیونینگ</span>
              </a>
            </M.div>
          </div>
        </M.div>

        <M.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.52, ease: APEX_EASE }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-graphite/80 backdrop-blur-xl border apex-border-subtle">
            <div className="flex items-center gap-3.5 p-2">
              <div className="w-11 h-11 rounded-xl bg-electric/10 border border-electric/25 flex items-center justify-center text-electric shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-black text-white"><CountUpPersian target={150} prefix="+" suffix=" برند" /></div>
                <div className="text-xs apex-text-muted">تولیدکنندگان معتبر جهانی</div>
              </div>
            </div>
            <div className="flex items-center gap-3.5 p-2">
              <div className="w-11 h-11 rounded-xl bg-electric/10 border border-electric/25 flex items-center justify-center text-electric shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-black text-white">ارسال <CountUpPersian target={24} suffix=" ساعته" /></div>
                <div className="text-xs apex-text-muted">تحویل اکسپرس سراسر کشور</div>
              </div>
            </div>
            <div className="flex items-center gap-3.5 p-2">
              <div className="w-11 h-11 rounded-xl bg-electric/10 border border-electric/25 flex items-center justify-center text-electric shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-black text-white">ضمانت اصالت</div>
                <div className="text-xs apex-text-muted">تأییدیه رسمی و سریال معتبر</div>
              </div>
            </div>
            <div className="flex items-center gap-3.5 p-2">
              <div className="w-11 h-11 rounded-xl bg-electric/10 border border-electric/25 flex items-center justify-center text-electric shrink-0">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-black text-white">نصب تخصصی</div>
                <div className="text-xs apex-text-muted">در مرکز مهندسی اپکس موتور</div>
              </div>
            </div>
          </div>
        </M.div>
      </section>

      {/* 3. ORIGINAL CATEGORY FILTER & PRODUCT CATALOG */}
      <section id="catalog" className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-electric text-xs font-bold tracking-wider uppercase mb-2">
              <span className="w-6 h-0.5 bg-electric rounded-full" />
              <span>کاتالوگ محصولات پرفورمنس</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">تجهیزات برتر مهندسی خودرو</h2>
          </div>
          <p className="text-sm apex-text-muted max-w-md">
            تمامی قطعات با استاندارد مسابقه‌ای، تست‌شده روی داینو و آماده نصب بر روی خودروهای اروپایی و اسپرت انتخاب شده‌اند.
          </p>
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-4 mb-8">
          {originalCategories.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => filterByCategory(cat)}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors border ${
                  isActive
                    ? 'text-white border-electric shadow-[0_0_20px_rgba(255,77,0,0.4)]'
                    : 'bg-graphite apex-text-muted apex-border-subtle hover:text-white hover:border-white/20'
                }`}
              >
                {isActive && (
                  <M.span
                    layoutId="orig-cat-pill"
                    transition={APEX_SPRING}
                    className="absolute inset-0 rounded-xl bg-electric"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {searchQuery.trim() && (
          <div className="flex items-center justify-between bg-graphite border apex-border-subtle rounded-xl px-4 py-3 mb-6 text-sm">
            <span className="apex-text-muted">نتایج جستجو برای: <strong className="text-white">{searchQuery.trim()}</strong></span>
            <button type="button" onClick={() => setSearchQuery('')} className="text-electric hover:underline font-medium">پاک کردن فیلتر</button>
          </div>
        )}

        {filteredOriginal.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOriginal.map((product, idx) => (
              <M.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.045, 0.25), ease: APEX_EASE }}
                className="apex-sheen group bg-graphite rounded-2xl border apex-border-subtle overflow-hidden flex flex-col hover:-translate-y-1.5 hover:border-electric/50 hover:shadow-[0_12px_40px_rgba(255,77,0,0.12)] transition-all duration-300"
              >
                <div className="relative aspect-[16/11] overflow-hidden bg-obsidian cursor-pointer" onClick={() => setQuickViewId(product.id)}>
                  <img src={image(product.imageKey)} alt={product.title} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 apex-card-fade" />
                  <span className={`absolute top-3.5 right-3.5 px-3 py-1 rounded-lg text-xs font-bold ${badgeClass(product.badge)} backdrop-blur-md`}>{product.badge}</span>
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-lg bg-obsidian/75 backdrop-blur-md border border-white/10 text-[11px] font-bold tracking-wider apex-text-ink">{product.brand}</span>
                  <button type="button" onClick={(e) => { e.stopPropagation(); setQuickViewId(product.id); }} className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-obsidian/85 hover:bg-electric text-white text-xs font-semibold backdrop-blur-md border border-white/10 flex items-center gap-1.5 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all">
                    <Eye className="w-3.5 h-3.5" />
                    <span>مشاهده سریع</span>
                  </button>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-electric font-medium mb-1.5">{product.category}</div>
                    <h3 onClick={() => setQuickViewId(product.id)} className="text-base sm:text-lg font-bold text-white group-hover:text-electric transition-colors cursor-pointer leading-snug mb-2">{product.title}</h3>
                    <p className="text-xs apex-text-muted leading-relaxed mb-5">{product.shortSpec}</p>
                  </div>
                  <div className="pt-4 border-t apex-border-hair flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] apex-text-muted block">قیمت محصول</span>
                      <span className="text-base sm:text-lg font-black text-white">{formatPrice(product.price)}</span>
                    </div>
                    <button type="button" onClick={() => addToCart(product.id)} className="px-4 py-2.5 rounded-xl apex-glass-chip hover:bg-electric text-white text-xs sm:text-sm font-bold hover:border-electric hover:shadow-[0_0_20px_rgba(255,77,0,0.4)] flex items-center gap-1.5 transition-all shrink-0">
                      <Plus className="w-4 h-4" />
                      <span>افزودن به سبد</span>
                    </button>
                  </div>
                </div>
              </M.article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-graphite rounded-2xl border apex-border-subtle">
            <div className="w-16 h-16 mx-auto rounded-2xl apex-surface-soft flex items-center justify-center apex-text-muted mb-4">
              <SearchX className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">محصولی یافت نشد</h3>
            <p className="text-sm apex-text-muted mb-6">با عبارت یا دسته‌بندی دیگری جستجو کنید.</p>
            <button type="button" onClick={resetOriginalFilters} className="px-6 py-2.5 rounded-xl bg-electric text-white text-sm font-bold hover:bg-electric-light transition-all">
              نمایش همه محصولات
            </button>
          </div>
        )}
      </section>

      {/* EXT 1. SMART VEHICLE FITMENT FINDER */}
      <section id="vehicle-finder" className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollDepthPanel className="relative rounded-3xl bg-graphite border apex-border-subtle p-6 sm:p-8 overflow-hidden shadow-2xl">
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-electric/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
            <div>
              <div className="flex items-center gap-2 text-electric text-xs font-bold tracking-wider uppercase mb-2">
                <span className="w-6 h-0.5 bg-electric rounded-full" />
                <span>جستجوی هوشمند سازگاری کابین</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">انتخاب قطعات داخلی بر اساس خودرو</h2>
            </div>
            <p className="text-sm apex-text-muted max-w-md">
              برند، مدل و سال ساخت خودرو را انتخاب کنید تا فقط فرمان‌ها، تریم‌های کربن، کفپوش‌ها و اکسسوری‌های کاملاً فابریک و سازگار نمایش داده شوند.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="finder-brand" className="text-xs font-semibold apex-text-muted">برند خودرو</label>
              <select id="finder-brand" value={finderBrand} onChange={(e) => { setFinderBrand(e.target.value); setFinderModel(''); }} className="w-full bg-obsidian border border-white/10 focus:border-electric rounded-xl px-4 py-3 text-sm text-white outline-none transition-all cursor-pointer">
                <option value="">همه برندها</option>
                {Object.keys(vehicleDatabase).map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="finder-model" className="text-xs font-semibold apex-text-muted">مدل و نسل</label>
              <select id="finder-model" value={finderModel} disabled={!finderBrand} onChange={(e) => setFinderModel(e.target.value)} className="w-full bg-obsidian border border-white/10 focus:border-electric rounded-xl px-4 py-3 text-sm text-white outline-none transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                <option value="">{finderBrand ? `همه مدل‌های ${finderBrand}` : 'ابتدا برند را انتخاب کنید'}</option>
                {(vehicleDatabase[finderBrand] || []).map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="finder-year" className="text-xs font-semibold apex-text-muted">سال ساخت</label>
              <select id="finder-year" value={finderYear} onChange={(e) => setFinderYear(e.target.value)} className="w-full bg-obsidian border border-white/10 focus:border-electric rounded-xl px-4 py-3 text-sm text-white outline-none transition-all cursor-pointer">
                <option value="">همه سال‌ها (۲۰۱۵ تا ۲۰۲۵)</option>
                <option value="2025">۲۰۲۵</option>
                <option value="2024">۲۰۲۴</option>
                <option value="2023">۲۰۲۳</option>
                <option value="2022">۲۰۲۲</option>
                <option value="2021">۲۰۲۱</option>
                <option value="2020">۲۰۲۰</option>
                <option value="2018-2019">۲۰۱۸ تا ۲۰۱۹</option>
                <option value="2015-2017">۲۰۱۵ تا ۲۰۱۷</option>
              </select>
            </div>
            <div className="flex flex-col justify-end gap-1.5">
              <button type="button" onClick={applyVehicleFitment} className="w-full py-3 px-5 rounded-xl apex-btn-electric text-white font-bold text-sm shadow-[0_0_25px_rgba(255,77,0,0.35)] hover:shadow-[0_0_35px_rgba(255,77,0,0.55)] flex items-center justify-center gap-2 transition-all">
                <ScanLine className="w-4 h-4" />
                <span>نمایش قطعات سازگار</span>
              </button>
            </div>
          </div>

          {appliedBrand && (
            <div className="relative z-10 mt-5 pt-4 border-t apex-border-hair flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 text-sm">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-electric/15 border border-electric/30 text-electric font-bold text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  فیلتر فعال خودرو
                </span>
                <span className="text-white font-semibold">
                  {[appliedBrand, appliedModel, appliedYear ? `مدل ${toPersianDigits(appliedYear)}` : ''].filter(Boolean).join(' — ')}
                </span>
                <span className="text-xs apex-text-muted">
                  ({toPersianDigits(interiorProducts.filter((p) => p.fitmentBrands.includes(appliedBrand)).length)} محصول داخلی کاملاً سازگار)
                </span>
              </div>
              <button type="button" onClick={resetVehicleFitment} className="text-xs font-semibold apex-text-muted hover:text-electric flex items-center gap-1 transition-colors">
                <RotateCcw className="w-3.5 h-3.5" />
                <span>تغییر یا پاک‌کردن خودرو</span>
              </button>
            </div>
          )}
        </ScrollDepthPanel>
      </section>

      {/* EXT 2. INTERIOR CATEGORIES BENTO GRID */}
      <section id="interior-categories" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-electric text-xs font-bold tracking-wider uppercase mb-2">
              <span className="w-6 h-0.5 bg-electric rounded-full" />
              <span>دسته‌بندی‌های تخصصی کابین</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">تمام جزئیات فضای داخلی خودرو</h2>
          </div>
          <Link to="/categories" className="inline-flex items-center gap-2 text-sm font-bold text-electric hover:text-electric-light transition-colors shrink-0">
            <span>مشاهده همه دسته‌بندی‌های تخصصی</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {[
            { cat: 'فرمان و کنترل', span: 'lg:col-span-5 min-h-[270px]', img: 'steeringWheel', tag: 'پرفروش‌ترین', tagCls: 'bg-electric text-white', count: '۱۸ محصول فعال', title: 'فرمان اسپرت، آلکانترا و شیفتر', desc: 'فرمان‌های D-Cut، نمایشگر LED شیفت‌لایت و پدال‌های مگنتی کربن خشک' },
            { cat: 'صندلی و چرم', span: 'lg:col-span-4 min-h-[270px]', img: 'sportSeats', tag: 'سفارشی‌دوزی', tagCls: 'bg-obsidian/80 border border-white/10 text-white', count: '۱۴ محصول فعال', title: 'صندلی اسپرت و چرم ناپا', desc: 'باکت‌های پوسته کربن، روکش فابریک و کوسن ارگونومیک آلکانترا' },
            { cat: 'نورپردازی کابین', span: 'lg:col-span-3 min-h-[270px]', img: 'doorAmbient', tag: '۶۴ رنگ هوشمند', tagCls: 'bg-obsidian/80 border border-electric/40 text-electric', count: '۱۲ محصول فعال', title: 'نورپردازی محیطی', desc: 'فیبرنوری فابریک رودری، داشبورد و رکاب نورانی' },
            { cat: 'تریم کربن', span: 'lg:col-span-4 min-h-[240px]', img: 'carbonConsole', count: '۲۲ محصول فعال', title: 'تریم داخلی فیبرکربن خشک', desc: 'پنل کنسول میانی، قاب داشبورد و رودری‌های ۲×۲ و فورج‌شده' },
            { cat: 'کفپوش و نظم‌دهنده', span: 'lg:col-span-4 min-h-[240px]', img: 'floorMats', count: '۱۹ محصول فعال', title: 'کفپوش سه‌بعدی و باکس صندوق', desc: 'چرم‌دوزی لوزی لیزری، کاور زیرآرنجی و نظم‌دهنده کربن' },
            { cat: 'گجت و مالتی‌مدیا', span: 'lg:col-span-4 min-h-[240px]', img: 'magsafeHud', count: '۱۵ محصول فعال', title: 'گجت هوشمند و تجهیزات کاکپیت', desc: 'شارژر بی‌سیم MagSafe، نمایشگر OLED تلمتری و هولدر مگنتی' },
          ].map((card) => (
            <button key={card.cat} type="button" onClick={() => jumpToInteriorCategory(card.cat)} className={`group relative ${card.span} rounded-3xl overflow-hidden bg-graphite border apex-border-subtle hover:border-electric/50 text-right transition-all duration-300`}>
              <img src={image(card.img)} alt={card.title} className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 apex-bento-fade" />
              <div className={`relative z-10 h-full p-6 sm:p-7 flex flex-col ${card.tag ? 'justify-between' : 'justify-end'}`}>
                {card.tag && <span className={`self-start px-3 py-1 rounded-lg text-xs font-bold ${card.tagCls}`}>{card.tag}</span>}
                <div>
                  <div className="text-xs text-electric font-semibold mb-1">{card.count}</div>
                  <h3 className="text-xl sm:text-2xl font-black text-white mb-1.5 group-hover:text-electric transition-colors">{card.title}</h3>
                  <p className="text-xs apex-text-muted leading-relaxed">{card.desc}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* EXT 3. DEDICATED INTERIOR PARTS & ACCESSORIES CATALOG */}
      <section id="interior-catalog" className="py-16 sm:py-24 apex-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-2 text-electric text-xs font-bold tracking-wider uppercase mb-2">
                <span className="w-6 h-0.5 bg-electric rounded-full" />
                <span>فروشگاه تخصصی کابین و اکسسوری</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white">قطعات و اکسسوری‌های داخلی خودرو</h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => setWishlistOnly((v) => !v)} className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${wishlistOnly ? 'bg-electric/15 border-electric text-white' : 'bg-graphite apex-border-subtle apex-text-muted hover:text-white hover:border-electric/50'}`}>
                <Heart className={`w-4 h-4 ${wishlistOnly ? 'fill-electric text-electric' : ''}`} />
                <span>علاقه‌مندی‌ها</span>
                <span className="px-1.5 py-0.5 rounded-md apex-glass-chip text-[11px] text-white">{toPersianDigits(wishlistIds.length)}</span>
              </button>

              <select value={interiorSort} onChange={(e) => setInteriorSort(e.target.value)} className="bg-graphite border apex-border-subtle focus:border-electric rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white outline-none transition-all cursor-pointer">
                <option value="featured">مرتب‌سازی: پیشنهاد اپکس</option>
                <option value="rating">بالاترین امتیاز خریداران</option>
                <option value="price-asc">ارزان‌ترین به گران‌ترین</option>
                <option value="price-desc">گران‌ترین به ارزان‌ترین</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-4 mb-8">
            {interiorCategories.map((cat) => {
              const isActive = cat === interiorCat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setInteriorCat(cat)}
                  className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors border ${
                    isActive
                      ? 'text-white border-electric shadow-[0_0_20px_rgba(255,77,0,0.4)]'
                      : 'bg-graphite apex-text-muted apex-border-subtle hover:text-white hover:border-white/20'
                  }`}
                >
                  {isActive && (
                    <M.span
                      layoutId="interior-cat-pill"
                      transition={APEX_SPRING}
                      className="absolute inset-0 rounded-xl bg-electric"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 text-xs apex-text-muted">
            <span>در حال نمایش {toPersianDigits(filteredInterior.length)} محصول تخصصی داخلی{appliedBrand ? ` سازگار با ${appliedBrand}` : ''}</span>
            <span className="inline-flex items-center gap-1.5 apex-text-ink">
              <Truck className="w-3.5 h-3.5 text-electric" />
              ارسال ضدضربه با بیمه کامل مرسوله به سراسر کشور
            </span>
          </div>

          {filteredInterior.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredInterior.map((p) => {
                const isWished = wishlistIds.includes(p.id);
                return (
                  <article key={p.id} className="group bg-graphite rounded-2xl border apex-border-subtle overflow-hidden flex flex-col hover:-translate-y-1.5 hover:border-electric/50 hover:shadow-[0_12px_40px_rgba(255,77,0,0.12)] transition-all duration-300">
                    <div className="relative aspect-[16/11] overflow-hidden bg-obsidian cursor-pointer" onClick={() => setQuickViewId(p.id)}>
                      <img src={image(p.imageKey)} alt={p.title} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 apex-card-fade" />
                      <span className={`absolute top-3.5 right-3.5 px-3 py-1 rounded-lg text-xs font-bold ${badgeClass(p.badge)} backdrop-blur-md`}>{p.badge}</span>
                      <button type="button" onClick={(e) => { e.stopPropagation(); toggleWishlist(p.id); }} aria-label="افزودن به علاقه‌مندی" className={`absolute top-3.5 left-3.5 w-8 h-8 rounded-lg bg-obsidian/80 backdrop-blur-md border flex items-center justify-center transition-all ${isWished ? 'border-electric text-electric' : 'border-white/10 apex-text-muted hover:text-white'}`}>
                        <Heart className={`w-4 h-4 ${isWished ? 'fill-electric' : ''}`} />
                      </button>
                      {appliedBrand && (
                        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-obsidian/90 border border-electric/40 text-electric text-[11px] font-bold flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          سازگار با {appliedBrand}
                        </span>
                      )}
                      <button type="button" onClick={(e) => { e.stopPropagation(); setQuickViewId(p.id); }} className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-obsidian/85 hover:bg-electric text-white text-xs font-semibold backdrop-blur-md border border-white/10 flex items-center gap-1.5 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all">
                        <Eye className="w-3.5 h-3.5" />
                        <span>مشاهده سریع</span>
                      </button>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs text-electric font-medium">{p.category}</span>
                          <span className="inline-flex items-center gap-1 text-xs apex-text-muted">
                            <Star className="w-3.5 h-3.5 text-electric fill-electric" />
                            <span className="text-white font-bold">{toPersianDigits(p.rating)}</span>
                            <span>({toPersianDigits(p.reviews)})</span>
                          </span>
                        </div>
                        <h3 onClick={() => setQuickViewId(p.id)} className="text-base sm:text-lg font-bold text-white group-hover:text-electric transition-colors cursor-pointer leading-snug mb-2">{p.title}</h3>
                        <p className="text-xs apex-text-muted leading-relaxed mb-3">{p.shortSpec}</p>
                        <div className="text-[11px] apex-text-muted bg-obsidian/60 border apex-border-hair rounded-lg px-2.5 py-1.5 inline-flex items-center gap-1.5 mb-4">
                          <Layers className="w-3 h-3 text-electric" />
                          <span>{p.finish}</span>
                        </div>
                      </div>
                      <div className="pt-4 border-t apex-border-hair flex items-center justify-between gap-3">
                        <div>
                          <span className="text-[11px] apex-text-muted block">قیمت محصول</span>
                          <span className="text-base sm:text-lg font-black text-white">{formatPrice(p.price)}</span>
                        </div>
                        <button type="button" onClick={() => addToCart(p.id)} className="px-4 py-2.5 rounded-xl apex-glass-chip hover:bg-electric text-white text-xs sm:text-sm font-bold hover:border-electric hover:shadow-[0_0_20px_rgba(255,77,0,0.4)] flex items-center gap-1.5 transition-all shrink-0">
                          <Plus className="w-4 h-4" />
                          <span>افزودن به سبد</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-graphite rounded-2xl border apex-border-subtle">
              <div className="w-16 h-16 mx-auto rounded-2xl apex-surface-soft flex items-center justify-center apex-text-muted mb-4">
                <PackageSearch className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">قطعه داخلی با این فیلتر پیدا نشد</h3>
              <p className="text-sm apex-text-muted mb-6">فیلتر خودرو یا دسته‌بندی را تغییر دهید تا همه محصولات نمایش داده شوند.</p>
              <button type="button" onClick={resetInteriorFilters} className="px-6 py-2.5 rounded-xl bg-electric text-white text-sm font-bold hover:bg-electric-light transition-all">
                نمایش همه قطعات داخلی
              </button>
            </div>
          )}
        </div>
      </section>

      {/* EXT 4. FLASH DEAL / DAILY CABIN OFFER */}
      <section id="flash-deal" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollDepthPanel className="relative rounded-3xl overflow-hidden apex-flash-bg border border-electric/30 shadow-[0_0_50px_rgba(255,77,0,0.08)]">
          <div className="absolute -bottom-28 -right-28 w-80 h-80 bg-electric/20 rounded-full blur-[110px] pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-8 sm:p-11 relative z-10">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-electric text-white text-xs font-bold shadow-[0_0_20px_rgba(255,77,0,0.45)]">
                  <Flame className="w-3.5 h-3.5" />
                  پیشنهاد ویژه ۲۴ ساعته کابین
                </span>
                <span className="px-3 py-1.5 rounded-full bg-obsidian/80 border border-white/10 text-electric text-xs font-bold">۲۲٪ تخفیف نقدی</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight mb-4">باندل فرمان آلکانترا + پدال و شیفتر کربن مگنتی</h2>
              <p className="text-sm apex-text-muted leading-relaxed mb-7 max-w-xl">
                ترکیب کامل کنترل مسابقه‌ای کابین شامل فرمان D-Cut با نوار نارنجی ساعت ۱۲، دو عدد شیفتر پشت‌فرمان مگنتی کربن فورج‌شده و ست پدال‌های آلومینیومی آنودایز شده با نصب رایگان در مرکز اپکس.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-7">
                <div className="min-w-[74px] text-center px-3.5 py-3 rounded-2xl bg-obsidian/90 border apex-border-subtle">
                  <div className="deal-digit-slot text-2xl font-black text-electric leading-none mb-1">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <M.span
                        key={dealH}
                        initial={{ y: -12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 12, opacity: 0 }}
                        transition={{ duration: 0.22, ease: APEX_EASE }}
                      >
                        {dealH}
                      </M.span>
                    </AnimatePresence>
                  </div>
                  <div className="text-[11px] apex-text-muted">ساعت</div>
                </div>
                <span className="text-xl font-black text-white/30">:</span>
                <div className="min-w-[74px] text-center px-3.5 py-3 rounded-2xl bg-obsidian/90 border apex-border-subtle">
                  <div className="deal-digit-slot text-2xl font-black text-white leading-none mb-1">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <M.span
                        key={dealM}
                        initial={{ y: -12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 12, opacity: 0 }}
                        transition={{ duration: 0.22, ease: APEX_EASE }}
                      >
                        {dealM}
                      </M.span>
                    </AnimatePresence>
                  </div>
                  <div className="text-[11px] apex-text-muted">دقیقه</div>
                </div>
                <span className="text-xl font-black text-white/30">:</span>
                <div className="min-w-[74px] text-center px-3.5 py-3 rounded-2xl bg-obsidian/90 border apex-border-subtle">
                  <div className="deal-digit-slot text-2xl font-black text-white leading-none mb-1">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <M.span
                        key={dealS}
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 10, opacity: 0 }}
                        transition={{ duration: 0.2, ease: APEX_EASE }}
                      >
                        {dealS}
                      </M.span>
                    </AnimatePresence>
                  </div>
                  <div className="text-[11px] apex-text-muted">ثانیه</div>
                </div>

                <div className="flex-1 min-w-[200px] sm:mr-4">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="apex-text-muted">موجودی باقی‌مانده</span>
                    <span className="text-electric font-bold">تنها ۴ ست</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-obsidian overflow-hidden border apex-border-hair">
                    <div className="h-full w-[78%] rounded-full apex-bar-electric" />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <div>
                  <span className="text-xs apex-text-muted line-through block mb-0.5">۷۹,۰۰۰,۰۰۰ تومان</span>
                  <span className="text-2xl sm:text-3xl font-black text-white">{formatPrice(flashDealBundle.price)}</span>
                </div>
                <button type="button" onClick={() => addToCart(flashDealBundle.id)} className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl apex-btn-electric text-white font-bold text-sm shadow-[0_0_25px_rgba(255,77,0,0.4)] hover:shadow-[0_0_35px_rgba(255,77,0,0.65)] transition-all">
                  <ShoppingBag className="w-4 h-4" />
                  <span>افزودن باندل به سبد</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-5 relative min-h-[290px] lg:min-h-[430px] overflow-hidden">
              <ScrollParallaxImage src={image('paddlesPedals')} alt="باندل شیفتر مگنتی و پدال‌های اسپرت کابین" className="w-full h-full min-h-[290px] lg:min-h-[430px]" shift={8} />
              <div className="absolute inset-0 apex-showcase-fade-lg hidden lg:block pointer-events-none" />
              <div className="absolute inset-0 apex-showcase-fade-sm lg:hidden pointer-events-none" />
            </div>
          </div>
        </ScrollDepthPanel>
      </section>

      {/* EXT 5. INTERACTIVE COCKPIT HOTSPOT SHOWCASE */}
      <section id="cockpit-hotspot" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-electric text-xs font-bold tracking-wider uppercase mb-2">
              <span className="w-6 h-0.5 bg-electric rounded-full" />
              <span>کاوش تعاملی کاکپیت</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">هر نقطه کابین را لمس و ارتقا دهید</h2>
          </div>
          <p className="text-sm apex-text-muted max-w-md">
            روی نقاط نورانی داخل کابین کلیک کنید تا مشخصات فنی، متریال و قیمت دقیق هر قطعه ارتقایافته نمایش داده شود.
          </p>
        </div>

        <ScrollDepthPanel className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 relative rounded-3xl overflow-hidden bg-graphite border apex-border-subtle shadow-2xl" dir="ltr">
            <img src={image('cockpitHotspot')} alt="نمای کامل کاکپیت تیونینگ‌شده اپکس موتور" className="w-full h-full min-h-[300px] object-cover object-center block" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-obsidian/20 pointer-events-none" />
            <div className="absolute inset-0">
              {cockpitHotspots.map((h, i) => {
                const isActive = i === hotspotIdx;
                return (
                  <button key={h.label} type="button" onClick={() => setHotspotIdx(i)} aria-label={h.label} style={{ left: `${h.left}%`, top: `${h.top}%` }} className="absolute -translate-x-1/2 -translate-y-1/2 z-10">
                    <span className="hotspot-ping absolute inset-0 rounded-full bg-electric" />
                    <span className={`relative flex items-center justify-center w-8 h-8 rounded-full border-2 text-xs font-black text-white transition-all ${isActive ? 'bg-electric border-white scale-110 shadow-[0_0_24px_rgba(255,77,0,0.85)]' : 'bg-obsidian/85 border-electric hover:bg-electric'}`}>
                      {toPersianDigits(i + 1)}
                    </span>
                  </button>
                );
              })}
            </div>
            <div dir="rtl" className="hidden sm:flex items-center gap-2 absolute bottom-4 right-4 px-3.5 py-2 rounded-xl bg-obsidian/80 backdrop-blur-md border border-white/10 text-xs apex-text-ink">
              <span className="w-2 h-2 rounded-full bg-electric" />
              <span>پروژه مرجع: کابین فول‌کربن فورج‌شده + آلکانترا ایتالیایی</span>
            </div>
          </div>

          <div className="lg:col-span-4 bg-graphite border apex-border-subtle rounded-3xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden">
            <AnimatePresence mode="wait">
              <M.div
                key={activeHotspot.productId}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: APEX_EASE }}
                className="flex flex-col flex-1 justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-bold text-electric">نقطه انتخاب‌شده</span>
                    <span className="px-2.5 py-1 rounded-lg bg-obsidian border apex-border-subtle text-xs font-bold text-white">
                      {toPersianDigits(hotspotIdx + 1)} از {toPersianDigits(cockpitHotspots.length)}
                    </span>
                  </div>
                  <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-obsidian border apex-border-hair mb-5">
                    <img src={image(activeHotspot.imageKey)} alt={activeHotspot.title} className="w-full h-full object-cover object-center" />
                  </div>
                  <div className="text-xs text-electric font-semibold mb-1.5">{activeHotspot.category}</div>
                  <h3 className="text-xl font-black text-white leading-snug mb-2.5">{activeHotspot.title}</h3>
                  <p className="text-sm apex-text-muted leading-relaxed mb-5">{activeHotspot.desc}</p>
                  <ul className="space-y-2 mb-6 text-xs apex-text-ink">
                    {activeHotspot.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-electric shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3 pt-4 border-t apex-border-hair">
                  <div className="flex items-center justify-between">
                    <span className="text-xs apex-text-muted">قیمت قطعه</span>
                    <span className="text-xl font-black text-white">{formatPrice(activeHotspot.price)}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <M.button whileTap={{ scale: 0.96 }} type="button" onClick={() => addToCart(activeHotspot.productId)} className="py-3 px-4 rounded-xl bg-electric hover:bg-electric-light text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors">
                      <Plus className="w-4 h-4" />
                      <span>افزودن به سبد</span>
                    </M.button>
                    <M.button whileTap={{ scale: 0.96 }} type="button" onClick={() => setQuickViewId(activeHotspot.productId)} className="py-3 px-4 rounded-xl apex-glass-chip hover:bg-white/10 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors">
                      <Eye className="w-4 h-4" />
                      <span>جزئیات فنی</span>
                    </M.button>
                  </div>
                </div>
              </M.div>
            </AnimatePresence>
          </div>
        </ScrollDepthPanel>

        <div className="flex flex-wrap items-center gap-2.5 mt-5">
          {cockpitHotspots.map((h, i) => {
            const isActive = i === hotspotIdx;
            return (
              <button key={h.label} type="button" onClick={() => setHotspotIdx(i)} className={`relative px-4 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center gap-2 ${isActive ? 'text-white border-electric shadow-[0_0_18px_rgba(255,77,0,0.35)]' : 'bg-graphite apex-text-muted apex-border-subtle hover:text-white hover:border-electric/40'}`}>
                {isActive && <M.span layoutId="hotspot-pill" transition={APEX_SPRING} className="absolute inset-0 rounded-xl bg-electric" />}
                <span className="relative z-10">{toPersianDigits(i + 1)}.</span>
                <span className="relative z-10">{h.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. ORIGINAL FEATURED SHOWCASE SECTION */}
      <section id="showcase" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollDepthPanel className="relative rounded-3xl overflow-hidden bg-graphite border apex-border-subtle shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-electric/15 border border-electric/30 text-electric text-xs font-bold w-fit mb-6">
                <Flame className="w-4 h-4" />
                <span>پکیج انحصاری APEX GT</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-5">
                پکیج تیونینگ کربن و پرفورمنس <span className="text-electric">استیج ۲</span>
              </h2>
              <p className="apex-text-muted text-sm sm:text-base leading-relaxed mb-8">
                ترکیبی مهندسی‌شده از کاهش وزن با قطعات فیبرکربن خشک، سیستم اگزوز تمام تیتانیوم و ریمپ اختصاصی ECU برای دستیابی به حداکثر شتاب، پایداری در پیچ‌ها و صدای خالص مسابقه‌ای.
              </p>
              <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-9">
                <div className="p-4 rounded-2xl bg-obsidian/80 border apex-border-hair">
                  <div className="text-xl sm:text-2xl font-black text-electric mb-1">-۴۲ کیلو</div>
                  <div className="text-xs apex-text-muted">وزن کمتر بدنه</div>
                </div>
                <div className="p-4 rounded-2xl bg-obsidian/80 border apex-border-hair">
                  <div className="text-xl sm:text-2xl font-black text-white mb-1">+۸۵ اسب</div>
                  <div className="text-xs apex-text-muted">قدرت بیشتر موتور</div>
                </div>
                <div className="p-4 rounded-2xl bg-obsidian/80 border apex-border-hair">
                  <div className="text-xl sm:text-2xl font-black text-white mb-1">+۳۵٪</div>
                  <div className="text-xs apex-text-muted">آیرودینامیک فعال</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button type="button" onClick={() => document.getElementById('vip-booking')?.scrollIntoView({ behavior: 'smooth' })} className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-electric hover:bg-electric-light text-white font-bold text-sm shadow-[0_0_25px_rgba(255,77,0,0.35)] hover:shadow-[0_0_35px_rgba(255,77,0,0.55)] transition-all">
                  <span>رزرو مشاوره اختصاصی</span>
                  <CalendarCheck className="w-5 h-5" />
                </button>
                <a href="#catalog" onClick={() => filterByCategory('بدنه و کربن')} className="inline-flex items-center gap-2 px-6 py-4 rounded-xl apex-surface-soft border apex-border-subtle text-white text-sm font-semibold transition-all">
                  <span>مشاهده قطعات کربن</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-full overflow-hidden">
              <ScrollParallaxImage src={image('showcaseCar')} alt="پکیج تیونینگ فیبرکربن اپکس موتور" className="w-full h-full min-h-[340px]" shift={10} />
              <div className="absolute inset-0 apex-showcase-fade-lg hidden lg:block pointer-events-none" />
              <div className="absolute inset-0 apex-showcase-fade-sm lg:hidden pointer-events-none" />
            </div>
          </div>
        </ScrollDepthPanel>
      </section>

      {/* EXT 6. MATERIALS & CRAFTSMANSHIP LAB */}
      <section id="materials-lab" className="py-16 sm:py-24 apex-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-2 text-electric text-xs font-bold tracking-wider uppercase mb-2">
                <span className="w-6 h-0.5 bg-electric rounded-full" />
                <span>آزمایشگاه متریال و سفارشی‌سازی</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white">متریال‌هایی در تراز سوپراسپرت‌ها</h2>
            </div>
            <p className="text-sm apex-text-muted max-w-md">
              پیش از سفارش، ویژگی‌های فنی، مقاومت حرارتی، چسبندگی و نحوه نگهداری متریال‌های اصلی اپکس موتور را مقایسه کنید.
            </p>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-4 mb-8">
            {materialsData.map((m, i) => {
              const isActive = i === materialIdx;
              return (
                <button key={m.id} type="button" onClick={() => setMaterialIdx(i)} className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap border transition-colors ${isActive ? 'text-white border-electric shadow-[0_0_20px_rgba(255,77,0,0.4)]' : 'bg-graphite apex-text-muted apex-border-subtle hover:text-white hover:border-white/20'}`}>
                  {isActive && <M.span layoutId="material-tab-pill" transition={APEX_SPRING} className="absolute inset-0 rounded-xl bg-electric" />}
                  <span className="relative z-10">{m.name}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <M.div
              key={activeMaterial.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: APEX_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-graphite border apex-border-subtle rounded-3xl p-6 sm:p-10"
            >
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-obsidian border apex-border-subtle">
                  <img src={image(activeMaterial.imageKey)} alt={activeMaterial.name} className="w-full h-full object-cover object-center" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 right-3.5 px-3 py-1.5 rounded-xl bg-obsidian/85 backdrop-blur-md border border-white/10 text-xs font-bold text-white">{activeMaterial.origin}</div>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="text-xs font-bold text-electric mb-2">{activeMaterial.tagline}</div>
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">{activeMaterial.name}</h3>
                <p className="text-sm apex-text-muted leading-relaxed mb-7">{activeMaterial.desc}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
                  {activeMaterial.metrics.map((metric) => (
                    <div key={metric.label} className="p-3.5 rounded-xl bg-obsidian/80 border apex-border-hair">
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="apex-text-muted">{metric.label}</span>
                        <span className="font-black text-white">{toPersianDigits(metric.val)}٪</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-graphite overflow-hidden">
                        <M.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: metric.val / 100 }}
                          transition={{ duration: 0.55, ease: APEX_EASE }}
                          className="h-full w-full origin-right rounded-full apex-bar-electric"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t apex-border-hair">
                  <div className="flex items-start gap-2.5 text-xs apex-text-muted">
                    <Sparkles className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                    <span>{activeMaterial.care}</span>
                  </div>
                  <button type="button" onClick={() => jumpToInteriorCategory(activeMaterial.categoryTarget)} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl apex-glass-chip hover:bg-electric hover:border-electric text-white text-xs font-bold shrink-0 transition-all">
                    <span>مشاهده محصولات این متریال</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </M.div>
          </AnimatePresence>
        </div>
      </section>

      {/* EXT 7. CURATED INTERIOR UPGRADE BUNDLES */}
      <section id="interior-bundles" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-electric text-xs font-bold tracking-wider uppercase mb-2">
            <span className="w-6 h-0.5 bg-electric rounded-full" />
            <span>پکیج‌های آماده تیونینگ کابین</span>
            <span className="w-6 h-0.5 bg-electric rounded-full" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">ارتقای هماهنگ و اقتصادی فضای داخلی</h2>
          <p className="text-sm apex-text-muted">پکیج‌های مهندسی‌شده اپکس با هارمونی کامل متریال و رنگ دوخت، تا ۱۸٪ اقتصادی‌تر از خرید تکی قطعات.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {interiorBundles.map((b, idx) => (
            <ScrollParallaxOffset
              key={b.id}
              from={b.featured ? 26 : idx === 0 ? 12 : 18}
              to={b.featured ? -26 : idx === 0 ? -4 : -10}
              className="flex"
            >
            <div className={`w-full relative rounded-3xl overflow-hidden bg-graphite border flex flex-col justify-between p-6 sm:p-8 transition-all ${b.featured ? 'border-electric/60 shadow-[0_0_45px_rgba(255,77,0,0.14)] lg:-translate-y-2' : 'apex-border-subtle'}`}>
              {b.featured && <div className="absolute top-0 inset-x-0 h-1 apex-bundle-top-bar" />}
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold ${b.featured ? 'bg-electric text-white' : 'apex-glass-chip apex-text-ink'}`}>{b.badge}</span>
                  <span className="text-xs apex-text-muted flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-electric" />
                    {b.installTime}
                  </span>
                </div>
                <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-obsidian border apex-border-hair mb-5">
                  <img src={image(b.imageKey)} alt={b.name} className="w-full h-full object-cover object-center" />
                </div>
                <h3 className="text-2xl font-black text-white mb-1.5">{b.name}</h3>
                <p className="text-xs apex-text-muted mb-5">{b.subtitle}</p>
                <ul className="space-y-3 mb-7">
                  {b.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm apex-text-ink">
                      <CheckCircle2 className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-5 border-t apex-border-subtle">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="apex-text-muted line-through">{formatPrice(b.originalPrice)}</span>
                  <span className="text-electric font-bold">صرفه‌جویی {formatPrice(b.savings)}</span>
                </div>
                <div className="text-2xl font-black text-white mb-5">{formatPrice(b.price)}</div>
                <button type="button" onClick={() => addToCart(b.id)} className={`w-full py-3.5 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${b.featured ? 'apex-btn-electric text-white shadow-[0_0_25px_rgba(255,77,0,0.4)] hover:shadow-[0_0_35px_rgba(255,77,0,0.6)]' : 'apex-glass-chip hover:bg-electric hover:border-electric text-white'}`}>
                  <ShoppingBag className="w-4 h-4" />
                  <span>افزودن پکیج به سبد</span>
                </button>
              </div>
            </div>
            </ScrollParallaxOffset>
          ))}
        </div>
      </section>

      {/* EXT 8. WHY APEX & PARTNER BRANDS */}
      <section id="why-apex" className="py-16 sm:py-24 apex-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 text-electric text-xs font-bold tracking-wider uppercase mb-2">
                <span className="w-6 h-0.5 bg-electric rounded-full" />
                <span>فرایند مهندسی و نصب</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white">از انتخاب متریال تا تحویل بی‌نقص</h2>
            </div>
            <p className="text-sm apex-text-muted max-w-md">تمام مراحل ارتقای کابین بدون کوچک‌ترین برشکاری سیم‌کشی یا آسیب به قطعات فابریک انجام می‌شود.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {[
              { step: '۰۱', Icon: Compass, title: 'مشاوره و انتخاب رنگ', desc: 'ارسال سمپل چرم، آلکانترا و بافت کربن متناسب با رنگ بدنه و تریم فابریک خودروی شما.' },
              { step: '۰۲', Icon: Box, title: 'اسکن و تطبیق قالب', desc: 'بررسی شماره شاسی (VIN) جهت تطبیق ۱۰۰ درصدی با ایربگ، کلیدهای روی فرمان و سوکت‌های فابریک.' },
              { step: '۰۳', Icon: ShieldCheck, title: 'کنترل کیفیت و اصالت', desc: 'تست UV رزین کربن، بررسی ضخامت دوخت و ثبت سریال اختصاصی روی فاکتور و کارت گارانتی اپکس.' },
              { step: '۰۴', Icon: Wrench, title: 'نصب فابریک Plug & Play', desc: 'نصب تخصصی توسط تکنسین‌های دوره‌دیده یا ارسال ویدیوی آموزشی گام‌به‌گام برای شهرهای دیگر.' },
            ].map((item) => {
              const IconComp = item.Icon;
              return (
              <div key={item.step} className="p-6 rounded-2xl bg-graphite border apex-border-subtle">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-electric/10 border border-electric/25 text-electric flex items-center justify-center">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-black text-white/15">{item.step}</span>
                </div>
                <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs apex-text-muted leading-relaxed">{item.desc}</p>
              </div>
              );
            })}
          </div>

          <div className="pt-8 border-t apex-border-hair">
            <p className="text-center text-xs apex-text-muted mb-6">همکاری و تأمین مستقیم از برترین برندهای متریال و کابین جهان</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 text-center">
              {PARTNER_BRANDS.map((br) => (
                <div key={br} className="py-3.5 px-2 rounded-xl bg-graphite/80 border apex-border-hair text-xs font-extrabold tracking-widest apex-text-muted hover:text-white hover:border-electric/40 transition-all">{br}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXT 9. COMPLETED CABIN BUILDS GALLERY */}
      <section id="builds-gallery" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-electric text-xs font-bold tracking-wider uppercase mb-2">
              <span className="w-6 h-0.5 bg-electric rounded-full" />
              <span>نمونه‌کارهای اجراشده</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">گالری پروژه‌های ارتقای کابین</h2>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {['همه', 'BMW', 'Audi', 'Mercedes-AMG'].map((br) => {
              const isActive = buildBrand === br;
              return (
                <button key={br} type="button" onClick={() => setBuildBrand(br)} className={`relative px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors ${isActive ? 'text-white border-electric' : 'bg-graphite apex-text-muted apex-border-subtle hover:text-white'}`}>
                  {isActive && <M.span layoutId="build-tab-pill" transition={APEX_SPRING} className="absolute inset-0 rounded-xl bg-electric" />}
                  <span className="relative z-10">{br}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBuilds.map((b) => (
            <article key={b.car} className="group bg-graphite border apex-border-subtle rounded-3xl overflow-hidden hover:border-electric/50 transition-all flex flex-col justify-between">
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
                  <img src={image(b.imageKey)} alt={b.car} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 apex-card-fade" />
                  <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-lg bg-obsidian/85 backdrop-blur-md border border-white/10 text-[11px] font-bold text-white" dir="ltr">{b.car}</span>
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-electric text-white text-[11px] font-bold">{b.duration}</span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-white mb-2 leading-snug">{b.title}</h3>
                  <p className="text-xs apex-text-muted leading-relaxed">قطعات اجراشده: {b.installed}</p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button type="button" onClick={() => setQuickViewId(b.productId)} className="w-full py-2.5 px-4 rounded-xl apex-surface-soft hover:bg-electric border apex-border-subtle hover:border-electric text-white text-xs font-bold flex items-center justify-center gap-2 transition-all">
                  <span>مشاهده قطعه شاخص این پروژه</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EXT 10. VERIFIED CUSTOMER REVIEWS */}
      <section id="reviews" className="py-16 sm:py-24 apex-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-electric text-xs font-bold tracking-wider uppercase mb-2">
                <span className="w-6 h-0.5 bg-electric rounded-full" />
                <span>تجربه واقعی مالکان خودرو</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">اعتماد علاقه‌مندان به جزئیات</h2>
              <p className="text-sm apex-text-muted leading-relaxed">
                بیش از ۴۸۰ پروژه ارتقای کابین و سفارش ثبت‌شده در سراسر ایران با میانگین رضایت بالا از کیفیت دوخت، فیتینگ دقیق و بسته‌بندی.
              </p>
            </div>
            <div className="lg:col-span-7 bg-graphite border apex-border-subtle rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-6">
              <div className="text-center sm:border-l sm:border-white/10 sm:pl-7 shrink-0">
                <div className="text-5xl font-black text-white leading-none mb-2"><CountUpPersian target={4.9} decimals={1} /></div>
                <div className="flex items-center justify-center gap-1 text-electric mb-1.5">
                  {[1, 2, 3, 4, 5].map((n) => <Star key={n} className="w-4 h-4 fill-electric" />)}
                </div>
                <div className="text-xs apex-text-muted">از مجموع ۴۸۲ نظر تأییدشده</div>
              </div>
              <div className="flex-1 w-full space-y-2.5 text-xs">
                {[
                  { label: '۵ ستاره', pct: 91, cls: 'bg-electric' },
                  { label: '۴ ستاره', pct: 7, cls: 'bg-electric/80' },
                  { label: '۳ ستاره', pct: 2, cls: 'bg-electric/50' },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3">
                    <span className="w-12 apex-text-muted">{row.label}</span>
                    <div className="flex-1 h-2 rounded-full bg-obsidian overflow-hidden">
                      <div className={`h-full rounded-full ${row.cls}`} style={{ width: `${row.pct}%` }} />
                    </div>
                    <span className="w-9 text-left text-white font-bold">{toPersianDigits(row.pct)}٪</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviewsData.map((r) => (
              <article key={r.name} className="bg-graphite border apex-border-subtle rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-electric">
                      {[1, 2, 3, 4, 5].map((n) => <Star key={n} className="w-4 h-4 fill-electric" />)}
                    </div>
                    <span className="text-[11px] apex-text-muted">{r.date}</span>
                  </div>
                  <p className="text-sm apex-text-ink leading-relaxed mb-5">{r.quote}</p>
                </div>
                <div className="pt-4 border-t apex-border-hair flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-white flex items-center gap-1.5">
                      <span>{r.name}</span>
                      <BadgeCheck className="w-4 h-4 text-electric" />
                    </div>
                    <div className="text-xs apex-text-muted">{r.item}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-obsidian border apex-border-hair text-[11px] apex-text-muted" dir="ltr">{r.car}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXT 11. INTERACTIVE FAQ ACCORDION */}
      <section id="faq" className="py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-electric text-xs font-bold tracking-wider uppercase mb-2">
            <span className="w-6 h-0.5 bg-electric rounded-full" />
            <span>پرسش‌های متداول</span>
            <span className="w-6 h-0.5 bg-electric rounded-full" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">هر آنچه قبل از خرید باید بدانید</h2>
        </div>

        <div className="space-y-3.5">
          {faqItems.map((item, i) => (
            <div key={item.q} className="faq-item bg-graphite border apex-border-subtle rounded-2xl overflow-hidden" data-open={openFaqIdx === i ? 'true' : 'false'}>
              <button type="button" onClick={() => setOpenFaqIdx(openFaqIdx === i ? -1 : i)} className="w-full px-6 py-5 flex items-center justify-between gap-4 text-right">
                <span className="text-sm sm:text-base font-bold text-white leading-snug">{item.q}</span>
                <ChevronDown className="faq-chevron w-5 h-5 text-electric shrink-0 transition-transform duration-300" />
              </button>
              <div className="faq-body">
                <div className="faq-inner">
                  <p className="px-6 pb-5 text-sm apex-text-muted leading-relaxed border-t apex-border-hair pt-4">{item.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXT 12. INTERIOR CARE & TUNING JOURNAL */}
      <section id="journal" className="py-16 sm:py-24 apex-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-2 text-electric text-xs font-bold tracking-wider uppercase mb-2">
                <span className="w-6 h-0.5 bg-electric rounded-full" />
                <span>مجله تخصصی کابین و نگهداری</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white">راهنماهای مهندسی و دیتیلینگ داخلی</h2>
            </div>
            <p className="text-sm apex-text-muted max-w-md">مقالات تخصصی تیم اپکس برای انتخاب درست متریال و افزایش طول عمر قطعات آلکانترا، کربن و چرم طبیعی.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {journalArticles.map((a) => (
              <article key={a.id} onClick={() => setActiveArticleId(a.id)} className="group bg-graphite border apex-border-subtle rounded-3xl overflow-hidden hover:border-electric/50 transition-all flex flex-col justify-between cursor-pointer">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
                    <img src={image(a.imageKey)} alt={a.title} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 apex-card-fade" />
                    <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-lg bg-obsidian/85 border border-white/10 text-electric text-[11px] font-bold">{a.category}</span>
                  </div>
                  <div className="p-6">
                    <div className="text-xs apex-text-muted mb-2 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-electric" />
                      <span>{a.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-electric transition-colors leading-snug mb-2.5">{a.title}</h3>
                    <p className="text-xs apex-text-muted leading-relaxed">{a.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2 flex items-center gap-2 text-xs font-bold text-electric">
                  <span>مطالعه مقاله</span>
                  <ArrowLeft className="w-4 h-4" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXT 13. PRE-FOOTER VIP CONSULTATION STRIP */}
      <section id="vip-booking" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollDepthPanel className="relative rounded-3xl overflow-hidden apex-flash-bg border border-white/10 p-8 sm:p-12">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-electric/15 rounded-full blur-[110px] pointer-events-none" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric/15 border border-electric/30 text-electric text-xs font-bold mb-4">
                <Headphones className="w-3.5 h-3.5" />
                <span>مشاوره رایگان و رزرو نصب حضوری</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">هنوز مطمئن نیستید کدام تریم با خودروی شما هماهنگ است؟</h2>
              <p className="text-sm apex-text-muted leading-relaxed">
                شماره تماس و مدل خودرو را ثبت کنید تا متخصص کابین اپکس موتور در کمتر از ۱۵ دقیقه با تصاویر واقعی پروژه‌های مشابه با شما تماس بگیرد.
              </p>
              {!configured && (
                <p className="mt-3 text-xs text-electric">
                  حالت پیش‌نمایش مستقل: ارسال فرم پس از اتصال این وب‌سایت به جورچین فعال می‌شود.
                </p>
              )}
              {vipStatus && <p className="mt-3 text-xs text-electric">{vipStatus}</p>}
            </div>

            <form onSubmit={handleVipBooking} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input type="text" required value={vipCar} onChange={(e) => setVipCar(e.target.value)} placeholder="مدل و سال خودرو (مثلاً: BMW X4 2022)" className="bg-obsidian border border-white/10 focus:border-electric rounded-xl px-4 py-3.5 text-sm text-white placeholder-[#94A3B8] outline-none transition-all" />
              <input type="tel" required dir="ltr" value={vipPhone} onChange={(e) => setVipPhone(e.target.value)} placeholder="09xx xxx xxxx" className="bg-obsidian border border-white/10 focus:border-electric rounded-xl px-4 py-3.5 text-sm text-white placeholder-[#94A3B8] text-right outline-none transition-all" />
              <button type="submit" disabled={vipPending || !configured} className="sm:col-span-2 py-3.5 px-6 rounded-xl apex-btn-electric text-white font-bold text-sm shadow-[0_0_25px_rgba(255,77,0,0.35)] hover:shadow-[0_0_35px_rgba(255,77,0,0.6)] flex items-center justify-center gap-2 transition-all disabled:opacity-45 disabled:cursor-not-allowed">
                <span>{vipPending ? 'در حال ثبت درخواست...' : 'درخواست تماس فوری کارشناس کابین'}</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </form>
          </div>
        </ScrollDepthPanel>
      </section>

      {/* 5. ORIGINAL MINIMALIST DARK FOOTER */}
      <footer className="apex-footer pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b apex-border-hair">
            <div className="lg:col-span-4">
              <a href="#top" className="flex items-center gap-3 mb-5 group">
                <ApexLogo />
                <div>
                  <span className="text-xl font-black text-white block leading-none">اپکس موتور</span>
                  <span className="text-[10px] font-bold tracking-[0.22em] text-electric uppercase">APEX MOTOR</span>
                </div>
              </a>
              <p className="text-sm apex-text-muted leading-relaxed mb-6">
                تخصصی‌ترین پلتفرم فروش قطعات پرفورمنس، رینگ‌های فورج‌شده، سیستم‌های ترمز و کیت‌های فیبرکربن با ضمانت اصالت و پشتیبانی مهندسی.
              </p>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1.5 rounded-lg bg-graphite border apex-border-subtle text-xs apex-text-muted flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-electric" />
                  ضمانت اصالت
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-graphite border apex-border-subtle text-xs apex-text-muted flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-electric" />
                  پرداخت امن
                </span>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold text-white mb-4">دسترسی سریع</h4>
              <ul className="space-y-3 text-sm apex-text-muted">
                <li><a href="#catalog" onClick={() => filterByCategory('همه')} className="hover:text-electric transition-colors">فروشگاه قطعات</a></li>
                <li><a href="#catalog" onClick={() => filterByCategory('اگزوز و موتور')} className="hover:text-electric transition-colors">سیستم‌های اگزوز</a></li>
                <li><a href="#catalog" onClick={() => filterByCategory('رینگ و تایر')} className="hover:text-electric transition-colors">رینگ‌های فورج‌شده</a></li>
                <li><a href="#catalog" onClick={() => filterByCategory('سیستم ترمز')} className="hover:text-electric transition-colors">ترمز کربن-سرامیک</a></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold text-white mb-4">خدمات مشتریان</h4>
              <ul className="space-y-3 text-sm apex-text-muted">
                <li><a href="#showcase" className="hover:text-electric transition-colors">مشاوره تیونینگ</a></li>
                <li><a href="#showcase" className="hover:text-electric transition-colors">نصب در مرکز اپکس</a></li>
                <li><a href="#vip-booking" className="hover:text-electric transition-colors">تماس با پشتیبانی</a></li>
                <li><a href="#faq" className="hover:text-electric transition-colors">شرایط گارانتی</a></li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h4 className="text-sm font-bold text-white mb-4">عضویت در باشگاه اپکس</h4>
              <p className="text-sm apex-text-muted mb-4">از جدیدترین قطعات وارداتی، تخفیف‌های ویژه و رویدادهای پیست باخبر شوید.</p>
              <form onSubmit={handleNewsletter} className="flex items-center gap-2">
                <input type="email" required value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)} placeholder="ایمیل خود را وارد کنید..." className="w-full bg-graphite border border-white/10 focus:border-electric rounded-xl px-4 py-3 text-sm text-white placeholder-[#94A3B8] outline-none transition-all" />
                <button type="submit" disabled={newsPending || !configured} className="px-5 py-3 rounded-xl bg-electric hover:bg-electric-light text-white text-sm font-bold shrink-0 transition-all disabled:opacity-45 disabled:cursor-not-allowed">
                  {newsPending ? '...' : 'عضویت'}
                </button>
              </form>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs apex-text-muted">
            <p>© ۱۴۰۴ اپکس موتور (APEX MOTOR). تمامی حقوق محفوظ است.</p>
            <p>طراحی‌شده برای عاشقان سرعت و مهندسی دقیق</p>
          </div>
        </div>
      </footer>

      {/* 6. QUICK-VIEW MODAL */}
      <AnimatePresence>
        {quickViewProduct && (
          <M.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setQuickViewId(null)}
          >
            <M.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={APEX_SPRING}
              className="relative w-full max-w-3xl bg-graphite border border-white/10 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" onClick={() => setQuickViewId(null)} aria-label="بستن" className="absolute top-4 left-4 z-20 p-2.5 rounded-xl bg-obsidian/80 border border-white/10 apex-text-muted hover:text-white hover:border-electric transition-all">
                <X className="w-5 h-5" />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative min-h-[260px] md:min-h-full bg-obsidian">
                  <img src={image(quickViewProduct.imageKey)} alt={quickViewProduct.title} className="w-full h-full object-cover object-center" />
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-lg bg-electric text-white text-xs font-bold">{quickViewProduct.badge}</span>
                </div>
                <div className="p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-electric mb-2">
                      <span>{quickViewProduct.brand}</span>
                      <span className="text-white/20">•</span>
                      <span className="apex-text-muted">{quickViewProduct.category}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white leading-snug mb-3">{quickViewProduct.title}</h3>
                    {quickViewProduct.finish && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg apex-glass-chip text-xs apex-text-ink mb-4">
                        <Layers className="w-3.5 h-3.5 text-electric" />
                        <span>متریال: {quickViewProduct.finish}</span>
                      </div>
                    )}
                    <div className="p-3.5 rounded-xl bg-obsidian/80 border apex-border-hair mb-5">
                      <div className="text-xs apex-text-muted mb-1 flex items-center gap-1.5">
                        <Car className="w-4 h-4 text-electric" />
                        <span>سازگاری خودروها:</span>
                      </div>
                      <div className="text-sm font-semibold text-white">{quickViewProduct.compatibility}</div>
                    </div>
                    <div className="mb-6">
                      <h4 className="text-xs font-bold apex-text-muted uppercase mb-3">مشخصات فنی کلیدی</h4>
                      <ul className="space-y-2.5">
                        {quickViewProduct.specs.map((spec) => (
                          <li key={spec} className="flex items-start gap-2.5 text-sm apex-text-ink">
                            <CheckCircle2 className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="pt-5 border-t apex-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs apex-text-muted block">قیمت نهایی</span>
                      <span className="text-2xl font-black text-white">{formatPrice(quickViewProduct.price)}</span>
                    </div>
                    <M.button whileTap={{ scale: 0.96 }} type="button" onClick={() => { addToCart(quickViewProduct.id); setQuickViewId(null); }} className="apex-sheen w-full sm:w-auto px-6 py-3.5 rounded-xl apex-btn-electric text-white font-bold text-sm shadow-[0_0_25px_rgba(255,77,0,0.4)] flex items-center justify-center gap-2 transition-shadow">
                      <ShoppingBag className="w-4 h-4" />
                      <span>افزودن به سبد خرید</span>
                    </M.button>
                  </div>
                </div>
              </div>
            </M.div>
          </M.div>
        )}
      </AnimatePresence>

      {/* JOURNAL ARTICLE READER MODAL */}
      <AnimatePresence>
        {activeArticle && (
          <M.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setActiveArticleId(null)}
          >
            <M.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={APEX_SPRING}
              className="relative w-full max-w-2xl bg-graphite border border-white/10 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" onClick={() => setActiveArticleId(null)} aria-label="بستن مقاله" className="absolute top-4 left-4 z-20 p-2.5 rounded-xl bg-obsidian/80 border border-white/10 apex-text-muted hover:text-white hover:border-electric transition-all">
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-[16/8] bg-obsidian relative overflow-hidden">
                <img src={image(activeArticle.imageKey)} alt={activeArticle.title} className="w-full h-full object-cover object-center" />
                <div className="absolute inset-0 apex-card-fade" />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 text-xs apex-text-muted mb-3">
                  <span className="text-electric font-bold">{activeArticle.category}</span>
                  <span>•</span>
                  <span>{activeArticle.readTime}</span>
                </div>
                <h3 className="text-2xl font-black text-white leading-snug mb-5">{activeArticle.title}</h3>
                <div className="space-y-4 text-sm apex-text-ink leading-loose">
                  {activeArticle.content.map((para) => <p key={para}>{para}</p>)}
                </div>
              </div>
            </M.div>
          </M.div>
        )}
      </AnimatePresence>

      {/* 7. RTL SLIDE-OUT CART DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <M.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>
      <aside className={`fixed top-0 left-0 z-50 h-full w-full max-w-md bg-graphite border-r border-white/10 shadow-2xl transform transition-transform duration-300 ease-out flex flex-col ${cartOpen ? 'translate-x-0' : '-translate-x-full'}`}>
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
          <button type="button" onClick={() => setCartOpen(false)} aria-label="بستن سبد خرید" className="p-2 rounded-xl apex-surface-soft apex-text-muted hover:text-white transition-all">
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
              <p className="text-xs apex-text-muted max-w-[220px]">قطعات پرفورمنس و اکسسوری‌های داخلی مورد نظر خود را انتخاب کنید.</p>
            </div>
          ) : checkoutOpen ? (
            <form id="apex-order-form" onSubmit={submitOrderRequest} className="space-y-3.5">
              <div className="text-xs text-electric font-bold mb-1">اطلاعات هماهنگی ارسال و فاکتور</div>
              <input name="customerName" type="text" required placeholder="نام و نام خانوادگی" className="w-full bg-obsidian border border-white/10 focus:border-electric rounded-xl px-4 py-3 text-sm text-white placeholder-[#94A3B8] outline-none" />
              <input name="phone" type="tel" required dir="ltr" placeholder="09xx xxx xxxx" className="w-full bg-obsidian border border-white/10 focus:border-electric rounded-xl px-4 py-3 text-sm text-white placeholder-[#94A3B8] text-right outline-none" />
              <input name="city" type="text" required placeholder="شهر مقصد" className="w-full bg-obsidian border border-white/10 focus:border-electric rounded-xl px-4 py-3 text-sm text-white placeholder-[#94A3B8] outline-none" />
              <textarea name="note" rows={3} placeholder="مدل خودرو یا رنگ دوخت دلخواه (اختیاری)" className="w-full bg-obsidian border border-white/10 focus:border-electric rounded-xl px-4 py-3 text-sm text-white placeholder-[#94A3B8] outline-none resize-none" />
              {!configured && <p className="text-xs text-electric">حالت پیش‌نمایش مستقل: برای ثبت واقعی سفارش، این پروژه را به جورچین متصل کنید.</p>}
              {orderError && <p className="text-xs text-red-400">{orderError}</p>}
            </form>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-3.5 p-3.5 rounded-2xl bg-obsidian/70 border apex-border-hair">
                <img src={image(item.imageKey)} alt={item.title} className="w-20 h-20 rounded-xl object-cover shrink-0 bg-graphite" />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-white leading-snug line-clamp-2">{item.title}</h4>
                    <button type="button" onClick={() => removeFromCart(item.id)} aria-label="حذف" className="apex-text-muted hover:text-red-400 p-1 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-3">
                    <span className="text-sm font-black text-electric">{formatPrice(item.price * item.quantity)}</span>
                    <div className="flex items-center gap-1.5 bg-graphite rounded-lg border apex-border-subtle p-1">
                      <button type="button" onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 rounded-md hover:bg-white/10 text-white flex items-center justify-center text-sm font-bold">+</button>
                      <span className="w-6 text-center text-xs font-bold text-white">{toPersianDigits(item.quantity)}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 rounded-md hover:bg-white/10 text-white flex items-center justify-center text-sm font-bold">-</button>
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
              <button type="button" onClick={() => { setCheckoutOpen(false); setOrderError(''); }} className="col-span-1 py-3.5 rounded-xl apex-glass-chip text-white text-xs font-semibold">بازگشت</button>
              <button type="submit" form="apex-order-form" disabled={orderPending || !configured} className="col-span-2 py-3.5 rounded-xl apex-btn-electric text-white font-bold text-sm disabled:opacity-45 disabled:cursor-not-allowed">
                {orderPending ? 'در حال ثبت...' : 'ثبت درخواست سفارش'}
              </button>
            </div>
          ) : (
            <button type="button" disabled={cart.length === 0} onClick={() => setCheckoutOpen(true)} className="w-full py-4 rounded-xl apex-btn-electric text-white font-bold text-sm shadow-[0_0_25px_rgba(255,77,0,0.35)] hover:shadow-[0_0_35px_rgba(255,77,0,0.6)] transition-all disabled:opacity-40 disabled:cursor-not-allowed">
              تکمیل خرید و ثبت سفارش
            </button>
          )}
        </div>
      </aside>

      {/* 8. TOAST NOTIFICATIONS */}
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
