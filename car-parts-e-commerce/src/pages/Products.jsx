import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion as M } from "framer-motion";
import {
  ArrowDownNarrowWide,
  ArrowUpDown,
  ArrowUpWideNarrow,
  Check,
  ChevronLeft,
  Flame,
  Heart,
  LayoutGrid,
  List,
  Minus,
  PackageCheck,
  Plus,
  RotateCcw,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trash2,
  X,
} from "lucide-react";
import ApexHeader from "@/components/ApexHeader";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { image } from "@/lib/images";
import "@/styles/apex.css";

// ==========================================
// PRODUCT CATALOG (Local Joorchin Assets)
// ==========================================
const PRODUCTS = [
  {
    id: "p-01",
    title: "فرمان اسپرت D-Cut کربن خشک با نمایشگر LED شیفت‌لایت",
    category: "فرمان و شیفتر",
    brand: "Apex Carbon",
    price: 48500000,
    originalPrice: 54000000,
    rating: 4.9,
    reviews: 42,
    inStock: true,
    isNew: true,
    isBestseller: true,
    material: "کربن خشک",
    installType: "نصب فابریک",
    compatibility: "BMW M-Series / Porsche",
    createdAt: "2026-12-15",
    imageKey: "steeringWheel",
  },
  {
    id: "p-02",
    title: "صندلی باکت اسپرت پوسته کربن و چرم ناپا طبیعی",
    category: "صندلی اسپرت",
    brand: "Recaro",
    price: 128000000,
    originalPrice: null,
    rating: 5.0,
    reviews: 19,
    inStock: true,
    isNew: false,
    isBestseller: true,
    material: "چرم ناپا",
    installType: "نصب تخصصی",
    compatibility: "Universal Performance",
    createdAt: "2026-10-20",
    imageKey: "sportSeats",
  },
  {
    id: "p-03",
    title: "کیت نورپردازی محیطی ۶۴ رنگ هوشمند فیبرنوری کامل",
    category: "نورپردازی محیطی",
    brand: "Apex Motor",
    price: 16900000,
    originalPrice: 19500000,
    rating: 4.8,
    reviews: 86,
    inStock: true,
    isNew: true,
    isBestseller: true,
    material: "فیبرنوری LED",
    installType: "نصب فابریک",
    compatibility: "Mercedes-Benz / Audi / BMW",
    createdAt: "2026-12-20",
    imageKey: "doorAmbient",
  },
  {
    id: "p-04",
    title: "ست کامل تریم کنسول میانی و داشبورد کربن ۲×۲ اتوکلاو",
    category: "تریم فیبرکربن",
    brand: "Apex Carbon",
    price: 34200000,
    originalPrice: null,
    rating: 4.7,
    reviews: 31,
    inStock: true,
    isNew: false,
    isBestseller: false,
    material: "کربن خشک",
    installType: "نصب فابریک",
    compatibility: "Porsche 911 / Taycan",
    createdAt: "2026-11-05",
    imageKey: "carbonConsole",
  },
  {
    id: "p-05",
    title: "کفپوش سه‌بعدی چرم لوزی لیزری به همراه باکس صندوق",
    category: "کفپوش و باکس",
    brand: "Brabus Style",
    price: 11400000,
    originalPrice: 13200000,
    rating: 4.6,
    reviews: 64,
    inStock: true,
    isNew: false,
    isBestseller: false,
    material: "چرم ناپا",
    installType: "نصب فابریک",
    compatibility: "SUV & Sedan Custom Fit",
    createdAt: "2026-09-12",
    imageKey: "floorMats",
  },
  {
    id: "p-06",
    title: "نمایشگر OLED تلمتری OBD-II به همراه هولدر مگنتی CNC",
    category: "گجت کاکپیت",
    brand: "Apex Motor",
    price: 14800000,
    originalPrice: null,
    rating: 4.9,
    reviews: 53,
    inStock: true,
    isNew: true,
    isBestseller: false,
    material: "آلومینیوم CNC",
    installType: "نصب فابریک",
    compatibility: "All OBD-II Vehicles",
    createdAt: "2026-12-22",
    imageKey: "magsafeHud",
  },
  {
    id: "p-07",
    title: "پدال شیفتر مگنتی پشت فرمان کربن فورج‌شده (Forged)",
    category: "فرمان و شیفتر",
    brand: "Sparco",
    price: 18500000,
    originalPrice: 21000000,
    rating: 4.8,
    reviews: 27,
    inStock: false,
    isNew: false,
    isBestseller: true,
    material: "کربن خشک",
    installType: "نصب فابریک",
    compatibility: "BMW F/G Series",
    createdAt: "2026-11-18",
    imageKey: "paddlesPedals",
  },
  {
    id: "p-08",
    title: "کوسن و روکش ارگونومیک آلکانترا ایتالیایی با دوخت نارنجی",
    category: "صندلی اسپرت",
    brand: "Sparco",
    price: 22900000,
    originalPrice: null,
    rating: 4.5,
    reviews: 15,
    inStock: true,
    isNew: true,
    isBestseller: false,
    material: "آلکانترا",
    installType: "نصب فابریک",
    compatibility: "Universal Sport Seats",
    createdAt: "2026-12-10",
    imageKey: "cockpitHotspot",
  },
  {
    id: "p-09",
    title: "کیت رکاب نورانی LED با لوگو اختصاصی و سنسور درب",
    category: "نورپردازی محیطی",
    brand: "Brabus Style",
    price: 9800000,
    originalPrice: 11500000,
    rating: 4.7,
    reviews: 38,
    inStock: true,
    isNew: false,
    isBestseller: false,
    material: "آلومینیوم CNC",
    installType: "نصب تخصصی",
    compatibility: "Mercedes-Benz / Porsche",
    createdAt: "2026-08-29",
    imageKey: "cabinBuild",
  },
];

const CATEGORIES = [
  "فرمان و شیفتر",
  "صندلی اسپرت",
  "نورپردازی محیطی",
  "تریم فیبرکربن",
  "کفپوش و باکس",
  "گجت کاکپیت",
];

// Maps URL query params (slugs or Home/Categories names) to catalog categories
const CATEGORY_PARAM_MAP = {
  "steering-wheels": "فرمان و شیفتر",
  "فرمان و کنترل": "فرمان و شیفتر",
  "فرمان و شیفتر": "فرمان و شیفتر",
  "sport-seats": "صندلی اسپرت",
  "صندلی و چرم": "صندلی اسپرت",
  "صندلی اسپرت": "صندلی اسپرت",
  "ambient-lighting": "نورپردازی محیطی",
  "نورپردازی کابین": "نورپردازی محیطی",
  "نورپردازی محیطی": "نورپردازی محیطی",
  "dry-carbon-trim": "تریم فیبرکربن",
  "تریم کربن": "تریم فیبرکربن",
  "تریم فیبرکربن": "تریم فیبرکربن",
  "3d-mats-organizers": "کفپوش و باکس",
  "کفپوش و نظم‌دهنده": "کفپوش و باکس",
  "کفپوش و باکس": "کفپوش و باکس",
  "cockpit-gadgets": "گجت کاکپیت",
  "گجت و مالتی‌مدیا": "گجت کاکپیت",
  "گجت کاکپیت": "گجت کاکپیت",
};

const BRANDS = ["Apex Carbon", "Apex Motor", "Recaro", "Sparco", "Brabus Style"];

const MATERIALS = [
  "کربن خشک",
  "چرم ناپا",
  "آلکانترا",
  "آلومینیوم CNC",
  "فیبرنوری LED",
];

const INSTALL_TYPES = ["نصب فابریک", "نصب تخصصی"];

const SORT_OPTIONS = [
  { value: "featured", label: "پرفروش‌ترین و منتخب", icon: Flame },
  { value: "newest", label: "جدیدترین محصولات", icon: Sparkles },
  { value: "popular", label: "محبوب‌ترین (امتیاز)", icon: Star },
  { value: "price-asc", label: "ارزان‌ترین", icon: ArrowDownNarrowWide },
  { value: "price-desc", label: "گران‌ترین", icon: ArrowUpWideNarrow },
];

const MAX_CATALOG_PRICE = 140000000;

const faNum = (num) => new Intl.NumberFormat("fa-IR").format(num);
const formatPrice = (num) => faNum(num) + " تومان";

const VALID_SORT_VALUES = new Set(SORT_OPTIONS.map((opt) => opt.value));

function parseListParam(searchParams, keys, mapFn) {
  const seen = new Set();
  const result = [];
  for (const key of keys) {
    for (const raw of searchParams.getAll(key)) {
      for (const part of raw.split(",")) {
        const trimmed = part.trim();
        if (!trimmed) continue;
        const val = mapFn ? mapFn(trimmed) : trimmed;
        if (val && !seen.has(val)) {
          seen.add(val);
          result.push(val);
        }
      }
    }
  }
  return result;
}

// ==========================================
// MAIN COMPONENT
// ==========================================
export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Derive Search, Sort & Filter State directly from URL query params
  const searchQuery = searchParams.get("q") || "";
  const rawSort = searchParams.get("sort") || "featured";
  const sortBy = VALID_SORT_VALUES.has(rawSort) ? rawSort : "featured";
  const selectedCategories = useMemo(
    () => parseListParam(searchParams, ["category", "cat"], (v) => CATEGORY_PARAM_MAP[v]),
    [searchParams]
  );
  const selectedBrands = useMemo(
    () => parseListParam(searchParams, ["brand"], (v) => (BRANDS.includes(v) ? v : null)),
    [searchParams]
  );
  const selectedMaterials = useMemo(
    () => parseListParam(searchParams, ["material"], (v) => (MATERIALS.includes(v) ? v : null)),
    [searchParams]
  );
  const rawInstall = searchParams.get("install") || "all";
  const selectedInstall = INSTALL_TYPES.includes(rawInstall) ? rawInstall : "all";
  const rawMaxPrice = Number(searchParams.get("maxPrice"));
  const maxPrice =
    searchParams.has("maxPrice") && Number.isFinite(rawMaxPrice) && rawMaxPrice >= 0
      ? Math.min(rawMaxPrice, MAX_CATALOG_PRICE)
      : MAX_CATALOG_PRICE;
  const inStockParam = searchParams.get("inStock");
  const inStockOnly = inStockParam === "1" || inStockParam === "true";

  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'list'
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  // Interactive UI State
  const [wishlist, setWishlist] = useState([]);
  const [cartItems, setCartItems] = useState({}); // { [productId]: qty }
  const [recentlyAdded, setRecentlyAdded] = useState(null);

  // Document meta & scroll to top on mount
  useEffect(() => {
    document.documentElement.lang = "fa";
    document.documentElement.dir = "rtl";
    document.title = "فروشگاه قطعات پرفورمنس و کابین | اپکس موتور";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const updateParams = (mutator) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        mutator(next);
        return next;
      },
      { replace: true }
    );
  };

  const setSearchQuery = (value) => {
    updateParams((next) => {
      if (value) next.set("q", value);
      else next.delete("q");
    });
  };

  const setSortBy = (value) => {
    updateParams((next) => {
      if (value && value !== "featured") next.set("sort", value);
      else next.delete("sort");
    });
  };

  const setListParam = (key, values, extraKeysToClear = []) => {
    updateParams((next) => {
      for (const k of extraKeysToClear) next.delete(k);
      if (values.length > 0) next.set(key, values.join(","));
      else next.delete(key);
    });
  };

  const toggleCategory = (value) => {
    const nextValues = selectedCategories.includes(value)
      ? selectedCategories.filter((item) => item !== value)
      : [...selectedCategories, value];
    setListParam("category", nextValues, ["cat"]);
  };

  const toggleBrand = (value) => {
    const nextValues = selectedBrands.includes(value)
      ? selectedBrands.filter((item) => item !== value)
      : [...selectedBrands, value];
    setListParam("brand", nextValues);
  };

  const toggleMaterial = (value) => {
    const nextValues = selectedMaterials.includes(value)
      ? selectedMaterials.filter((item) => item !== value)
      : [...selectedMaterials, value];
    setListParam("material", nextValues);
  };

  const setSelectedInstall = (value) => {
    updateParams((next) => {
      if (value && value !== "all") next.set("install", value);
      else next.delete("install");
    });
  };

  const setMaxPrice = (value) => {
    updateParams((next) => {
      const num = Number(value);
      if (Number.isFinite(num) && num < MAX_CATALOG_PRICE) {
        next.set("maxPrice", String(num));
      } else {
        next.delete("maxPrice");
      }
    });
  };

  const setInStockOnly = (valueOrUpdater) => {
    const nextValue =
      typeof valueOrUpdater === "function" ? valueOrUpdater(inStockOnly) : valueOrUpdater;
    updateParams((next) => {
      if (nextValue) next.set("inStock", "1");
      else next.delete("inStock");
    });
  };

  const resetAllFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const handleAddToCart = (productId) => {
    setCartItems((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
    setRecentlyAdded(productId);
    setTimeout(() => {
      setRecentlyAdded((curr) => (curr === productId ? null : curr));
    }, 1500);
  };

  const updateCartQty = (productId, delta) => {
    setCartItems((prev) => {
      const nextQty = (prev[productId] || 0) + delta;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return { ...prev, [productId]: nextQty };
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  };

  const cartEntries = useMemo(
    () =>
      Object.entries(cartItems)
        .map(([id, qty]) => {
          const product = PRODUCTS.find((p) => p.id === id);
          return product ? { product, qty } : null;
        })
        .filter(Boolean),
    [cartItems]
  );

  const totalCartCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [cartEntries]
  );

  const totalCartPrice = useMemo(
    () =>
      cartEntries.reduce(
        (sum, entry) => sum + entry.product.price * entry.qty,
        0
      ),
    [cartEntries]
  );

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // Active filter count for badge & chips
  const activeFilterCount =
    selectedCategories.length +
    selectedBrands.length +
    selectedMaterials.length +
    (selectedInstall !== "all" ? 1 : 0) +
    (maxPrice < MAX_CATALOG_PRICE ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      const matchesSearch =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.material.toLowerCase().includes(q) ||
        product.compatibility.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);

      const matchesBrand =
        selectedBrands.length === 0 || selectedBrands.includes(product.brand);

      const matchesMaterial =
        selectedMaterials.length === 0 ||
        selectedMaterials.includes(product.material);

      const matchesInstall =
        selectedInstall === "all" || product.installType === selectedInstall;

      const matchesPrice = product.price <= maxPrice;
      const matchesStock = !inStockOnly || product.inStock;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand &&
        matchesMaterial &&
        matchesInstall &&
        matchesPrice &&
        matchesStock
      );
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "popular":
          return b.rating - a.rating || b.reviews - a.reviews;
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "featured":
        default:
          return (
            Number(b.isBestseller) - Number(a.isBestseller) || b.rating - a.rating
          );
      }
    });
  }, [
    searchQuery,
    selectedCategories,
    selectedBrands,
    selectedMaterials,
    selectedInstall,
    maxPrice,
    inStockOnly,
    sortBy,
  ]);

  // Reusable Filter Panel Content (Desktop Sidebar + Mobile Drawer)
  const renderFiltersContent = () => (
    <div className="space-y-7">
      {/* Availability Toggle */}
      <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
        <div className="flex items-center gap-2.5">
          <PackageCheck className="w-4 h-4 text-[#FF5A1F]" />
          <span className="text-sm font-medium text-zinc-200">
            فقط کالاهای موجود
          </span>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={inStockOnly}
          onClick={() => setInStockOnly((v) => !v)}
          className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
            inStockOnly ? "bg-[#FF5A1F]" : "bg-zinc-700"
          }`}
        >
          <span
            className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
              inStockOnly ? "left-1" : "right-1"
            }`}
          />
        </button>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-white">محدوده قیمت</h3>
          <span className="text-xs font-medium text-[#FF5A1F]">
            تا {formatPrice(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={10000000}
          max={MAX_CATALOG_PRICE}
          step={2000000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#FF5A1F] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-zinc-500 mt-1.5">
          <span>۱۰ میلیون</span>
          <span>۱۴۰ میلیون تومان</span>
        </div>
      </div>

      {/* Categories */}
      <div className="border-t border-white/[0.06] pt-6">
        <h3 className="text-sm font-bold text-white mb-3.5">دسته‌بندی</h3>
        <div className="space-y-2.5">
          {CATEGORIES.map((cat) => {
            const checked = selectedCategories.includes(cat);
            return (
              <label
                key={cat}
                className="flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCategory(cat)}
                    className="sr-only"
                  />
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                      checked
                        ? "bg-[#FF5A1F] border-[#FF5A1F] text-white"
                        : "border-zinc-600 group-hover:border-zinc-400"
                    }`}
                  >
                    {checked && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span
                    className={`text-sm transition-colors ${
                      checked
                        ? "text-white font-medium"
                        : "text-zinc-400 group-hover:text-zinc-200"
                    }`}
                  >
                    {cat}
                  </span>
                </div>
                <span className="text-xs text-zinc-600">
                  {faNum(PRODUCTS.filter((p) => p.category === cat).length)}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Brands */}
      <div className="border-t border-white/[0.06] pt-6">
        <h3 className="text-sm font-bold text-white mb-3.5">برند</h3>
        <div className="flex flex-wrap gap-2">
          {BRANDS.map((brand) => {
            const active = selectedBrands.includes(brand);
            return (
              <button
                key={brand}
                type="button"
                onClick={() => toggleBrand(brand)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                  active
                    ? "bg-[#FF5A1F]/15 border-[#FF5A1F] text-[#FF7A45]"
                    : "bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20"
                }`}
              >
                {brand}
              </button>
            );
          })}
        </div>
      </div>

      {/* Material Attribute */}
      <div className="border-t border-white/[0.06] pt-6">
        <h3 className="text-sm font-bold text-white mb-3.5">متریال ساخت</h3>
        <div className="flex flex-wrap gap-2">
          {MATERIALS.map((mat) => {
            const active = selectedMaterials.includes(mat);
            return (
              <button
                key={mat}
                type="button"
                onClick={() => toggleMaterial(mat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                  active
                    ? "bg-[#FF5A1F] border-[#FF5A1F] text-white"
                    : "bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white"
                }`}
              >
                {mat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Installation Type */}
      <div className="border-t border-white/[0.06] pt-6">
        <h3 className="text-sm font-bold text-white mb-3.5">نوع نصب</h3>
        <div className="grid grid-cols-3 gap-2">
          {["all", ...INSTALL_TYPES].map((type) => {
            const active = selectedInstall === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedInstall(type)}
                className={`py-2 px-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                  active
                    ? "bg-white text-black border-white font-bold"
                    : "bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white"
                }`}
              >
                {type === "all" ? "همه" : type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reset Button */}
      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="w-full py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-zinc-300 flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          حذف همه فیلترها ({faNum(activeFilterCount)})
        </button>
      )}
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir="rtl"
        className="min-h-screen bg-[#070709] text-white selection:bg-[#FF5A1F]/30"
        style={{ fontFamily: "'Vazirmatn', system-ui, sans-serif" }}
      >
        {/* SHARED STICKY HEADER */}
        <ApexHeader
          position="sticky"
          cartCount={totalCartCount}
          onCartClick={() => setCartOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder="جستجوی قطعه، برند، متریال یا خودرو (مثلاً کربن، BMW، فرمان)..."
        />

        {/* PAGE TITLE & BREADCRUMB */}
        <section className="relative border-b border-white/[0.06] py-10 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/3 w-[440px] h-[220px] rounded-full bg-[#FF5A1F]/12 blur-[130px]"
          />
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
            <nav className="flex items-center gap-2 text-xs text-zinc-400 mb-3">
              <Link to="/" className="hover:text-white transition-colors">
                صفحه اصلی
              </Link>
              <ChevronLeft className="w-3.5 h-3.5 text-zinc-600" />
              <Link
                to="/categories"
                className="hover:text-white transition-colors"
              >
                دسته‌بندی‌ها
              </Link>
              <ChevronLeft className="w-3.5 h-3.5 text-zinc-600" />
              <span className="text-[#FF5A1F] font-medium">فروشگاه قطعات</span>
            </nav>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                  فروشگاه قطعات پرفورمنس و کابین
                </h1>
                <p className="text-sm text-zinc-400 mt-2">
                  تضمین اصالت، نصب فابریک و ارسال اکسپرس برای خودروهای اسپرت و لوکس
                </p>
              </div>
              <div className="text-xs text-zinc-400">
                نمایش{" "}
                <span className="text-white font-bold">
                  {faNum(filteredProducts.length)}
                </span>{" "}
                محصول از {faNum(PRODUCTS.length)}
              </div>
            </div>
          </div>
        </section>

        {/* MAIN CONTENT: SIDEBAR + PRODUCT GRID */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* DESKTOP FILTER SIDEBAR */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-28 p-6 rounded-3xl bg-[#111114] border border-white/[0.08]">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.06]">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <SlidersHorizontal className="w-4 h-4 text-[#FF5A1F]" />
                <span>فیلترهای پیشرفته</span>
              </div>
              {activeFilterCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#FF5A1F]/15 text-[#FF5A1F] text-[11px] font-bold">
                  {faNum(activeFilterCount)} فعال
                </span>
              )}
            </div>
            {renderFiltersContent()}
          </aside>

          {/* PRODUCTS COLUMN */}
          <main className="lg:col-span-9">
            {/* TOOLBAR: MOBILE FILTER BTN + SORT + VIEW MODE */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#111114] border border-white/[0.08] mb-6">
              <div className="flex items-center gap-3">
                {/* Mobile Filter Trigger */}
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-semibold text-white cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#FF5A1F]" />
                  <span>فیلترها</span>
                  {activeFilterCount > 0 && (
                    <span className="w-5 h-5 rounded-full bg-[#FF5A1F] text-white text-[10px] flex items-center justify-center">
                      {faNum(activeFilterCount)}
                    </span>
                  )}
                </button>

                {/* Sort Dropdown (Radix UI Select) */}
                <div className="flex items-center gap-2.5">
                  <ArrowUpDown className="w-4 h-4 text-[#FF5A1F] hidden sm:block shrink-0" />
                  <span className="text-xs font-medium text-zinc-400 hidden sm:inline whitespace-nowrap">
                    مرتب‌سازی:
                  </span>
                  <Select dir="rtl" value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger
                      aria-label="مرتب‌سازی محصولات"
                      className="h-10 min-w-[188px] sm:min-w-[208px] rounded-xl bg-[#070709] border-white/10 px-3.5 text-xs font-semibold text-white hover:border-white/25 focus:border-[#FF5A1F] focus:ring-2 focus:ring-[#FF5A1F]/20 data-[state=open]:border-[#FF5A1F] data-[state=open]:ring-2 data-[state=open]:ring-[#FF5A1F]/20 transition-all [&>svg]:text-zinc-400 data-[state=open]:[&>svg]:text-[#FF5A1F] cursor-pointer"
                    >
                      <SelectValue placeholder="انتخاب ترتیب نمایش" />
                    </SelectTrigger>
                    <SelectContent
                      dir="rtl"
                      position="popper"
                      sideOffset={8}
                      align="start"
                      className="min-w-[220px] rounded-2xl bg-[#111114]/95 backdrop-blur-xl border border-white/[0.1] p-1.5 text-white shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
                      style={{ fontFamily: "'Vazirmatn', system-ui, sans-serif" }}
                    >
                      {SORT_OPTIONS.map((opt) => {
                        const OptIcon = opt.icon;
                        return (
                          <SelectItem
                            key={opt.value}
                            value={opt.value}
                            className="rounded-xl py-2.5 ps-3 pe-9 text-xs font-medium text-zinc-300 transition-colors focus:bg-white/[0.06] focus:text-white data-[highlighted]:bg-white/[0.06] data-[highlighted]:text-white data-[state=checked]:bg-[#FF5A1F]/12 data-[state=checked]:text-[#FF7A45] data-[state=checked]:font-semibold [&>span:first-child]:text-[#FF5A1F]"
                          >
                            <span className="inline-flex items-center gap-2">
                              <OptIcon className="w-3.5 h-3.5 shrink-0 opacity-80" />
                              <span>{opt.label}</span>
                            </span>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Grid / List View Switcher (Desktop only; mobile uses fixed horizontal card layout) */}
              <div className="hidden sm:flex items-center gap-1 p-1 rounded-xl bg-[#070709] border border-white/[0.08]">
                <button
                  type="button"
                  aria-label="نمای شبکه‌ای"
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-[#FF5A1F] text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="نمای لیستی"
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    viewMode === "list"
                      ? "bg-[#FF5A1F] text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* ACTIVE FILTER CHIPS */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {selectedCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5A1F]/15 border border-[#FF5A1F]/30 text-xs text-[#FF8A5C] hover:bg-[#FF5A1F]/25 cursor-pointer"
                  >
                    <span>{cat}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
                {selectedBrands.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => toggleBrand(brand)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs text-zinc-200 hover:bg-white/10 cursor-pointer"
                  >
                    <span>برند: {brand}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
                {selectedMaterials.map((mat) => (
                  <button
                    key={mat}
                    type="button"
                    onClick={() => toggleMaterial(mat)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs text-zinc-200 hover:bg-white/10 cursor-pointer"
                  >
                    <span>{mat}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
                {selectedInstall !== "all" && (
                  <button
                    type="button"
                    onClick={() => setSelectedInstall("all")}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs text-zinc-200 hover:bg-white/10 cursor-pointer"
                  >
                    <span>{selectedInstall}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
                {maxPrice < MAX_CATALOG_PRICE && (
                  <button
                    type="button"
                    onClick={() => setMaxPrice(MAX_CATALOG_PRICE)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs text-zinc-200 hover:bg-white/10 cursor-pointer"
                  >
                    <span>تا {formatPrice(maxPrice)}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
                {inStockOnly && (
                  <button
                    type="button"
                    onClick={() => setInStockOnly(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-300 cursor-pointer"
                  >
                    <span>فقط موجود</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs text-zinc-400 hover:text-[#FF5A1F] underline underline-offset-4 mr-1 cursor-pointer"
                >
                  پاک کردن همه
                </button>
              </div>
            )}

            {/* PRODUCT GRID / LIST */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 px-6 text-center rounded-3xl bg-[#111114] border border-white/[0.08]">
                <p className="text-lg font-bold text-white mb-2">
                  محصولی با این مشخصات پیدا نشد
                </p>
                <p className="text-sm text-zinc-400 mb-6">
                  فیلترها یا عبارت جستجو را تغییر دهید تا نتایج بیشتری نمایش داده شود.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-6 py-2.5 rounded-full bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  نمایش همه محصولات
                </button>
              </div>
            ) : (
              <M.div
                layout
                className={
                  viewMode === "grid"
                    ? "flex flex-col gap-3.5 sm:grid sm:grid-cols-2 xl:grid-cols-3 sm:gap-6"
                    : "flex flex-col gap-3.5 sm:gap-5"
                }
              >
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => {
                    const isWishlisted = wishlist.includes(product.id);
                    const isAdded = recentlyAdded === product.id;

                    return (
                      <M.article
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className={`group rounded-2xl sm:rounded-3xl bg-[#111114] border border-white/[0.08] hover:border-[#FF5A1F]/40 overflow-hidden transition-all duration-300 shadow-[0_12px_40px_rgba(0,0,0,0.45)] flex flex-row ${
                          viewMode === "list" ? "sm:flex-row" : "sm:flex-col"
                        }`}
                      >
                        {/* Product Image */}
                        <Link
                          to={`/product/${product.id}`}
                          className={`relative block overflow-hidden bg-black w-[36%] min-w-[116px] max-w-[156px] shrink-0 self-stretch ${
                            viewMode === "list"
                              ? "sm:w-64 sm:max-w-none sm:aspect-auto"
                              : "sm:w-full sm:max-w-none sm:aspect-[4/3]"
                          }`}
                        >
                          <img
                            src={image(product.imageKey)}
                            alt={product.title}
                            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                              !product.inStock ? "opacity-50 grayscale" : ""
                            }`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#111114]/80 via-transparent to-black/30 sm:from-[#111114]" />

                          {/* Top Badges */}
                          <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 flex flex-wrap gap-1.5">
                            {product.isNew && (
                              <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#FF5A1F] text-white text-[9px] sm:text-[10px] font-bold">
                                جدید
                              </span>
                            )}
                            {!product.inStock && (
                              <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-zinc-900/90 border border-white/15 text-zinc-300 text-[9px] sm:text-[10px] font-semibold">
                                ناموجود
                              </span>
                            )}
                          </div>

                          {/* Wishlist Button */}
                          <button
                            type="button"
                            aria-label="افزودن به علاقه‌مندی‌ها"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              toggleWishlist(product.id);
                            }}
                            className={`absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full backdrop-blur-md border flex items-center justify-center transition-colors cursor-pointer ${
                              isWishlisted
                                ? "bg-[#FF5A1F] border-[#FF5A1F] text-white"
                                : "bg-black/50 border-white/15 text-zinc-300 hover:text-white"
                            }`}
                          >
                            <Heart
                              className={`w-3.5 h-3.5 ${
                                isWishlisted ? "fill-current" : ""
                              }`}
                            />
                          </button>
                        </Link>

                        {/* Product Details */}
                        <div className="p-3.5 sm:p-5 flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] text-zinc-400 mb-1.5 sm:mb-2">
                              <span className="text-[#FF7A45] font-semibold truncate">
                                {product.brand}
                              </span>
                              <span className="inline-flex items-center gap-1 text-zinc-300 shrink-0">
                                <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 fill-amber-400" />
                                {faNum(product.rating)}
                                <span className="text-zinc-500">
                                  ({faNum(product.reviews)})
                                </span>
                              </span>
                            </div>

                            <Link to={`/product/${product.id}`}>
                              <h2 className="text-[13px] sm:text-[15px] font-bold text-white leading-snug mb-2.5 sm:mb-3 line-clamp-2 group-hover:text-[#FF7A45] transition-colors">
                                {product.title}
                              </h2>
                            </Link>

                            {/* Attribute Pills */}
                            <div className="flex flex-wrap gap-1.5 mb-3 sm:mb-5">
                              <span className="px-2.5 py-0.5 sm:py-1 rounded-full sm:rounded-lg bg-white/[0.04] border border-white/[0.08] text-[10px] sm:text-[11px] text-zinc-300">
                                {product.material}
                              </span>
                              <span className="px-2.5 py-0.5 sm:py-1 rounded-full sm:rounded-lg bg-white/[0.04] border border-white/[0.08] text-[10px] sm:text-[11px] text-zinc-400">
                                {product.installType}
                              </span>
                            </div>
                          </div>

                          {/* Price & Add to Cart */}
                          <div className="pt-3 sm:pt-4 border-t border-white/[0.06] flex items-center sm:items-end justify-between gap-2 sm:gap-3">
                            <div className="min-w-0">
                              {product.originalPrice && (
                                <div className="text-[10px] sm:text-[11px] text-zinc-500 line-through truncate">
                                  {formatPrice(product.originalPrice)}
                                </div>
                              )}
                              <div className="text-[13px] sm:text-base font-extrabold text-white whitespace-nowrap">
                                {formatPrice(product.price)}
                              </div>
                            </div>

                            <button
                              type="button"
                              disabled={!product.inStock}
                              onClick={() => handleAddToCart(product.id)}
                              className={`inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                                isAdded
                                  ? "bg-emerald-500 text-white"
                                  : "bg-[#FF5A1F] hover:bg-[#ff6d38] text-white shadow-[0_6px_20px_rgba(255,90,31,0.28)]"
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>اضافه شد</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingBag className="w-3.5 h-3.5" />
                                  <span>افزودن</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </M.article>
                    );
                  })}
                </AnimatePresence>
              </M.div>
            )}
          </main>
        </div>

        {/* MOBILE FILTER DRAWER */}
        <AnimatePresence>
          {mobileFiltersOpen && (
            <>
              <M.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileFiltersOpen(false)}
                className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40 lg:hidden"
              />
              <M.aside
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 28, stiffness: 260 }}
                className="fixed top-0 right-0 bottom-0 w-80 max-w-[88vw] bg-[#111114] border-l border-white/10 z-50 p-6 overflow-y-auto lg:hidden"
              >
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.08]">
                  <span className="text-sm font-bold text-white">
                    فیلترهای پیشرفته
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    className="p-1.5 rounded-lg bg-white/[0.06] text-zinc-300 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {renderFiltersContent()}
              </M.aside>
            </>
          )}
        </AnimatePresence>

        {/* SLIDE-OVER CART DRAWER */}
        <AnimatePresence>
          {cartOpen && (
            <>
              <M.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setCartOpen(false)}
                className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40"
              />
              <M.aside
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 28, stiffness: 260 }}
                className="fixed top-0 left-0 bottom-0 w-96 max-w-[92vw] bg-[#111114] border-r border-white/10 z-50 flex flex-col"
              >
                <div className="flex items-center justify-between p-6 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="w-5 h-5 text-[#FF5A1F]" />
                    <span className="text-sm font-bold text-white">
                      سبد خرید ({faNum(totalCartCount)})
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label="بستن سبد خرید"
                    onClick={() => setCartOpen(false)}
                    className="p-1.5 rounded-lg bg-white/[0.06] text-zinc-300 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {cartEntries.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                      <ShoppingBag className="w-10 h-10 text-zinc-600 mb-3" />
                      <p className="text-sm font-semibold text-zinc-300">
                        سبد خرید شما خالی است
                      </p>
                      <p className="text-xs text-zinc-500 mt-1">
                        محصولات مورد نظر را از فروشگاه اضافه کنید.
                      </p>
                    </div>
                  ) : (
                    cartEntries.map(({ product, qty }) => (
                      <div
                        key={product.id}
                        className="flex gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.07]"
                      >
                        <img
                          src={image(product.imageKey)}
                          alt={product.title}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 bg-black"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold text-white line-clamp-2 leading-snug mb-1">
                            {product.title}
                          </div>
                          <div className="text-xs font-semibold text-[#FF7A45] mb-2">
                            {formatPrice(product.price * qty)}
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="inline-flex items-center gap-2 rounded-lg bg-[#070709] border border-white/10 px-1.5 py-1">
                              <button
                                type="button"
                                aria-label="کاهش تعداد"
                                onClick={() => updateCartQty(product.id, -1)}
                                className="p-0.5 text-zinc-400 hover:text-white cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-bold text-white min-w-[16px] text-center">
                                {faNum(qty)}
                              </span>
                              <button
                                type="button"
                                aria-label="افزایش تعداد"
                                onClick={() => updateCartQty(product.id, 1)}
                                className="p-0.5 text-zinc-400 hover:text-white cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button
                              type="button"
                              aria-label="حذف از سبد"
                              onClick={() => removeFromCart(product.id)}
                              className="p-1.5 text-zinc-500 hover:text-red-400 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {cartEntries.length > 0 && (
                  <div className="p-6 border-t border-white/[0.08] space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-zinc-400">جمع کل:</span>
                      <span className="font-extrabold text-white">
                        {formatPrice(totalCartPrice)}
                      </span>
                    </div>
                    <Link
                      to="/payment-flow"
                      onClick={() => {
                        try {
                          const synced = cartEntries.map(({ product, qty }) => ({
                            id: product.id,
                            title: product.title,
                            brand: product.brand,
                            variant: product.shortSpec || product.category,
                            price: product.price,
                            quantity: qty,
                            imageKey: product.imageKey,
                          }));
                          localStorage.setItem('apex_motor_cart_v1', JSON.stringify(synced));
                        } catch {
                          // Ignore storage errors
                        }
                        setCartOpen(false);
                      }}
                      className="w-full py-3 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-xs font-bold flex items-center justify-center transition-colors shadow-[0_8px_24px_rgba(255,90,31,0.3)]"
                    >
                      ادامه و تکمیل خرید
                    </Link>
                  </div>
                )}
              </M.aside>
            </>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
