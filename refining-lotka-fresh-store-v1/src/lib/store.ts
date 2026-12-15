import { and, asc, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "@/db";
import * as t from "@/db/schema";
import { createJoorchinClient, joorchinEnabled } from "@/lib/joorchin";
import type {
  Category,
  ContentBlock,
  ContentMap,
  Inquiry,
  Order,
  Product,
  ProductQuery,
} from "@/lib/types";

/* ------------------------------------------------------------------ *
 * Normalisation
 * Both drivers return plain records; one normaliser keeps the UI honest.
 * ------------------------------------------------------------------ */

type Row = Record<string, unknown>;

const str = (v: unknown, fallback = ""): string =>
  typeof v === "string" ? v : typeof v === "number" ? String(v) : fallback;

const num = (v: unknown, fallback = 0): number => {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
};

const bool = (v: unknown, fallback = false): boolean =>
  typeof v === "boolean" ? v : fallback;

function normalizeCategory(r: Row): Category {
  return {
    id: (r.id as string | number | undefined) ?? (r._id as string | undefined),
    slug: str(r.slug),
    name: str(r.name),
    tagline: str(r.tagline),
    image: str(r.image),
    hue: str(r.hue, "#4c7a7a"),
    sortOrder: num(r.sortOrder ?? r.sort_order),
    active: bool(r.active, true),
  };
}

function normalizeProduct(r: Row): Product {
  const rawVariants = Array.isArray(r.variants) ? r.variants : [];
  const rawTags = Array.isArray(r.tags) ? r.tags : [];
  return {
    id: (r.id as string | number | undefined) ?? (r._id as string | undefined),
    slug: str(r.slug),
    name: str(r.name),
    categorySlug: str(r.categorySlug ?? r.category_slug),
    description: str(r.description),
    image: str(r.image),
    priceToman: num(r.priceToman ?? r.price_toman),
    unit: str(r.unit, "کیلوگرم"),
    variants: rawVariants
      .map((v) => {
        const item = v as Row;
        return { label: str(item.label), mult: num(item.mult, 1) };
      })
      .filter((v) => v.label),
    stock: num(r.stock),
    origin: str(r.origin),
    tags: rawTags.map((v) => str(v)).filter(Boolean),
    rating: num(r.rating, 50),
    reviewCount: num(r.reviewCount ?? r.review_count),
    featured: bool(r.featured),
    active: bool(r.active, true),
    sortOrder: num(r.sortOrder ?? r.sort_order),
  };
}

function normalizeContent(r: Row): ContentBlock {
  const meta = (r.meta ?? {}) as Record<string, unknown>;
  const metaOut: Record<string, string> = {};
  for (const [k, v] of Object.entries(meta)) metaOut[k] = str(v);
  return {
    key: str(r.key),
    title: str(r.title),
    subtitle: str(r.subtitle),
    body: str(r.body),
    image: str(r.image),
    link: str(r.link),
    meta: metaOut,
  };
}

/* ------------------------------------------------------------------ *
 * Local (PostgreSQL) driver
 * ------------------------------------------------------------------ */

let seedPromise: Promise<void> | null = null;

async function doSeed(): Promise<void> {
  const { seedLocalStore } = await import("@/lib/seed");
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(t.categories);
  if (count > 0) return;
  await seedLocalStore();
}

/** Creates the demo catalogue on first run so the site is never blank. */
export function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = doSeed().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}

async function localCategories(onlyActive: boolean): Promise<Category[]> {
  await ensureSeeded();
  const rows = await db
    .select()
    .from(t.categories)
    .where(onlyActive ? eq(t.categories.active, true) : undefined)
    .orderBy(asc(t.categories.sortOrder), asc(t.categories.id));
  return rows.map((r) => normalizeCategory(r as unknown as Row));
}

async function localProducts(query: ProductQuery, publicOnly: boolean): Promise<Product[]> {
  await ensureSeeded();
  const conditions = [];
  if (publicOnly) conditions.push(eq(t.products.active, true));
  if (query.category) conditions.push(eq(t.products.categorySlug, query.category));
  if (query.featured) conditions.push(eq(t.products.featured, true));
  if (query.q) {
    const like = `%${query.q}%`;
    conditions.push(
      or(ilike(t.products.name, like), ilike(t.products.description, like))!,
    );
  }
  const order =
    query.sort === "price-asc"
      ? [asc(t.products.priceToman)]
      : query.sort === "price-desc"
        ? [desc(t.products.priceToman)]
        : query.sort === "name"
          ? [asc(t.products.name)]
          : query.sort === "newest"
            ? [desc(t.products.createdAt)]
            : [desc(t.products.featured), asc(t.products.sortOrder), asc(t.products.id)];

  const rows = await db
    .select()
    .from(t.products)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(...order)
    .limit(query.limit ?? 200);
  return rows.map((r) => normalizeProduct(r as unknown as Row));
}

async function localContent(): Promise<ContentMap> {
  await ensureSeeded();
  const rows = await db.select().from(t.contentBlocks);
  const out: ContentMap = {};
  for (const r of rows) out[r.key] = normalizeContent(r as unknown as Row);
  return out;
}

async function localSettings(): Promise<Record<string, unknown>> {
  await ensureSeeded();
  const rows = await db.select().from(t.settings);
  const out: Record<string, unknown> = {};
  for (const r of rows) out[r.key] = r.value;
  return out;
}

/* ------------------------------------------------------------------ *
 * Joorchin driver (@joorchin/client-sdk)
 * ------------------------------------------------------------------ */

function sdk() {
  const client = createJoorchinClient();
  if (!client) throw new Error("Joorchin is not configured for this deployment.");
  return client;
}

function sdkCategorySort(): string {
  return "sortOrder,slug";
}

function sdkProductSort(query: ProductQuery): string {
  if (query.sort === "price-asc") return "priceToman";
  if (query.sort === "price-desc") return "-priceToman";
  if (query.sort === "name") return "slug";
  return "-featured,sortOrder";
}

/* ------------------------------------------------------------------ *
 * Public reads
 * ------------------------------------------------------------------ */

export async function listCategories(onlyActive = true): Promise<Category[]> {
  if (!joorchinEnabled) return localCategories(onlyActive);
  const rows = await sdk().entities.category.list(sdkCategorySort(), 200, 0);
  const mapped = (rows as unknown as Row[]).map(normalizeCategory);
  return onlyActive ? mapped.filter((c) => c.active) : mapped;
}

export async function listProducts(
  query: ProductQuery = {},
  publicOnly = true,
): Promise<Product[]> {
  if (!joorchinEnabled) return localProducts(query, publicOnly);

  const rows = (await sdk().entities.product.filter(
    publicOnly ? { active: true } : {},
    sdkProductSort(query),
    500,
    0,
  )) as unknown as Row[];
  let list = rows.map(normalizeProduct);
  if (query.category) list = list.filter((p) => p.categorySlug === query.category);
  if (query.featured) list = list.filter((p) => p.featured);
  if (query.q) {
    const q = query.q.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
    );
  }
  if (query.sort === "price-asc") list = [...list].sort((a, b) => a.priceToman - b.priceToman);
  if (query.sort === "price-desc") list = [...list].sort((a, b) => b.priceToman - a.priceToman);
  return query.limit ? list.slice(0, query.limit) : list;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const list = await listProducts({}, true);
  return list.find((p) => p.slug === slug) ?? null;
}

export async function getContent(): Promise<ContentMap> {
  if (!joorchinEnabled) return localContent();
  const rows = (await sdk().entities.content.list("key", 200, 0)) as unknown as Row[];
  const out: ContentMap = {};
  for (const r of rows) {
    const block = normalizeContent(r);
    out[block.key] = block;
  }
  return out;
}

export async function getSettings(): Promise<Record<string, unknown>> {
  if (!joorchinEnabled) return localSettings();
  const rows = (await sdk().entities.setting.list("key", 200, 0)) as unknown as Row[];
  const out: Record<string, unknown> = {};
  for (const r of rows) out[str(r.key)] = r.value;
  return out;
}

/* ------------------------------------------------------------------ *
 * Writes (admin)
 * ------------------------------------------------------------------ */

export type ProductDraft = Omit<Product, "id"> & { id?: string | number };

export async function saveProduct(draft: ProductDraft): Promise<Product> {
  if (joorchinEnabled) {
    const client = sdk();
    const payload = { ...draft } as unknown as Row;
    delete payload.id;
    const saved = draft.id
      ? await client.entities.product.update(String(draft.id), payload)
      : await client.entities.product.create(payload);
    return normalizeProduct(saved as unknown as Row);
  }
  await ensureSeeded();
  if (draft.id != null) {
    const [row] = await db
      .update(t.products)
      .set({
        slug: draft.slug,
        name: draft.name,
        categorySlug: draft.categorySlug,
        description: draft.description,
        image: draft.image,
        priceToman: draft.priceToman,
        unit: draft.unit,
        variants: draft.variants,
        stock: draft.stock,
        origin: draft.origin,
        tags: draft.tags,
        rating: draft.rating,
        reviewCount: draft.reviewCount,
        featured: draft.featured,
        active: draft.active,
        sortOrder: draft.sortOrder,
        updatedAt: new Date(),
      })
      .where(eq(t.products.id, Number(draft.id)))
      .returning();
    if (!row) throw new Error("Product not found");
    return normalizeProduct(row as unknown as Row);
  }
  const existing = await db
    .select({ id: t.products.id })
    .from(t.products)
    .where(eq(t.products.slug, draft.slug))
    .limit(1);
  if (existing.length) {
    return saveProduct({ ...draft, id: existing[0].id });
  }
  const [row] = await db
    .insert(t.products)
    .values({
      slug: draft.slug,
      name: draft.name,
      categorySlug: draft.categorySlug,
      description: draft.description,
      image: draft.image,
      priceToman: draft.priceToman,
      unit: draft.unit,
      variants: draft.variants,
      stock: draft.stock,
      origin: draft.origin,
      tags: draft.tags,
      rating: draft.rating,
      reviewCount: draft.reviewCount,
      featured: draft.featured,
      active: draft.active,
      sortOrder: draft.sortOrder,
    })
    .returning();
  return normalizeProduct(row as unknown as Row);
}

export async function deleteProduct(id: string): Promise<void> {
  if (joorchinEnabled) {
    await sdk().entities.product.delete(id);
    return;
  }
  await db.delete(t.products).where(eq(t.products.id, Number(id)));
}

export type CategoryDraft = Omit<Category, "id"> & { id?: string | number };

export async function saveCategory(draft: CategoryDraft): Promise<Category> {
  if (joorchinEnabled) {
    const client = sdk();
    const payload = { ...draft } as unknown as Row;
    delete payload.id;
    const saved = draft.id
      ? await client.entities.category.update(String(draft.id), payload)
      : await client.entities.category.create(payload);
    return normalizeCategory(saved as unknown as Row);
  }
  await ensureSeeded();
  if (draft.id != null) {
    const [row] = await db
      .update(t.categories)
      .set({
        slug: draft.slug,
        name: draft.name,
        tagline: draft.tagline,
        image: draft.image,
        hue: draft.hue,
        sortOrder: draft.sortOrder,
        active: draft.active,
        updatedAt: new Date(),
      })
      .where(eq(t.categories.id, Number(draft.id)))
      .returning();
    if (!row) throw new Error("Category not found");
    return normalizeCategory(row as unknown as Row);
  }
  const [row] = await db
    .insert(t.categories)
    .values({
      slug: draft.slug,
      name: draft.name,
      tagline: draft.tagline,
      image: draft.image,
      hue: draft.hue,
      sortOrder: draft.sortOrder,
      active: draft.active,
    })
    .onConflictDoUpdate({
      target: t.categories.slug,
      set: {
        name: draft.name,
        tagline: draft.tagline,
        image: draft.image,
        hue: draft.hue,
        sortOrder: draft.sortOrder,
        active: draft.active,
        updatedAt: new Date(),
      },
    })
    .returning();
  return normalizeCategory(row as unknown as Row);
}

export async function deleteCategory(id: string): Promise<void> {
  if (joorchinEnabled) {
    await sdk().entities.category.delete(id);
    return;
  }
  await db.delete(t.categories).where(eq(t.categories.id, Number(id)));
}

export async function saveContent(block: ContentBlock): Promise<ContentBlock> {
  if (joorchinEnabled) {
    const client = sdk();
    const existing = (await client.entities.content.filter({ key: block.key }, "key", 1, 0)) as unknown as Row[];
    const saved =
      existing.length > 0
        ? await client.entities.content.update(str(existing[0]._id), block as unknown as Row)
        : await client.entities.content.create(block as unknown as Row);
    return normalizeContent(saved as unknown as Row);
  }
  await ensureSeeded();
  const [row] = await db
    .insert(t.contentBlocks)
    .values(block)
    .onConflictDoUpdate({
      target: t.contentBlocks.key,
      set: {
        title: block.title,
        subtitle: block.subtitle,
        body: block.body,
        image: block.image,
        link: block.link,
        meta: block.meta,
        updatedAt: new Date(),
      },
    })
    .returning();
  return normalizeContent(row as unknown as Row);
}

export async function saveSetting(key: string, value: unknown): Promise<void> {
  if (joorchinEnabled) {
    const client = sdk();
    const existing = (await client.entities.setting.filter({ key }, "key", 1, 0)) as unknown as Row[];
    const payload = { key, value };
    if (existing.length > 0) {
      await client.entities.setting.update(str(existing[0]._id), payload);
    } else {
      await client.entities.setting.create(payload);
    }
    return;
  }
  await ensureSeeded();
  await db
    .insert(t.settings)
    .values({ key, value })
    .onConflictDoUpdate({ target: t.settings.key, set: { value, updatedAt: new Date() } });
}

/* ------------------------------------------------------------------ *
 * Orders, inquiries, overview
 * ------------------------------------------------------------------ */

export async function createOrder(order: Omit<Order, "id" | "code" | "status">): Promise<Order> {
  const code = `LK-${Date.now().toString(36).toUpperCase()}`;
  if (joorchinEnabled) {
    const created = await sdk().entities.order.create({
      ...order,
      code,
      status: "pending",
    } as unknown as Row);
    return created as unknown as Order;
  }
  await ensureSeeded();
  const [row] = await db
    .insert(t.orders)
    .values({
      code,
      customer: order.customer,
      phone: order.phone,
      address: order.address,
      note: order.note,
      items: order.items,
      total: order.total,
      status: "pending",
    })
    .returning();
  return row as unknown as Order;
}

export async function listOrders(): Promise<Order[]> {
  if (joorchinEnabled) {
    const rows = (await sdk().entities.order.list("-createdAt", 200, 0)) as unknown as Row[];
    return rows as unknown as Order[];
  }
  await ensureSeeded();
  const rows = await db.select().from(t.orders).orderBy(desc(t.orders.createdAt)).limit(200);
  return rows as unknown as Order[];
}

export async function updateOrderStatus(id: string, status: Order["status"]): Promise<void> {
  if (joorchinEnabled) {
    await sdk().entities.order.update(id, { status });
    return;
  }
  await db.update(t.orders).set({ status }).where(eq(t.orders.id, Number(id)));
}

export async function createInquiry(input: Inquiry): Promise<void> {
  if (joorchinEnabled) {
    await sdk().entities.inquiry.create({
      name: input.name,
      email: input.email,
      phone: input.phone,
      message: input.message,
    } as unknown as Row);
    return;
  }
  await ensureSeeded();
  await db
    .insert(t.inquiries)
    .values({ name: input.name, email: input.email, phone: input.phone, message: input.message });
}

export async function listInquiries(): Promise<(Inquiry & { id: number; createdAt: Date })[]> {
  if (joorchinEnabled) {
    const rows = (await sdk().entities.inquiry.list("-createdAt", 200, 0)) as unknown as Row[];
    return rows as unknown as (Inquiry & { id: number; createdAt: Date })[];
  }
  await ensureSeeded();
  const rows = await db.select().from(t.inquiries).orderBy(desc(t.inquiries.createdAt)).limit(200);
  return rows as unknown as (Inquiry & { id: number; createdAt: Date })[];
}

export async function deleteInquiry(id: string): Promise<void> {
  if (joorchinEnabled) {
    await sdk().entities.inquiry.delete(id);
    return;
  }
  await db.delete(t.inquiries).where(eq(t.inquiries.id, Number(id)));
}

export interface Overview {
  products: number;
  categories: number;
  activeProducts: number;
  featuredProducts: number;
  orders: number;
  pendingOrders: number;
  inquiries: number;
  mode: "joorchin" | "local";
}

export async function getOverview(): Promise<Overview> {
  if (joorchinEnabled) {
    const [products, categories, orders, inquiries] = await Promise.all([
      listProducts({}, false),
      listCategories(false),
      listOrders(),
      listInquiries(),
    ]);
    return {
      products: products.length,
      categories: categories.length,
      activeProducts: products.filter((p) => p.active).length,
      featuredProducts: products.filter((p) => p.featured).length,
      orders: orders.length,
      pendingOrders: orders.filter((o) => o.status === "pending").length,
      inquiries: inquiries.length,
      mode: "joorchin",
    };
  }
  await ensureSeeded();
  const [p, c, o, i] = await Promise.all([
    db.select({ active: t.products.active, featured: t.products.featured }).from(t.products),
    db.select({ id: t.categories.id }).from(t.categories),
    db.select({ status: t.orders.status }).from(t.orders),
    db.select({ id: t.inquiries.id }).from(t.inquiries),
  ]);
  return {
    products: p.length,
    categories: c.length,
    activeProducts: p.filter((x) => x.active).length,
    featuredProducts: p.filter((x) => x.featured).length,
    orders: o.length,
    pendingOrders: o.filter((x) => x.status === "pending").length,
    inquiries: i.length,
    mode: "local",
  };
}
