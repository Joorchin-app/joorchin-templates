import {
  BRANDS,
  CATEGORIES,
  FITMENTS,
  PARTS,
  REVIEWS,
  VEHICLES
} from "./seed";
const categoryById = new Map(CATEGORIES.map((c) => [c.id, c]));
const brandById = new Map(BRANDS.map((b) => [b.id, b]));
function toCatalogPart(part) {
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
    brandTier: brand?.tier ?? ""
  };
}
const ALL_PARTS = PARTS.map(toCatalogPart);
function matchFilters(part, filters) {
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
function orderFor(parts, sort) {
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
      return arr.sort((a, b) => b.id - a.id);
    default:
      return arr.sort(
        (a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating || b.reviewCount - a.reviewCount
      );
  }
}
async function listParts(filters) {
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
    pages: Math.max(1, Math.ceil(total / perPage))
  };
}
async function getFeaturedParts(limit = 8) {
  return ALL_PARTS.filter((p) => p.isFeatured).sort((a, b) => b.rating - a.rating).slice(0, limit);
}
async function getDeals(limit = 4) {
  return ALL_PARTS.filter((p) => p.isDeal).sort((a, b) => (b.compareAtCents ?? 0) - (a.compareAtCents ?? 0)).slice(0, limit);
}
async function getTopRated(limit = 4) {
  return ALL_PARTS.slice().sort((a, b) => b.reviewCount - a.reviewCount).slice(0, limit);
}
async function getPartsByCategory(slug, limit = 4) {
  return ALL_PARTS.filter((p) => p.categorySlug === slug).sort((a, b) => b.rating - a.rating).slice(0, limit);
}
async function getPartBySlug(slug) {
  return ALL_PARTS.find((p) => p.slug === slug) ?? null;
}
async function getRelatedParts(partId, categoryId, limit = 4) {
  return ALL_PARTS.filter((p) => p.categoryId === categoryId && p.id !== partId).sort((a, b) => b.rating - a.rating).slice(0, limit);
}
async function searchSuggestions(term, limit = 6) {
  if (!term.trim()) return [];
  const like = term.trim().toLowerCase();
  return ALL_PARTS.filter(
    (p) => `${p.name} ${p.brandName} ${p.categoryName}`.toLowerCase().includes(like)
  ).sort((a, b) => b.reviewCount - a.reviewCount).slice(0, limit);
}
async function getCategories() {
  return [...CATEGORIES].sort((a, b) => a.sortOrder - b.sortOrder);
}
async function getBrands() {
  return [...BRANDS].sort((a, b) => a.name.localeCompare(b.name));
}
async function getCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug) ?? null;
}
async function getBrandBySlug(slug) {
  return BRANDS.find((b) => b.slug === slug) ?? null;
}
async function getCategoryCounts() {
  const counts = /* @__PURE__ */ new Map();
  for (const p of PARTS) {
    const cat = categoryById.get(p.categoryId);
    if (!cat) continue;
    counts.set(cat.slug, (counts.get(cat.slug) ?? 0) + 1);
  }
  return counts;
}
async function getBrandCounts() {
  const counts = /* @__PURE__ */ new Map();
  for (const p of PARTS) {
    const brand = brandById.get(p.brandId);
    if (!brand) continue;
    counts.set(brand.slug, (counts.get(brand.slug) ?? 0) + 1);
  }
  return counts;
}
async function getPriceBounds() {
  let min = Infinity;
  let max = -Infinity;
  for (const p of PARTS) {
    if (p.priceCents < min) min = p.priceCents;
    if (p.priceCents > max) max = p.priceCents;
  }
  return { min: Number.isFinite(min) ? min : 0, max: Number.isFinite(max) ? max : 1e5 };
}
async function getVehicleCatalog() {
  const rows = [...VEHICLES].sort((a, b) => a.make.localeCompare(b.make) || a.model.localeCompare(b.model));
  const makes = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const list = makes.get(row.make) ?? [];
    list.push({
      model: row.model,
      make: row.make,
      yearFrom: row.yearFrom,
      yearTo: row.yearTo,
      engine: row.engine,
      id: row.id
    });
    makes.set(row.make, list);
  }
  return { makes, total: rows.length };
}
async function findVehicleById(id) {
  return VEHICLES.find((v) => v.id === id) ?? null;
}
async function findVehicle(make, model, year) {
  const vehicle = VEHICLES.find((v) => v.make === make && v.model === model);
  if (!vehicle) return null;
  if (year < vehicle.yearFrom || year > vehicle.yearTo) return null;
  return vehicle;
}
async function getFitmentForPart(partId) {
  return FITMENTS.filter((f) => f.partId === partId).map((f) => {
    const v = VEHICLES.find((x) => x.id === f.vehicleId);
    return v ? { id: v.id, make: v.make, model: v.model, yearFrom: v.yearFrom, yearTo: v.yearTo, engine: v.engine, notes: f.notes } : null;
  }).filter((x) => x !== null).sort((a, b) => a.make.localeCompare(b.make) || a.model.localeCompare(b.model));
}
async function getPartsForVehicle(vehicleId, limit = 24) {
  const partIds = new Set(FITMENTS.filter((f) => f.vehicleId === vehicleId).map((f) => f.partId));
  return ALL_PARTS.filter((p) => partIds.has(p.id)).sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating).slice(0, limit);
}
async function getVehicleCategoryCounts(vehicleId) {
  const counts = /* @__PURE__ */ new Map();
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
async function getFitmentCount(vehicleId) {
  return FITMENTS.filter((f) => f.vehicleId === vehicleId).length;
}
async function getReviewsForPart(partId) {
  return REVIEWS.filter((r) => r.partId === partId).sort((a, b) => b.id - a.id).slice(0, 20);
}
async function getRecentReviews(limit = 6) {
  return REVIEWS.filter((r) => r.rating >= 5).sort((a, b) => b.id - a.id).slice(0, limit).map((r) => {
    const part = PARTS.find((p) => p.id === r.partId);
    return {
      id: r.id,
      author: r.author,
      rating: r.rating,
      title: r.title,
      body: r.body,
      partName: part?.name ?? "",
      partSlug: part?.slug ?? ""
    };
  });
}
function getCartLines(sessionId) {
  if (!sessionId) return [];
  const cart = getCartStore().get(sessionId) ?? [];
  return cart.map((line) => {
    const part = PARTS.find((p) => p.id === line.partId);
    const category = part ? categoryById.get(part.categoryId) : void 0;
    const brand = part ? brandById.get(part.brandId) : void 0;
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
      lineTotalCents: (part?.priceCents ?? 0) * line.quantity
    };
  });
}
async function getCartCount(sessionId) {
  return getCartLines(sessionId).reduce((total, item) => total + item.quantity, 0);
}
async function getOrderByNumber(orderNumber) {
  const order = getOrderStore().find((o) => o.orderNumber === orderNumber.trim().toUpperCase());
  if (!order) return null;
  const items = order.items.map((item) => ({
    ...item
  }));
  return { order, items };
}
async function getRecentOrders(limit = 6) {
  return [...getOrderStore()].sort((a, b) => b.id - a.id).slice(0, limit);
}
async function getSiteStats() {
  const avgRating = PARTS.length ? PARTS.reduce((s, p) => s + p.rating, 0) / PARTS.length : 0;
  return {
    parts: PARTS.length,
    brands: BRANDS.length,
    vehicles: VEHICLES.length,
    reviews: REVIEWS.length,
    orders: getOrderStore().length,
    avgRating: Math.round(avgRating * 10) / 10
  };
}
const cartStore = /* @__PURE__ */ new Map();
const orderStore = [];
let orderSeq = 0;
function getCartStore() {
  return cartStore;
}
function getOrderStore() {
  return orderStore;
}
function addCartLine(sessionId, partId, quantity) {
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
function updateCartLine(sessionId, partId, quantity) {
  const lines = cartStore.get(sessionId) ?? [];
  if (quantity <= 0) {
    cartStore.set(
      sessionId,
      lines.filter((l) => l.partId !== partId)
    );
  } else {
    const line = lines.find((l) => l.partId === partId);
    if (line) line.quantity = Math.min(99, quantity);
  }
  return getCartLines(sessionId);
}
function removeCartLine(sessionId, partId, clearAll) {
  if (clearAll) {
    cartStore.set(sessionId, []);
  } else if (partId) {
    const lines = (cartStore.get(sessionId) ?? []).filter((l) => l.partId !== partId);
    cartStore.set(sessionId, lines);
  }
  return getCartLines(sessionId);
}
function saveOrder(order) {
  orderSeq += 1;
  orderStore.unshift({ ...order, id: orderSeq });
}
let _lineId = 0;
function nextLineId() {
  _lineId += 1;
  return _lineId;
}
export {
  addCartLine,
  findVehicle,
  findVehicleById,
  getBrandBySlug,
  getBrandCounts,
  getBrands,
  getCartCount,
  getCartLines,
  getCategories,
  getCategory,
  getCategoryCounts,
  getDeals,
  getFeaturedParts,
  getFitmentCount,
  getFitmentForPart,
  getOrderByNumber,
  getPartBySlug,
  getPartsByCategory,
  getPartsForVehicle,
  getPriceBounds,
  getRecentOrders,
  getRecentReviews,
  getRelatedParts,
  getReviewsForPart,
  getSiteStats,
  getTopRated,
  getVehicleCatalog,
  getVehicleCategoryCounts,
  listParts,
  removeCartLine,
  saveOrder,
  searchSuggestions,
  updateCartLine
};
