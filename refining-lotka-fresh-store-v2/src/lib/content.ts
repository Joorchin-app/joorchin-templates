/**
 * Content repository — the single place the website and the dashboard read and
 * write manageable content.
 *
 * Reads and writes go to the Joorchin backend through `@joorchin/client-sdk`
 * whenever an app identity is provisioned. PostgreSQL is the local mirror that
 * keeps the storefront renderable when the backend is unreachable or not yet
 * configured, so a missing/failed call degrades to a real stored value instead
 * of a fixture. Every mutation reports the backend error verbatim.
 */
import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  categories,
  contentBlocks,
  inquiries,
  products,
  type Category,
  type Product,
} from "@/db/schema";
import { errorMessage, getJoorchin } from "./joorchin";
import { SEED_CONTENT, seedIfEmpty } from "./seed";

export type CategoryRow = Category;
export type ProductRow = Product;

export type SiteConfig = {
  name: string;
  tagline: string;
  latin: string;
  city: string;
  phone: string;
  phoneHref: string;
  address: string;
  hours: string;
  announcement: string;
  freeShippingFrom: number;
  currency: string;
  taxId: string;
  instagram: string;
};

const MODEL = {
  category: "category",
  product: "product",
  content: "site_content",
} as const;

let seeded: Promise<void> | null = null;
function ensureSeeded(): Promise<void> {
  if (!seeded) seeded = seedIfEmpty(db).catch((e) => { seeded = null; throw e; });
  return seeded;
}

/* ------------------------------------------------------------------ reads */

async function readBlock<T>(key: string, fallback: T): Promise<T> {
  const client = await getJoorchin();
  if (client) {
    try {
      const row = (await client.entities[MODEL.content].get(key)) as
        | { value?: T }
        | undefined;
      if (row && row.value !== undefined && row.value !== null) return row.value;
    } catch (error) {
      console.warn(`[content] site_content "${key}" read failed:`, errorMessage(error));
    }
  }
  await ensureSeeded();
  const rows = await db
    .select()
    .from(contentBlocks)
    .where(eq(contentBlocks.key, key))
    .limit(1);
  return (rows[0]?.value as T | null) ?? fallback;
}

export async function readContent<T = Record<string, unknown>>(
  key: keyof typeof SEED_CONTENT,
): Promise<T> {
  return readBlock<T>(key, SEED_CONTENT[key] as T);
}

export async function getSiteConfig(): Promise<SiteConfig> {
  return readContent<SiteConfig>("site");
}

/** Every editable block, for the dashboard editor. */
export async function listContent(): Promise<Record<string, unknown>> {
  await ensureSeeded();
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(SEED_CONTENT)) out[key] = await readContent(key);
  return out;
}

function normalizeCategory(row: Record<string, unknown>): CategoryRow {
  return {
    id: String(row.id ?? row._id ?? ""),
    name: String(row.name ?? ""),
    tagline: String(row.tagline ?? ""),
    description: String(row.description ?? ""),
    image: String(row.image ?? ""),
    hue: String(row.hue ?? "#17564A"),
    sortOrder: Number(row.sortOrder ?? row.sort_order ?? 0),
    visible: row.visible !== false,
    updatedAt: new Date(),
  } as CategoryRow;
}

function normalizeProduct(row: Record<string, unknown>): ProductRow {
  const list = (v: unknown): string[] =>
    Array.isArray(v) ? v.map(String) : typeof v === "string" && v ? v.split(",") : [];
  return {
    id: String(row.id ?? row._id ?? ""),
    name: String(row.name ?? ""),
    description: String(row.description ?? ""),
    categoryId: String(row.categoryId ?? row.category_id ?? ""),
    price: Number(row.price ?? 0),
    unit: String(row.unit ?? "کیلوگرم"),
    stock: Number(row.stock ?? 0),
    origin: String(row.origin ?? ""),
    tags: list(row.tags),
    image: String(row.image ?? ""),
    gallery: list(row.gallery),
    featured: row.featured === true,
    visible: row.visible !== false,
    rating: Number(row.rating ?? 48),
    reviewCount: Number(row.reviewCount ?? row.review_count ?? 0),
    sortOrder: Number(row.sortOrder ?? row.sort_order ?? 0),
    updatedAt: new Date(),
  } as ProductRow;
}

export async function listCategories(options?: {
  includeHidden?: boolean;
}): Promise<CategoryRow[]> {
  const client = await getJoorchin();
  if (client) {
    try {
      const rows = (await client.entities[MODEL.category].list("sortOrder", 100)) as Array<
        Record<string, unknown>
      >;
      if (Array.isArray(rows) && rows.length) {
        return rows.map(normalizeCategory);
      }
    } catch (error) {
      console.warn("[content] category list failed:", errorMessage(error));
    }
  }
  await ensureSeeded();
  const rows = await db.select().from(categories).orderBy(asc(categories.sortOrder));
  return options?.includeHidden ? rows : rows.filter((r) => r.visible);
}

export async function getCategory(id: string): Promise<CategoryRow | null> {
  const client = await getJoorchin();
  if (client) {
    try {
      const row = (await client.entities[MODEL.category].get(id)) as Record<string, unknown>;
      if (row && (row.id || row._id)) return normalizeCategory(row);
    } catch (error) {
      console.warn("[content] category get failed:", errorMessage(error));
    }
  }
  await ensureSeeded();
  const rows = await db
    .select()
    .from(categories)
    .where(eq(categories.id, id))
    .limit(1);
  return rows[0] ?? null;
}

export type ProductQuery = {
  category?: string;
  q?: string;
  featured?: boolean;
  sort?: "newest" | "price-asc" | "price-desc" | "name";
  includeHidden?: boolean;
  limit?: number;
};

export async function listProducts(query: ProductQuery = {}): Promise<ProductRow[]> {
  const client = await getJoorchin();
  if (client) {
    try {
      const rows = (await client.entities[MODEL.product].list("-sortOrder", 200)) as Array<
        Record<string, unknown>
      >;
      if (Array.isArray(rows) && rows.length) {
        return applyProductFilters(rows.map(normalizeProduct), query);
      }
    } catch (error) {
      console.warn("[content] product list failed:", errorMessage(error));
    }
  }
  await ensureSeeded();
  const rows = await db.select().from(products).orderBy(asc(products.sortOrder));
  return applyProductFilters(
    query.includeHidden ? rows : rows.filter((r) => r.visible),
    query,
  );
}

function applyProductFilters(rows: ProductRow[], query: ProductQuery): ProductRow[] {
  let out = rows;
  if (!query.includeHidden) out = out.filter((r) => r.visible);
  if (query.category) out = out.filter((r) => r.categoryId === query.category);
  if (query.featured) out = out.filter((r) => r.featured);
  if (query.q) {
    const q = query.q.trim().toLowerCase();
    out = out.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q)) ||
        r.origin.toLowerCase().includes(q),
    );
  }
  switch (query.sort) {
    case "price-asc":
      out = [...out].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      out = [...out].sort((a, b) => b.price - a.price);
      break;
    case "name":
      out = [...out].sort((a, b) => a.name.localeCompare(b.name, "fa"));
      break;
    default:
      out = [...out].sort((a, b) => a.sortOrder - b.sortOrder);
  }
  return query.limit ? out.slice(0, query.limit) : out;
}

export async function getProduct(id: string): Promise<ProductRow | null> {
  const client = await getJoorchin();
  if (client) {
    try {
      const row = (await client.entities[MODEL.product].get(id)) as Record<string, unknown>;
      if (row && (row.id || row._id)) return normalizeProduct(row);
    } catch (error) {
      console.warn("[content] product get failed:", errorMessage(error));
    }
  }
  await ensureSeeded();
  const rows = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function getRelatedProducts(product: ProductRow): Promise<ProductRow[]> {
  const siblings = await listProducts({ category: product.categoryId, limit: 8 });
  return siblings.filter((p) => p.id !== product.id).slice(0, 4);
}

/* ----------------------------------------------------------------- writes */

export type MutationResult<T> = { ok: true; data: T } | { ok: false; error: string };

async function persistLocal<T>(run: () => Promise<T>): Promise<T> {
  await ensureSeeded();
  return run();
}

export async function saveContent(
  key: string,
  value: Record<string, unknown>,
): Promise<MutationResult<{ key: string }>> {
  const client = await getJoorchin();
  if (client) {
    try {
      await client.entities[MODEL.content].update(key, { value });
    } catch (error) {
      const message = errorMessage(error);
      // 404 means the row has not been provisioned yet — create it instead.
      if ((error as { status?: number })?.status === 404) {
        try {
          await client.entities[MODEL.content].create({ key, value });
        } catch (createError) {
          return { ok: false, error: errorMessage(createError) };
        }
      } else {
        return { ok: false, error: message };
      }
    }
  }
  try {
    await persistLocal(() =>
      db
        .insert(contentBlocks)
        .values({ key, value, updatedAt: new Date() })
        .onConflictDoUpdate({
          target: contentBlocks.key,
          set: { value, updatedAt: new Date() },
        }),
    );
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
  return { ok: true, data: { key } };
}

type CategoryInput = Partial<CategoryRow>;

export async function saveCategory(
  input: CategoryInput,
): Promise<MutationResult<CategoryRow>> {
  if (!input.id || !input.name) return { ok: false, error: "شناسه و نام دسته الزامی است" };
  const row = {
    id: input.id,
    name: input.name,
    tagline: input.tagline ?? "",
    description: input.description ?? "",
    image: input.image ?? "",
    hue: input.hue ?? "#17564A",
    sortOrder: input.sortOrder ?? 0,
    visible: input.visible ?? true,
    updatedAt: new Date(),
  };

  const client = await getJoorchin();
  if (client) {
    try {
      await client.entities[MODEL.category].update(row.id, row as never);
    } catch (error) {
      if ((error as { status?: number })?.status === 404) {
        try {
          await client.entities[MODEL.category].create(row as never);
        } catch (createError) {
          return { ok: false, error: errorMessage(createError) };
        }
      } else {
        return { ok: false, error: errorMessage(error) };
      }
    }
  }

  try {
    await persistLocal(() =>
      db.insert(categories).values(row).onConflictDoUpdate({
        target: categories.id,
        set: { ...row },
      }),
    );
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
  return { ok: true, data: row as CategoryRow };
}

export async function deleteCategory(id: string): Promise<MutationResult<{ id: string }>> {
  const client = await getJoorchin();
  if (client) {
    try {
      await client.entities[MODEL.category].delete(id);
    } catch (error) {
      if ((error as { status?: number })?.status !== 404) {
        return { ok: false, error: errorMessage(error) };
      }
    }
  }
  try {
    await persistLocal(() =>
      db.delete(categories).where(eq(categories.id, id)),
    );
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
  return { ok: true, data: { id } };
}

type ProductInput = Partial<ProductRow>;

export async function saveProduct(
  input: ProductInput,
): Promise<MutationResult<ProductRow>> {
  if (!input.id || !input.name) return { ok: false, error: "شناسه و نام محصول الزامی است" };
  if (!input.categoryId) return { ok: false, error: "انتخاب دسته الزامی است" };

  const row = {
    id: input.id,
    name: input.name,
    description: input.description ?? "",
    categoryId: input.categoryId,
    price: Math.max(0, Math.round(Number(input.price ?? 0))),
    unit: input.unit ?? "کیلوگرم",
    stock: Math.max(0, Math.round(Number(input.stock ?? 0))),
    origin: input.origin ?? "",
    tags: input.tags ?? [],
    image: input.image ?? "",
    gallery: input.gallery ?? [],
    featured: input.featured ?? false,
    visible: input.visible ?? true,
    rating: input.rating ?? 48,
    reviewCount: input.reviewCount ?? 0,
    sortOrder: input.sortOrder ?? 0,
    updatedAt: new Date(),
  };

  const client = await getJoorchin();
  if (client) {
    try {
      await client.entities[MODEL.product].update(row.id, row as never);
    } catch (error) {
      if ((error as { status?: number })?.status === 404) {
        try {
          await client.entities[MODEL.product].create(row as never);
        } catch (createError) {
          return { ok: false, error: errorMessage(createError) };
        }
      } else {
        return { ok: false, error: errorMessage(error) };
      }
    }
  }

  try {
    await persistLocal(() =>
      db.insert(products).values(row).onConflictDoUpdate({
        target: products.id,
        set: { ...row },
      }),
    );
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
  return { ok: true, data: row as ProductRow };
}

export async function deleteProduct(id: string): Promise<MutationResult<{ id: string }>> {
  const client = await getJoorchin();
  if (client) {
    try {
      await client.entities[MODEL.product].delete(id);
    } catch (error) {
      if ((error as { status?: number })?.status !== 404) {
        return { ok: false, error: errorMessage(error) };
      }
    }
  }
  try {
    await persistLocal(() => db.delete(products).where(eq(products.id, id)));
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
  return { ok: true, data: { id } };
}

/* --------------------------------------------------------------- inquiries */

export async function saveInquiry(input: {
  name: string;
  phone?: string;
  email?: string;
  message: string;
}): Promise<MutationResult<{ id: number }>> {
  if (!input.name.trim() || !input.message.trim()) {
    return { ok: false, error: "نام و پیام الزامی است" };
  }
  const client = await getJoorchin();
  if (client) {
    try {
      await client.entities.inquiry.create({
        name: input.name,
        phone: input.phone ?? "",
        email: input.email ?? "",
        message: input.message,
        details: input.message,
      });
    } catch (error) {
      if ((error as { status?: number })?.status !== 404) {
        return { ok: false, error: errorMessage(error) };
      }
    }
  }
  try {
    const rows = await db
      .insert(inquiries)
      .values({
        name: input.name,
        phone: input.phone ?? "",
        email: input.email ?? "",
        message: input.message,
      })
      .returning({ id: inquiries.id });
    return { ok: true, data: { id: rows[0].id } };
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
}

export async function listInquiries(limit = 50) {
  return db.select().from(inquiries).limit(limit);
}

/* -------------------------------------------------------------- statistics */

export async function getContentStats() {
  await ensureSeeded();
  const allProducts = await db.select().from(products);
  const allCategories = await db.select().from(categories);
  return {
    products: allProducts.length,
    visibleProducts: allProducts.filter((p) => p.visible).length,
    outOfStock: allProducts.filter((p) => p.stock <= 0).length,
    featured: allProducts.filter((p) => p.featured).length,
    categories: allCategories.length,
    inquiries: (await db.select({ id: inquiries.id }).from(inquiries)).length,
  };
}

export async function hasVisibleProducts(): Promise<boolean> {
  const rows = await db
    .select({ id: products.id })
    .from(products)
    .where(and(eq(products.visible, true)))
    .limit(1);
  return rows.length > 0;
}
