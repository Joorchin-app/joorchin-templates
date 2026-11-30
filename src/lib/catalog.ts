import { db } from "@/db";
import {
  products,
  productImages,
  productVariants,
  reviews,
  orders,
  orderItems,
} from "@/db/schema";
import { and, eq, gte, inArray, desc, asc, sql, ne } from "drizzle-orm";

export type Filters = {
  gender?: string;
  category?: string;
  sizes?: string[];
  colors?: string[];
  min?: number;
  max?: number;
  q?: string;
  sort?: string;
};

export type ProductCardData = {
  id: number;
  slug: string;
  name: string;
  line: string;
  gender: string;
  category: string;
  colorName: string;
  colorHex: string;
  price: number;
  compareAt: number | null;
  badge: string | null;
  featured: boolean;
  image: string;
  rating: number;
  reviewCount: number;
  sold7: number;
  stock: number;
};

export type ProductFull = ProductCardData & {
  description: string;
  story: string;
  fit: string;
  fabric: string;
  care: string;
  origin: string;
  createdAt: Date;
  images: Array<{ url: string; alt: string; caption: string | null }>;
  variants: Array<{ id: number; size: string; sku: string; stock: number }>;
  histogram: Record<number, number>;
  recommendPct: number;
};

async function attach(ids: number[]) {
  if (ids.length === 0) return { images: new Map<number, string>(), variants: new Map<number, ProductFull["variants"]>(), stats: new Map<number, { rating: number; count: number }>() };
  const imgs = await db
    .select()
    .from(productImages)
    .where(inArray(productImages.productId, ids))
    .orderBy(asc(productImages.sortOrder));
  const vars = await db.select().from(productVariants).where(inArray(productVariants.productId, ids));
  const revs = await db
    .select({ productId: reviews.productId, rating: reviews.rating })
    .from(reviews)
    .where(inArray(reviews.productId, ids));

  const images = new Map<number, string>();
  for (const i of imgs) if (!images.has(i.productId)) images.set(i.productId, i.url);

  const variants = new Map<number, ProductFull["variants"]>();
  for (const v of vars) {
    const list = variants.get(v.productId) ?? [];
    list.push({ id: v.id, size: v.size, sku: v.sku, stock: v.stock });
    variants.set(v.productId, list);
  }

  const stats = new Map<number, { rating: number; count: number }>();
  for (const r of revs) {
    const s = stats.get(r.productId) ?? { rating: 0, count: 0 };
    s.rating += r.rating;
    s.count += 1;
    stats.set(r.productId, s);
  }
  return { images, variants, stats };
}

async function soldMap(ids: number[]): Promise<Map<number, number>> {
  const map = new Map<number, number>();
  if (ids.length === 0) return map;
  const rows = await db
    .select({ productId: orderItems.productId, qty: sql<number>`sum(${orderItems.qty})::int` })
    .from(orderItems)
    .innerJoin(orders, eq(orderItems.orderId, orders.id))
    .where(
      and(inArray(orderItems.productId, ids), gte(orders.createdAt, sql`now() - interval '7 days'`)),
    )
    .groupBy(orderItems.productId);
  for (const r of rows) map.set(r.productId, Number(r.qty ?? 0));
  return map;
}

function toCard(
  p: typeof products.$inferSelect,
  ctx: Awaited<ReturnType<typeof attach>>,
  sold: Map<number, number>,
): ProductCardData {
  const st = ctx.stats.get(p.id);
  const stock = (ctx.variants.get(p.id) ?? []).reduce((a, v) => a + v.stock, 0);
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    line: p.line,
    gender: p.gender,
    category: p.category,
    colorName: p.colorName,
    colorHex: p.colorHex,
    price: p.price,
    compareAt: p.compareAt,
    badge: p.badge,
    featured: p.featured,
    image: ctx.images.get(p.id) ?? "",
    rating: st && st.count ? Math.round((st.rating / st.count) * 10) / 10 : 0,
    reviewCount: st?.count ?? 0,
    sold7: sold.get(p.id) ?? 0,
    stock,
  };
}

export async function listProducts(f: Filters = {}): Promise<ProductCardData[]> {
  const where = [];
  if (f.gender) where.push(eq(products.gender, f.gender));
  if (f.category) where.push(eq(products.category, f.category));
  if (f.q) where.push(sql`(${products.name} ILIKE ${"%" + f.q + "%"} OR ${products.line} ILIKE ${"%" + f.q + "%"})`);

  let rows = await db
    .select()
    .from(products)
    .where(where.length ? and(...where) : undefined);

  if (f.sizes?.length) {
    const vs = await db
      .select({ productId: productVariants.productId })
      .from(productVariants)
      .where(and(inArray(productVariants.size, f.sizes), sql`${productVariants.stock} > 0`));
    const allowed = new Set(vs.map((v) => v.productId));
    rows = rows.filter((r) => allowed.has(r.id));
  }
  if (f.colors?.length) rows = rows.filter((r) => f.colors!.includes(r.colorName));
  if (typeof f.min === "number") rows = rows.filter((r) => r.price >= f.min!);
  if (typeof f.max === "number") rows = rows.filter((r) => r.price <= f.max!);

  const ids = rows.map((r) => r.id);
  const ctx = await attach(ids);
  const sold = await soldMap(ids);
  let cards = rows.map((r) => toCard(r, ctx, sold));

  switch (f.sort) {
    case "price-asc":
      cards.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      cards.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      cards.sort((a, b) => b.rating - a.rating);
      break;
    case "selling":
      cards.sort((a, b) => b.sold7 - a.sold7);
      break;
    case "newest":
      cards.sort((a, b) => b.id - a.id);
      break;
    default:
      cards.sort((a, b) => Number(b.featured) - Number(a.featured) || b.sold7 - a.sold7);
  }
  return cards;
}

export async function getProduct(slug: string): Promise<ProductFull | null> {
  const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  const p = rows[0];
  if (!p) return null;

  const ctx = await attach([p.id]);
  const imgs = await db
    .select()
    .from(productImages)
    .where(eq(productImages.productId, p.id))
    .orderBy(asc(productImages.sortOrder));
  const vars = await db
    .select()
    .from(productVariants)
    .where(eq(productVariants.productId, p.id))
    .orderBy(asc(productVariants.id));
  const revs = await db
    .select({ rating: reviews.rating })
    .from(reviews)
    .where(eq(reviews.productId, p.id));
  const sold = await soldMap([p.id]);

  const histogram: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  for (const r of revs) histogram[r.rating] = (histogram[r.rating] ?? 0) + 1;
  const count = revs.length;
  const avg = count ? revs.reduce((a, r) => a + r.rating, 0) / count : 0;
  const recommend = count
    ? Math.round((revs.filter((r) => r.rating >= 4).length / count) * 100)
    : 0;

  return {
    ...toCard(p, ctx, sold),
    description: p.description,
    story: p.story,
    fit: p.fit,
    fabric: p.fabric,
    care: p.care,
    origin: p.origin,
    createdAt: p.createdAt,
    images: imgs.map((i) => ({ url: i.url, alt: i.alt, caption: i.caption })),
    variants: vars.map((v) => ({ id: v.id, size: v.size, sku: v.sku, stock: v.stock })),
    rating: Math.round(avg * 10) / 10,
    reviewCount: count,
    histogram,
    recommendPct: recommend,
  };
}

export async function listReviews(productId: number) {
  return db
    .select()
    .from(reviews)
    .where(eq(reviews.productId, productId))
    .orderBy(desc(reviews.helpful), desc(reviews.createdAt));
}

/** Real purchase signal for the product page ("sold in the last 7 days"). */
export async function soldInLast7Days(productId: number): Promise<number> {
  const rows = await db
    .select({ qty: sql<number>`coalesce(sum(${orderItems.qty}), 0)::int` })
    .from(orderItems)
    .innerJoin(orders, eq(orderItems.orderId, orders.id))
    .where(
      and(
        eq(orderItems.productId, productId),
        gte(orders.createdAt, sql`now() - interval '7 days'`),
      ),
    );
  return Number(rows[0]?.qty ?? 0);
}

/** Most recent real buyer for the live toast. */
export async function recentBuyer(productId: number) {
  const rows = await db
    .select({ name: orders.name, city: orders.city, at: orders.createdAt })
    .from(orderItems)
    .innerJoin(orders, eq(orderItems.orderId, orders.id))
    .where(eq(orderItems.productId, productId))
    .orderBy(desc(orders.createdAt))
    .limit(1);
  const r = rows[0];
  if (!r) return null;
  const mins = Math.max(1, Math.round((Date.now() - new Date(r.at).getTime()) / 60000));
  return { name: r.name.split(" ")[0], city: r.city, mins };
}

const PAIRS: Record<string, string[]> = {
  outerwear: ["knitwear", "accessories"],
  dresses: ["accessories", "knitwear"],
  tailoring: ["shirting", "accessories"],
  knitwear: ["tailoring", "outerwear"],
  shirting: ["knitwear", "tailoring"],
  accessories: ["knitwear", "outerwear"],
};

/** Curated "complete the look" bundle + a cross-sell rail. */
export async function relatedFor(product: ProductFull) {
  const all = await listProducts({});
  const others = all.filter((p) => p.id !== product.id);

  const pick = (cats: string[], used: Set<number>) =>
    others
      .filter((p) => cats.includes(p.category) && !used.has(p.id))
      .sort((a, b) => {
        const score = (x: ProductCardData) =>
          (x.gender === product.gender ? 2 : x.gender === "unisex" ? 1 : 0) + x.rating / 10;
        return score(b) - score(a);
      })[0];

  const used = new Set<number>([product.id]);
  const bundle: ProductCardData[] = [];
  for (const cat of PAIRS[product.category] ?? ["knitwear", "accessories"]) {
    const found = pick([cat], used);
    if (found) {
      bundle.push(found);
      used.add(found.id);
    }
  }
  while (bundle.length < 2) {
    const fallback = others.find((p) => !used.has(p.id));
    if (!fallback) break;
    bundle.push(fallback);
    used.add(fallback.id);
  }

  const cross = others
    .filter((p) => !used.has(p.id))
    .sort((a, b) => b.sold7 - a.sold7 || b.rating - a.rating)
    .slice(0, 4);

  return { bundle, cross };
}

export async function recentlyViewed(slugs: string[]): Promise<ProductCardData[]> {
  const clean = slugs.filter(Boolean).slice(0, 6);
  if (!clean.length) return [];
  const rows = await db.select().from(products).where(inArray(products.slug, clean));
  const ids = rows.map((r) => r.id);
  const ctx = await attach(ids);
  const sold = await soldMap(ids);
  return rows
    .map((r) => toCard(r, ctx, sold))
    .sort((a, b) => clean.indexOf(a.slug) - clean.indexOf(b.slug));
}

export async function facets() {
  const vars = await db.select().from(productVariants);
  const prods = await db.select().from(products);
  const sizes = [...new Set(vars.map((v) => v.size))].sort();
  const colors = [...new Set(prods.map((p) => p.colorName))];
  const categories = [...new Set(prods.map((p) => p.category))];
  const prices = prods.map((p) => p.price);
  return {
    sizes,
    colors,
    categories,
    min: Math.min(...prices),
    max: Math.max(...prices),
    count: prods.length,
  };
}

export async function ordersForEmail(email: string) {
  const rows = await db
    .select()
    .from(orders)
    .where(eq(orders.email, email))
    .orderBy(desc(orders.createdAt))
    .limit(10);
  return rows;
}

export async function getOrder(id: string) {
  const rows = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  const order = rows[0];
  if (!order) return null;
  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, id));
  return { ...order, items };
}

export async function lowStockFor(productId: number) {
  const vars = await db
    .select()
    .from(productVariants)
    .where(eq(productVariants.productId, productId));
  return vars;
}

export const _ne = ne;
