// Client-side data layer: replicates src/lib/queries.ts over the in-memory seed.
// All functions are async to mirror the original query signatures, but resolve
// synchronously from plain arrays (no Drizzle/pg).
import {
  BRANDS,
  CATEGORIES,
  FITMENTS,
  PARTS,
  REVIEWS,
  VEHICLES,
  type Brand,
  type Category,
  type Fitment,
  type Part,
  type Review,
  type Vehicle,
} from "./seed";

export type { Brand, Category, Fitment, Part, Review, Vehicle };

export type CatalogPart = {
  id: number;
  sku: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
  priceCents: number;
  compareAtCents: number | null;
  rating: number;
  reviewCount: number;
  stock: number;
  partCondition: string;
  warrantyMonths: number;
  position: string;
  isFeatured: boolean;
  isDeal: boolean;
  categoryId: number;
  brandId: number;
  categorySlug: string;
  categoryName: string;
  categoryIcon: string;
  imageUrl: string;
  brandName: string;
  brandSlug: string;
  brandTier: string;
};

const categoryById = new Map(CATEGORIES.map((c) => [c.id, c]));
const brandById = new Map(BRANDS.map((b) => [b.id, b]));

function toCatalogPart(part: Part): CatalogPart {
  const category = categoryById.get(part.categoryId);
  const brand = brandById.get(part.brandId);
  return {
    id: part.id,
    sku: part.sku,
    slug: part.slug,
    name: part.name,
    subtitle: part.subtitle,
    description: part.description,
    features: part.features,
    specs: part.specs,
    priceCents: part.priceCents,
    compareAtCents: part.compareAtCents,
    rating: part.rating,
    reviewCount: part.reviewCount,
    stock: part.stock,
    partCondition: part.partCondition,
    warrantyMonths: part.warrantyMonths,
    position: part.position,
    isFeatured: part.isFeatured,
    isDeal: part.isDeal,
    categoryId: part.categoryId,
    brandId: part.brandId,
    categorySlug: category?.slug ?? "",
    categoryName: category?.name ?? "",
    categoryIcon: category?.icon ?? "",
    imageUrl: category?.imageUrl ?? "",
    brandName: brand?.name ?? "",
    brandSlug: brand?.slug ?? "",
    brandTier: brand?.tier ?? "",
  };
}

const ALL_PARTS = PARTS.map(toCatalogPart);

/* ------------------------------------------------------------------ */
/* Catalog browsing                                                    */
/* ------------------------------------------------------------------ */

export type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "newest" | "name";

export type CatalogFilters = {
  q?: string;
  category?: string;
  brand?: string[];
  condition?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  dealsOnly?: boolean;
  vehicleId?: number;
  sort?: SortKey;
  page?: number;
  perPage?: number;
};

function matchFilters(part: CatalogPart, filters: CatalogFilters): boolean {
  if (filters.q) {
    const term = filters.q.trim().toLowerCase();
    const haystack = `${part.name} ${part.sku} ${part.brandName} ${part.categoryName} ${part.position}`.toLowerCase();
    if (!haystack.includes(term)) return false;
  }
  if (filters.category && part.categorySlug !== filters.category) return false;
  if (filters.brand && filters.brand.length > 0 && !filters.brand.includes(part.brandSlug)) return false;
  if (filters.condition && part.partCondition !== filters.condition) return false;
  if (typeof filters.minPrice === "number" && part.priceCents < filters.minPrice) return false;
  if (typeof filters.maxPrice === "number" && part.priceCents > filters.maxPrice) return false;
  if (filters.inStock && part.stock < 1) return false;
  if (filters.dealsOnly && !part.isDeal) return false;
  if (filters.vehicleId) {
    const ok = FITMENTS.some((f) => f.partId === part.id && f.vehicleId === filters.vehicleId);
    if (!ok) return false;
  }
  return true;
}

function orderFor(parts: CatalogPart[], sort: SortKey | undefined): CatalogPart[] {
  const arr = [...parts];
  switch (sort) {
    case "price-asc":
      return arr.sort((a, b) => a.priceCents - b.priceCents);
    case "price-desc":
      return arr.sort((a, b) => b.priceCents - a.priceCents);
    case "rating":
      return arr.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "name":
      return arr.sort((a, b) => a.name.localeCompare(b.name));
    case "newest":
      // newest approximated by descending id
      return arr.sort((a, b) => b.id - a.id);
    default:
      return arr.sort(
        (a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating || b.reviewCount - a.reviewCount,
      );
  }
}

export async function listParts(filters: CatalogFilters) {
  const page = Math.max(1, filters.page ?? 1);
  const perPage = filters.perPage ?? 12;
  const filtered = ALL_PARTS.filter((part) => matchFilters(part, filters));
  const ordered = orderFor(filtered, filters.sort);
  const total = ordered.length;
  const items = ordered.slice((page - 1) * perPage, page * perPage);
  return {
    items,
    total,
    page,
    perPage,
    pages: Math.max(1, Math.ceil(total / perPage)),
  };
}

export async function getFeaturedParts(limit = 8): Promise<CatalogPart[]> {
  return ALL_PARTS.filter((p) => p.isFeatured).sort((a, b) => b.rating - a.rating).slice(0, limit);
}

export async function getDeals(limit = 4): Promise<CatalogPart[]> {
  return ALL_PARTS.filter((p) => p.isDeal).sort((a, b) => (b.compareAtCents ?? 0) - (a.compareAtCents ?? 0)).slice(0, limit);
}

export async function getTopRated(limit = 4): Promise<CatalogPart[]> {
  return ALL_PARTS.slice().sort((a, b) => b.reviewCount - a.reviewCount).slice(0, limit);
}

export async function getPartsByCategory(slug: string, limit = 4): Promise<CatalogPart[]> {
  return ALL_PARTS.filter((p) => p.categorySlug === slug).sort((a, b) => b.rating - a.rating).slice(0, limit);
}

export async function getPartBySlug(slug: string): Promise<CatalogPart | null> {
  return ALL_PARTS.find((p) => p.slug === slug) ?? null;
}

export async function getRelatedParts(partId: number, categoryId: number, limit = 4): Promise<CatalogPart[]> {
  return ALL_PARTS.filter((p) => p.categoryId === categoryId && p.id !== partId)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

export async function searchSuggestions(term: string, limit = 6): Promise<CatalogPart[]> {
  if (!term.trim()) return [];
  const like = term.trim().toLowerCase();
  return ALL_PARTS.filter((p) =>
    `${p.name} ${p.brandName} ${p.categoryName}`.toLowerCase().includes(like),
  )
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, limit);
}

/* ------------------------------------------------------------------ */
/* Taxonomy                                                            */
/* ------------------------------------------------------------------ */

export async function getCategories(): Promise<Category[]> {
  return [...CATEGORIES].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getBrands(): Promise<Brand[]> {
  return [...BRANDS].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getCategory(slug: string): Promise<Category | null> {
  return CATEGORIES.find((c) => c.slug === slug) ?? null;
}

export async function getBrandBySlug(slug: string): Promise<Brand | null> {
  return BRANDS.find((b) => b.slug === slug) ?? null;
}

export async function getCategoryCounts(): Promise<Map<string, number>> {
  const counts = new Map<string, number>();
  for (const p of PARTS) {
    const cat = categoryById.get(p.categoryId);
    if (!cat) continue;
    counts.set(cat.slug, (counts.get(cat.slug) ?? 0) + 1);
  }
  return counts;
}

export async function getBrandCounts(): Promise<Map<string, number>> {
  const counts = new Map<string, number>();
  for (const p of PARTS) {
    const brand = brandById.get(p.brandId);
    if (!brand) continue;
    counts.set(brand.slug, (counts.get(brand.slug) ?? 0) + 1);
  }
  return counts;
}

export async function getPriceBounds() {
  let min = Infinity;
  let max = -Infinity;
  for (const p of PARTS) {
    if (p.priceCents < min) min = p.priceCents;
    if (p.priceCents > max) max = p.priceCents;
  }
  return { min: Number.isFinite(min) ? min : 0, max: Number.isFinite(max) ? max : 100000 };
}

/* ------------------------------------------------------------------ */
/* Garage / fitment                                                    */
/* ------------------------------------------------------------------ */

export async function getVehicleCatalog() {
  const rows = [...VEHICLES].sort((a, b) => a.make.localeCompare(b.make) || a.model.localeCompare(b.model));
  const makes = new Map<
    string,
    { model: string; make: string; yearFrom: number; yearTo: number; engine: string; id: number }[]
  >();
  for (const row of rows) {
    const list = makes.get(row.make) ?? [];
    list.push({
      model: row.model,
      make: row.make,
      yearFrom: row.yearFrom,
      yearTo: row.yearTo,
      engine: row.engine,
      id: row.id,
    });
    makes.set(row.make, list);
  }
  return { makes, total: rows.length };
}

export async function findVehicleById(id: number): Promise<Vehicle | null> {
  return VEHICLES.find((v) => v.id === id) ?? null;
}

export async function findVehicle(make: string, model: string, year: number): Promise<Vehicle | null> {
  const vehicle = VEHICLES.find((v) => v.make === make && v.model === model);
  if (!vehicle) return null;
  if (year < vehicle.yearFrom || year > vehicle.yearTo) return null;
  return vehicle;
}

export async function getFitmentForPart(partId: number) {
  return FITMENTS.filter((f) => f.partId === partId)
    .map((f) => {
      const v = VEHICLES.find((x) => x.id === f.vehicleId);
      return v
        ? { id: v.id, make: v.make, model: v.model, yearFrom: v.yearFrom, yearTo: v.yearTo, engine: v.engine, notes: f.notes }
        : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => a.make.localeCompare(b.make) || a.model.localeCompare(b.model));
}

export async function getPartsForVehicle(vehicleId: number, limit = 24): Promise<CatalogPart[]> {
  const partIds = new Set(FITMENTS.filter((f) => f.vehicleId === vehicleId).map((f) => f.partId));
  return ALL_PARTS.filter((p) => partIds.has(p.id))
    .sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating)
    .slice(0, limit);
}

export async function getVehicleCategoryCounts(vehicleId: number) {
  const counts = new Map<string, { slug: string; name: string; icon: string; value: number }>();
  for (const f of FITMENTS) {
    if (f.vehicleId !== vehicleId) continue;
    const part = PARTS.find((p) => p.id === f.partId);
    if (!part) continue;
    const cat = categoryById.get(part.categoryId);
    if (!cat) continue;
    const key = cat.slug;
    const entry = counts.get(key) ?? { slug: cat.slug, name: cat.name, icon: cat.icon, value: 0 };
    entry.value += 1;
    counts.set(key, entry);
  }
  return [...counts.values()];
}

export async function getFitmentCount(vehicleId: number) {
  return FITMENTS.filter((f) => f.vehicleId === vehicleId).length;
}

/* ------------------------------------------------------------------ */
/* Reviews                                                             */
/* ------------------------------------------------------------------ */

export async function getReviewsForPart(partId: number): Promise<Review[]> {
  return REVIEWS.filter((r) => r.partId === partId).sort((a, b) => b.id - a.id).slice(0, 20);
}

export async function getRecentReviews(limit = 6) {
  return REVIEWS.filter((r) => r.rating >= 5)
    .sort((a, b) => b.id - a.id)
    .slice(0, limit)
    .map((r) => {
      const part = PARTS.find((p) => p.id === r.partId);
      return {
        id: r.id,
        author: r.author,
        rating: r.rating,
        title: r.title,
        body: r.body,
        partName: part?.name ?? "",
        partSlug: part?.slug ?? "",
      };
    });
}

/* ------------------------------------------------------------------ */
/* Cart                                                                */
/* ------------------------------------------------------------------ */

export type CartLine = {
  id: number;
  partId: number;
  quantity: number;
  slug: string;
  name: string;
  sku: string;
  subtitle: string;
  priceCents: number;
  compareAtCents: number | null;
  stock: number;
  imageUrl: string;
  categoryName: string;
  brandName: string;
  lineTotalCents: number;
};

export function getCartLines(sessionId: string | null): CartLine[] {
  if (!sessionId) return [];
  const cart = getCartStore().get(sessionId) ?? [];
  return cart.map((line) => {
    const part = PARTS.find((p) => p.id === line.partId);
    const category = part ? categoryById.get(part.categoryId) : undefined;
    const brand = part ? brandById.get(part.brandId) : undefined;
    return {
      id: line.id,
      partId: line.partId,
      quantity: line.quantity,
      slug: part?.slug ?? "",
      name: part?.name ?? "",
      sku: part?.sku ?? "",
      subtitle: part?.subtitle ?? "",
      priceCents: part?.priceCents ?? 0,
      compareAtCents: part?.compareAtCents ?? null,
      stock: part?.stock ?? 0,
      imageUrl: category?.imageUrl ?? "",
      categoryName: category?.name ?? "",
      brandName: brand?.name ?? "",
      lineTotalCents: (part?.priceCents ?? 0) * line.quantity,
    };
  });
}

export async function getCartCount(sessionId: string | null) {
  return getCartLines(sessionId).reduce((total, item) => total + item.quantity, 0);
}

/* ------------------------------------------------------------------ */
/* Orders                                                              */
/* ------------------------------------------------------------------ */

export async function getOrderByNumber(orderNumber: string) {
  const order = getOrderStore().find((o) => o.orderNumber === orderNumber.trim().toUpperCase());
  if (!order) return null;
  const items = order.items.map((item) => ({
    ...item,
  }));
  return { order, items };
}

export async function getRecentOrders(limit = 6) {
  return [...getOrderStore()].sort((a, b) => b.id - a.id).slice(0, limit);
}

/* ------------------------------------------------------------------ */
/* Site-wide stats                                                     */
/* ------------------------------------------------------------------ */

export async function getSiteStats() {
  const avgRating = PARTS.length ? PARTS.reduce((s, p) => s + p.rating, 0) / PARTS.length : 0;
  return {
    parts: PARTS.length,
    brands: BRANDS.length,
    vehicles: VEHICLES.length,
    reviews: REVIEWS.length,
    orders: getOrderStore().length,
    avgRating: Math.round(avgRating * 10) / 10,
  };
}

/* ------------------------------------------------------------------ */
/* Mutable stores (cart + orders) — in-memory, seeded empty           */
/* ------------------------------------------------------------------ */

type CartStoreLine = { id: number; partId: number; quantity: number };
export type OrderRecord = {
  id: number;
  orderNumber: string;
  sessionId: string;
  customerName: string;
  email: string;
  phone: string;
  company: string;
  address1: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  shippingMethod: string;
  vehicle: string;
  subtotalCents: number;
  shippingCents: number;
  taxCents: number;
  totalCents: number;
  status: string;
  createdAt: string;
  items: { partId: number; name: string; sku: string; imageUrl: string; unitPriceCents: number; quantity: number }[];
};

const cartStore = new Map<string, CartStoreLine[]>();
const orderStore: OrderRecord[] = [];
let orderSeq = 0;

function getCartStore() {
  return cartStore;
}

function getOrderStore() {
  return orderStore;
}

export function addCartLine(sessionId: string, partId: number, quantity: number): CartLine[] {
  const lines = cartStore.get(sessionId) ?? [];
  const existing = lines.find((l) => l.partId === partId);
  if (existing) {
    existing.quantity = Math.min(99, existing.quantity + quantity);
  } else {
    lines.push({ id: nextLineId(), partId, quantity: Math.min(99, Math.max(1, quantity)) });
  }
  cartStore.set(sessionId, lines);
  return getCartLines(sessionId);
}

export function updateCartLine(sessionId: string, partId: number, quantity: number): CartLine[] {
  const lines = cartStore.get(sessionId) ?? [];
  if (quantity <= 0) {
    cartStore.set(
      sessionId,
      lines.filter((l) => l.partId !== partId),
    );
  } else {
    const line = lines.find((l) => l.partId === partId);
    if (line) line.quantity = Math.min(99, quantity);
  }
  return getCartLines(sessionId);
}

export function removeCartLine(sessionId: string, partId?: number, clearAll?: boolean): CartLine[] {
  if (clearAll) {
    cartStore.set(sessionId, []);
  } else if (partId) {
    const lines = (cartStore.get(sessionId) ?? []).filter((l) => l.partId !== partId);
    cartStore.set(sessionId, lines);
  }
  return getCartLines(sessionId);
}

export function saveOrder(order: OrderRecord) {
  orderSeq += 1;
  orderStore.unshift({ ...order, id: orderSeq });
}

let _lineId = 0;
function nextLineId() {
  _lineId += 1;
  return _lineId;
}
