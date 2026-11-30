import { db } from "@/db";
import {
  brands,
  cartItems,
  categories,
  fitments,
  orderItems,
  orders,
  parts,
  reviews,
  vehicles,
} from "@/db/schema";
import { and, asc, count, desc, eq, exists, gte, ilike, inArray, lte, ne, or, sql } from "drizzle-orm";

export type CatalogPart = {
  id: number;
  sku: string;
  slug: string;
  name: string;
  subtitle: string;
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
  description: string;
  features: string[];
  specs: Record<string, string>;
  categorySlug: string;
  categoryName: string;
  categoryIcon: string;
  imageUrl: string;
  brandName: string;
  brandSlug: string;
  brandTier: string;
};

const catalogColumns = {
  id: parts.id,
  sku: parts.sku,
  slug: parts.slug,
  name: parts.name,
  subtitle: parts.subtitle,
  description: parts.description,
  features: parts.features,
  specs: parts.specs,
  priceCents: parts.priceCents,
  compareAtCents: parts.compareAtCents,
  rating: parts.rating,
  reviewCount: parts.reviewCount,
  stock: parts.stock,
  partCondition: parts.partCondition,
  warrantyMonths: parts.warrantyMonths,
  position: parts.position,
  isFeatured: parts.isFeatured,
  isDeal: parts.isDeal,
  categoryId: parts.categoryId,
  brandId: parts.brandId,
  categorySlug: categories.slug,
  categoryName: categories.name,
  categoryIcon: categories.icon,
  imageUrl: categories.imageUrl,
  brandName: brands.name,
  brandSlug: brands.slug,
  brandTier: brands.tier,
};

function baseQuery() {
  return db
    .select(catalogColumns)
    .from(parts)
    .innerJoin(categories, eq(parts.categoryId, categories.id))
    .innerJoin(brands, eq(parts.brandId, brands.id));
}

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

function buildConditions(filters: CatalogFilters) {
  const conditions = [];
  if (filters.q) {
    const term = `%${filters.q.trim()}%`;
    conditions.push(
      or(
        ilike(parts.name, term),
        ilike(parts.sku, term),
        ilike(brands.name, term),
        ilike(categories.name, term),
        ilike(parts.position, term),
      ),
    );
  }
  if (filters.category) conditions.push(eq(categories.slug, filters.category));
  if (filters.brand && filters.brand.length > 0) {
    conditions.push(inArray(brands.slug, filters.brand));
  }
  if (filters.condition) conditions.push(eq(parts.partCondition, filters.condition));
  if (typeof filters.minPrice === "number") conditions.push(gte(parts.priceCents, filters.minPrice));
  if (typeof filters.maxPrice === "number") conditions.push(lte(parts.priceCents, filters.maxPrice));
  if (filters.inStock) conditions.push(gte(parts.stock, 1));
  if (filters.dealsOnly) conditions.push(eq(parts.isDeal, true));
  if (filters.vehicleId) {
    conditions.push(
      exists(
        db
          .select({ one: sql`1` })
          .from(fitments)
          .where(and(eq(fitments.partId, parts.id), eq(fitments.vehicleId, filters.vehicleId))),
      ),
    );
  }
  return conditions.length > 0 ? and(...conditions) : undefined;
}

function orderFor(sort: SortKey | undefined) {
  switch (sort) {
    case "price-asc":
      return [asc(parts.priceCents)];
    case "price-desc":
      return [desc(parts.priceCents)];
    case "rating":
      return [desc(parts.rating), desc(parts.reviewCount)];
    case "newest":
      return [desc(parts.createdAt)];
    case "name":
      return [asc(parts.name)];
    default:
      return [desc(parts.isFeatured), desc(parts.rating), desc(parts.reviewCount)];
  }
}

export async function listParts(filters: CatalogFilters) {
  const page = Math.max(1, filters.page ?? 1);
  const perPage = filters.perPage ?? 12;
  const where = buildConditions(filters);

  const rows = await (where ? baseQuery().where(where) : baseQuery())
    .orderBy(...orderFor(filters.sort))
    .limit(perPage)
    .offset((page - 1) * perPage);

  const totalRows = await (where
    ? db
        .select({ value: count() })
        .from(parts)
        .innerJoin(categories, eq(parts.categoryId, categories.id))
        .innerJoin(brands, eq(parts.brandId, brands.id))
        .where(where)
    : db
        .select({ value: count() })
        .from(parts)
        .innerJoin(categories, eq(parts.categoryId, categories.id))
        .innerJoin(brands, eq(parts.brandId, brands.id)));

  const total = Number(totalRows[0]?.value ?? 0);
  return {
    items: rows as CatalogPart[],
    total,
    page,
    perPage,
    pages: Math.max(1, Math.ceil(total / perPage)),
  };
}

export async function getFeaturedParts(limit = 8) {
  return (await baseQuery()
    .where(eq(parts.isFeatured, true))
    .orderBy(desc(parts.rating))
    .limit(limit)) as CatalogPart[];
}

export async function getDeals(limit = 4) {
  return (await baseQuery()
    .where(eq(parts.isDeal, true))
    .orderBy(desc(parts.compareAtCents))
    .limit(limit)) as CatalogPart[];
}

export async function getTopRated(limit = 4) {
  return (await baseQuery()
    .orderBy(desc(parts.reviewCount))
    .limit(limit)) as CatalogPart[];
}

export async function getPartsByCategory(slug: string, limit = 4) {
  return (await baseQuery()
    .where(eq(categories.slug, slug))
    .orderBy(desc(parts.rating))
    .limit(limit)) as CatalogPart[];
}

export async function getPartBySlug(slug: string) {
  const rows = (await baseQuery().where(eq(parts.slug, slug)).limit(1)) as CatalogPart[];
  return rows[0] ?? null;
}

export async function getRelatedParts(partId: number, categoryId: number, limit = 4) {
  return (await baseQuery()
    .where(and(eq(parts.categoryId, categoryId), ne(parts.id, partId)))
    .orderBy(desc(parts.rating))
    .limit(limit)) as CatalogPart[];
}

export async function searchSuggestions(term: string, limit = 6) {
  if (!term.trim()) return [];
  const like = `%${term.trim()}%`;
  return (await baseQuery()
    .where(or(ilike(parts.name, like), ilike(brands.name, like), ilike(categories.name, like)))
    .orderBy(desc(parts.reviewCount))
    .limit(limit)) as CatalogPart[];
}

/* ------------------------------------------------------------------ */
/* Taxonomy                                                            */
/* ------------------------------------------------------------------ */

export async function getCategories() {
  return db.select().from(categories).orderBy(asc(categories.sortOrder));
}

export async function getBrands() {
  return db.select().from(brands).orderBy(asc(brands.name));
}

export async function getCategory(slug: string) {
  const rows = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getBrandBySlug(slug: string) {
  const rows = await db.select().from(brands).where(eq(brands.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getCategoryCounts() {
  const rows = await db
    .select({ slug: categories.slug, value: count() })
    .from(parts)
    .innerJoin(categories, eq(parts.categoryId, categories.id))
    .groupBy(categories.slug);
  return new Map(rows.map((row) => [row.slug, Number(row.value)]));
}

export async function getBrandCounts() {
  const rows = await db
    .select({ slug: brands.slug, value: count() })
    .from(parts)
    .innerJoin(brands, eq(parts.brandId, brands.id))
    .groupBy(brands.slug);
  return new Map(rows.map((row) => [row.slug, Number(row.value)]));
}

export async function getPriceBounds() {
  const rows = await db
    .select({
      min: sql<number>`coalesce(min(${parts.priceCents}), 0)`,
      max: sql<number>`coalesce(max(${parts.priceCents}), 0)`,
    })
    .from(parts);
  return { min: Number(rows[0]?.min ?? 0), max: Number(rows[0]?.max ?? 100000) };
}

/* ------------------------------------------------------------------ */
/* Garage / fitment                                                    */
/* ------------------------------------------------------------------ */

export async function getVehicleCatalog() {
  const rows = await db
    .select()
    .from(vehicles)
    .orderBy(asc(vehicles.make), asc(vehicles.model));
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

export async function findVehicleById(id: number) {
  const rows = await db.select().from(vehicles).where(eq(vehicles.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function findVehicle(make: string, model: string, year: number) {
  const rows = await db
    .select()
    .from(vehicles)
    .where(and(eq(vehicles.make, make), eq(vehicles.model, model)))
    .limit(1);
  const vehicle = rows[0];
  if (!vehicle) return null;
  if (year < vehicle.yearFrom || year > vehicle.yearTo) return null;
  return vehicle;
}

export async function getFitmentForPart(partId: number) {
  return db
    .select({
      id: vehicles.id,
      make: vehicles.make,
      model: vehicles.model,
      yearFrom: vehicles.yearFrom,
      yearTo: vehicles.yearTo,
      engine: vehicles.engine,
      notes: fitments.notes,
    })
    .from(fitments)
    .innerJoin(vehicles, eq(fitments.vehicleId, vehicles.id))
    .where(eq(fitments.partId, partId))
    .orderBy(asc(vehicles.make), asc(vehicles.model));
}

export async function getPartsForVehicle(vehicleId: number, limit = 24) {
  const rows = await baseQuery()
    .where(
      exists(
        db
          .select({ one: sql`1` })
          .from(fitments)
          .where(and(eq(fitments.partId, parts.id), eq(fitments.vehicleId, vehicleId))),
      ),
    )
    .orderBy(desc(parts.isFeatured), desc(parts.rating))
    .limit(limit);
  return rows as CatalogPart[];
}

export async function getVehicleCategoryCounts(vehicleId: number) {
  const rows = await db
    .select({ slug: categories.slug, name: categories.name, icon: categories.icon, value: count() })
    .from(fitments)
    .innerJoin(parts, eq(fitments.partId, parts.id))
    .innerJoin(categories, eq(parts.categoryId, categories.id))
    .where(eq(fitments.vehicleId, vehicleId))
    .groupBy(categories.slug, categories.name, categories.icon);
  return rows.map((row) => ({ ...row, value: Number(row.value) }));
}

export async function getFitmentCount(vehicleId: number) {
  const rows = await db
    .select({ value: count() })
    .from(fitments)
    .where(eq(fitments.vehicleId, vehicleId));
  return Number(rows[0]?.value ?? 0);
}

/* ------------------------------------------------------------------ */
/* Reviews                                                             */
/* ------------------------------------------------------------------ */

export async function getReviewsForPart(partId: number) {
  return db
    .select()
    .from(reviews)
    .where(eq(reviews.partId, partId))
    .orderBy(desc(reviews.createdAt))
    .limit(20);
}

export async function getRecentReviews(limit = 6) {
  return db
    .select({
      id: reviews.id,
      author: reviews.author,
      rating: reviews.rating,
      title: reviews.title,
      body: reviews.body,
      createdAt: reviews.createdAt,
      partName: parts.name,
      partSlug: parts.slug,
    })
    .from(reviews)
    .innerJoin(parts, eq(reviews.partId, parts.id))
    .where(gte(reviews.rating, 5))
    .orderBy(desc(reviews.createdAt))
    .limit(limit);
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

export async function getCartLines(sessionId: string | null): Promise<CartLine[]> {
  if (!sessionId) return [];
  const rows = await db
    .select({
      id: cartItems.id,
      partId: parts.id,
      quantity: cartItems.quantity,
      slug: parts.slug,
      name: parts.name,
      sku: parts.sku,
      subtitle: parts.subtitle,
      priceCents: parts.priceCents,
      compareAtCents: parts.compareAtCents,
      stock: parts.stock,
      imageUrl: categories.imageUrl,
      categoryName: categories.name,
      brandName: brands.name,
    })
    .from(cartItems)
    .innerJoin(parts, eq(cartItems.partId, parts.id))
    .innerJoin(categories, eq(parts.categoryId, categories.id))
    .innerJoin(brands, eq(parts.brandId, brands.id))
    .where(eq(cartItems.sessionId, sessionId))
    .orderBy(asc(cartItems.id));

  return rows.map((row) => ({
    ...row,
    lineTotalCents: row.priceCents * row.quantity,
  }));
}

export async function getCartCount(sessionId: string | null) {
  if (!sessionId) return 0;
  const rows = await db
    .select({ value: count() })
    .from(cartItems)
    .where(eq(cartItems.sessionId, sessionId));
  return Number(rows[0]?.value ?? 0);
}

/* ------------------------------------------------------------------ */
/* Orders                                                              */
/* ------------------------------------------------------------------ */

export async function getOrderByNumber(orderNumber: string) {
  const orderRows = await db
    .select()
    .from(orders)
    .where(eq(orders.orderNumber, orderNumber))
    .limit(1);
  const order = orderRows[0];
  if (!order) return null;
  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
  return { order, items };
}

export async function getRecentOrders(limit = 6) {
  const rows = await db
    .select({
      orderNumber: orders.orderNumber,
      customerName: orders.customerName,
      city: orders.city,
      region: orders.region,
      totalCents: orders.totalCents,
      status: orders.status,
      createdAt: orders.createdAt,
    })
    .from(orders)
    .orderBy(desc(orders.createdAt))
    .limit(limit);
  return rows;
}

/* ------------------------------------------------------------------ */
/* Site-wide stats                                                     */
/* ------------------------------------------------------------------ */

export async function getSiteStats() {
  const [partCount, brandCount, vehicleCount, reviewStats, orderCount, avgRating] = await Promise.all([
    db.select({ value: count() }).from(parts),
    db.select({ value: count() }).from(brands),
    db.select({ value: count() }).from(vehicles),
    db.select({ value: count() }).from(reviews),
    db.select({ value: count() }).from(orders),
    db.select({ value: sql<number>`coalesce(avg(${parts.rating}), 0)` }).from(parts),
  ]);
  return {
    parts: Number(partCount[0]?.value ?? 0),
    brands: Number(brandCount[0]?.value ?? 0),
    vehicles: Number(vehicleCount[0]?.value ?? 0),
    reviews: Number(reviewStats[0]?.value ?? 0),
    orders: Number(orderCount[0]?.value ?? 0),
    avgRating: Math.round(Number(avgRating[0]?.value ?? 0) * 10) / 10,
  };
}
