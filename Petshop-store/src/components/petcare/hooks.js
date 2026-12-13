/**
 * Landing-page data hooks.
 *
 * Catalog and cart prefer the Joorchin ecommerce plugin (delivered SDK +
 * platform cart provider). While the plugin is not installed for this app the
 * page falls back to the showcase catalog and a browser-local preview cart, so
 * the design can be reviewed before the store is connected. Nothing here ever
 * reports a write as successful when the backend did not accept it.
 */
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useCategories, useProducts } from "@/api/plugins/ecommerce";
import { platformConfig } from "@/config/plugins";
import { CartContext } from "@/lib/cart-context";
import { DEMO_PRODUCTS, PRODUCT_DETAILS } from "@/content/petcare";

export const SHOP_ENABLED = platformConfig?.enabledPlugins?.ecommerce === true;
export const AUTH_ENABLED = platformConfig?.enabledPlugins?.auth === true;

const LOCAL_CART_KEY = "petcare_cart_v1";
const WISHLIST_KEY = "petcare_wishlist_v1";

function readJson(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : fallback;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode / quota — the in-memory state still works */
  }
}

/* -------------------------------------------------------------------------- */
/* Catalog                                                                     */
/* -------------------------------------------------------------------------- */

const GROUP_KEYWORDS = {
  dry: ["dry", "kibble", "seed", "pellet", "خشک", "کیبل", "غذای خشک", "دانه", "پلت"],
  dog: ["dog", "puppy", "سگ", "توله"],
  cat: ["cat", "kitten", "گربه", "بچه‌گربه"],
  bird: ["bird", "parrot", "canary", "budgie", "cockatiel", "پرنده", "پرندگان", "طوطی", "قناری", "مرغ عشق", "عروس هلندی", "قفس"],
  "small-pet": ["rabbit", "hamster", "guinea", "fish", "turtle", "خرگوش", "همستر", "خوکچه", "جوندگان", "ماهی", "لاک‌پشت"],
  accessories: [
    "accessor",
    "toy",
    "collar",
    "leash",
    "harness",
    "bed",
    "bowl",
    "cage",
    "scratcher",
    "litter",
    "groom",
    "hygiene",
    "shampoo",
    "لوازم",
    "اسباب‌بازی",
    "قلاده",
    "ظرف",
    "جای خواب",
    "بهداشت",
    "شامپو",
    "قفس",
    "اسکرچر",
    "خاک",
  ],
};

/** Best-effort mapping of a server product row onto the landing filter tabs. */
function inferGroups(row, categoryName) {
  const haystack = [row.title, row.description, categoryName, ...(row.tags || [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return Object.entries(GROUP_KEYWORDS)
    .filter(([, words]) => words.some((word) => haystack.includes(word)))
    .map(([id]) => id);
}

function mapServerProduct(row, categoryName) {
  const images = Array.isArray(row.images) ? row.images : row.image ? [row.image] : [];
  return {
    id: row._id,
    title: row.title,
    categoryLabel: categoryName || "",
    description: row.description || "",
    price: Number(row.price) || 0,
    compareAtPrice: Number(row.compareAtPrice) || 0,
    currency: row.currency || "IRR",
    images,
    groups: inferGroups(row, categoryName),
    stock: row.stock,
    tags: Array.isArray(row.tags) ? row.tags : [],
  };
}

/**
 * Products for the landing page.
 * @returns {{mode: 'server'|'demo', products: Array<object>, loading: boolean, error: Error|null}}
 */
export function useCatalog() {
  const productsQuery = useProducts({ sort: "-created_at", limit: 12 }, { enabled: SHOP_ENABLED });
  const categoriesQuery = useCategories({}, { enabled: SHOP_ENABLED });

  const products = useMemo(() => {
    if (!SHOP_ENABLED) return DEMO_PRODUCTS;
    const names = new Map((categoriesQuery.data || []).map((row) => [row._id, row.name]));
    return (productsQuery.data || []).map((row) => mapServerProduct(row, names.get(row.categoryId)));
  }, [productsQuery.data, categoriesQuery.data]);

  return {
    mode: SHOP_ENABLED ? "server" : "demo",
    products,
    loading: SHOP_ENABLED && productsQuery.isLoading,
    error: SHOP_ENABLED ? productsQuery.error || null : null,
  };
}

/**
 * One product for the dedicated product page.
 *
 * Demo mode: the showcase row plus its `PRODUCT_DETAILS` extras.
 * Server mode: the live row is authoritative; extras are attached by id, so a
 * product created in Joorchin still renders (without editorial content) instead
 * of 404-ing.
 *
 * @returns {{product: object|null, detail: object|null, mode: 'server'|'demo', loading: boolean, error: Error|null}}
 */
export function useProductDetail(slug) {
  const catalog = useCatalog();

  const row = useMemo(
    () => (catalog.products || []).find((product) => product.id === slug) || null,
    [catalog.products, slug],
  );

  return {
    product: row,
    detail: row ? PRODUCT_DETAILS[row.id] || null : null,
    mode: catalog.mode,
    loading: catalog.loading,
    error: catalog.error,
  };
}

/* -------------------------------------------------------------------------- */
/* Cart                                                                        */
/* -------------------------------------------------------------------------- */

function readLocalCart() {
  const rows = readJson(LOCAL_CART_KEY, []);
  if (!Array.isArray(rows)) return [];
  return rows.filter((row) => row && row.id && Number(row.qty) > 0);
}

/**
 * Unified cart for the landing page.
 * mode: 'server' (Joorchin cart), 'local' (preview cart while the plugin is
 * not installed) or 'unavailable' (plugin on, provider failed to load).
 */
export function usePetCart() {
  const platform = useContext(CartContext);
  const serverMode = Boolean(platform) && platform.unavailable !== true;
  const unavailable = Boolean(platform) && platform.unavailable === true;

  const [localItems, setLocalItems] = useState(readLocalCart);
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    if (serverMode || unavailable) return;
    writeJson(LOCAL_CART_KEY, localItems);
  }, [localItems, serverMode, unavailable]);

  const addItem = useCallback(
    async (product, qty = 1) => {
      if (serverMode) return platform.add(product.id, qty, product.variantId);
      if (unavailable) throw new Error("سبد خرید موقتاً در دسترس نیست. لطفاً دوباره تلاش کنید.");
      setLocalError("");
      setLocalItems((current) => {
        const index = current.findIndex((row) => row.id === product.id);
        if (index === -1) {
          return [
            ...current,
            {
              id: product.id,
              title: product.title,
              price: Number(product.price) || 0,
              currency: product.currency || "IRT",
              image: product.images?.[0] || "",
              qty,
            },
          ];
        }
        return current.map((row, i) => (i === index ? { ...row, qty: row.qty + qty } : row));
      });
      return undefined;
    },
    [platform, serverMode, unavailable],
  );

  const updateItem = useCallback(
    async (id, qty) => {
      if (serverMode) {
        if (qty <= 0) return platform.remove(id);
        return platform.update(id, qty);
      }
      if (unavailable) throw new Error("سبد خرید موقتاً در دسترس نیست. لطفاً دوباره تلاش کنید.");
      setLocalError("");
      setLocalItems((current) =>
        qty <= 0
          ? current.filter((row) => row.id !== id)
          : current.map((row) => (row.id === id ? { ...row, qty } : row)),
      );
      return undefined;
    },
    [platform, serverMode, unavailable],
  );

  const removeItem = useCallback(
    async (id) => {
      if (serverMode) return platform.remove(id);
      if (unavailable) throw new Error("سبد خرید موقتاً در دسترس نیست. لطفاً دوباره تلاش کنید.");
      setLocalError("");
      setLocalItems((current) => current.filter((row) => row.id !== id));
      return undefined;
    },
    [platform, serverMode, unavailable],
  );

  const items = useMemo(() => {
    if (serverMode) {
      return (platform.items || []).map((line) => {
        const price = Number(line.price ?? line.unitPrice ?? 0);
        const qty = Number(line.qty) || 0;
        return {
          id: line.lineId ?? line.productId,
          productId: line.productId,
          title: line.title,
          price,
          currency: line.currency || platform.currency,
          image: line.images?.[0] ?? line.image ?? "",
          qty,
          lineTotal: Number(line.lineTotal ?? price * qty),
        };
      });
    }
    if (unavailable) return [];
    return localItems.map((row) => ({ ...row, lineTotal: row.price * row.qty }));
  }, [platform, serverMode, unavailable, localItems]);

  const localSubtotal = useMemo(
    () => localItems.reduce((sum, row) => sum + row.price * row.qty, 0),
    [localItems],
  );

  return {
    mode: serverMode ? "server" : unavailable ? "unavailable" : "local",
    items,
    count: items.reduce((sum, row) => sum + row.qty, 0),
    subtotal: serverMode ? platform.subtotal || 0 : unavailable ? 0 : localSubtotal,
    total: serverMode ? platform.total || 0 : unavailable ? 0 : localSubtotal,
    currency: serverMode ? platform.currency || "IRR" : "IRT",
    loading: serverMode ? Boolean(platform.loading) : false,
    busy: serverMode ? Boolean(platform.mutating) : false,
    error: serverMode ? platform.error || "" : localError,
    addItem,
    updateItem,
    removeItem,
  };
}

/* -------------------------------------------------------------------------- */
/* Wishlist (browser-local)                                                    */
/* -------------------------------------------------------------------------- */

export function useWishlist() {
  const [ids, setIds] = useState(() => {
    const rows = readJson(WISHLIST_KEY, []);
    return Array.isArray(rows) ? rows.filter((id) => typeof id === "string") : [];
  });

  useEffect(() => {
    writeJson(WISHLIST_KEY, ids);
  }, [ids]);

  const toggle = useCallback((id) => {
    setIds((current) => (current.includes(id) ? current.filter((row) => row !== id) : [...current, id]));
  }, []);

  const has = useCallback((id) => ids.includes(id), [ids]);

  return { ids, count: ids.length, toggle, has };
}

/* -------------------------------------------------------------------------- */
/* Countdown                                                                   */
/* -------------------------------------------------------------------------- */

/** Milliseconds until the next local midnight — the "ends tonight" deadline. */
export function endOfToday() {
  const date = new Date();
  date.setHours(24, 0, 0, 0);
  return date.getTime();
}

export function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  const seconds = Math.floor(Math.max(0, target - now) / 1000);
  return {
    hours: Math.floor(seconds / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}
