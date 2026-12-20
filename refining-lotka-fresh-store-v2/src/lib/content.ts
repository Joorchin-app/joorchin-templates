import { useRouteLoaderData } from "react-router-dom";
import { getClient } from "./joorchin";
import { listRows, recordId, upsert, type Row } from "./entities";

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

function normalizeCategory(row: Record<string, unknown>) {
  return {
    id: String(row.slug ?? ""),
    recordId: recordId(row),
    name: String(row.name ?? ""),
    tagline: String(row.tagline ?? ""),
    description: String(row.description ?? ""),
    image: String(row.image ?? ""),
    hue: String(row.hue ?? "#17564A"),
    sortOrder: Number(row.sortOrder ?? row.sort_order ?? 0),
    visible: row.published === true,
  };
}

function normalizeProduct(row: Record<string, unknown>) {
  const list = (v: unknown): string[] =>
    Array.isArray(v) ? v.map(String) : typeof v === "string" && v ? v.split(",") : [];
  return {
    id: String(row.slug ?? ""),
    recordId: recordId(row),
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
    visible: row.published === true,
    rating: Number(row.rating ?? 48),
    reviewCount: Number(row.reviewCount ?? row.review_count ?? 0),
    sortOrder: Number(row.sortOrder ?? row.sort_order ?? 0),
  };
}


export type ProductRow = ReturnType<typeof normalizeProduct>;
export type CategoryRow = ReturnType<typeof normalizeCategory>;
type Block = Row | Row[];

export async function listProducts() {
  return (await listRows("product", "sortOrder")).map(normalizeProduct);
}

export async function listCategories() {
  return (await listRows("category", "sortOrder")).map(normalizeCategory);
}

export async function listContent(): Promise<Record<string, Block>> {
  const rows = await listRows("site_content");
  return Object.fromEntries(rows.map(row => {
    const value = (row.value ?? {}) as Row;
    return [String(row.key), Array.isArray(value.items) ? value.items : value];
  }));
}

export async function loadStore() {
  const [products, categories, content] = await Promise.all([
    listProducts(), listCategories(), listContent(),
  ]);
  // Fail once, in the loader, with one clear setup message instead of
  // crashing mid-render (readContent throws) on the first missing block.
  const required = ["site", "hero", "home", "promo", "about", "services", "testimonials", "faq", "gallery"];
  const missing = required.filter((key) => !content[key]);
  if (missing.length) {
    throw new Error("فروشگاه هنوز راه‌اندازی نشده است. در بخش مدیریت، اطلاعات نمونه را اضافه کنید.");
  }
  return {
    products: products.filter(p => p.visible),
    categories: categories.filter(c => c.visible),
    site: content.site as SiteConfig,
    content,
  };
}

export function useStore() {
  const store = useRouteLoaderData("store") as Awaited<ReturnType<typeof loadStore>>;
  function readContent<T>(key: string) {
    if (!store.content[key]) throw new Error("محتوای بخش " + key + " هنوز ثبت نشده است.");
    return store.content[key] as T;
  }
  return { ...store, readContent };
}

export function saveContent(key: string, value: Block | SiteConfig) {
  return upsert("site_content", "key", { key, value: Array.isArray(value) ? { items: value } : value });
}

export function saveCatalog(model: "product" | "category", draft: ProductRow | CategoryRow) {
  const { recordId, id, visible, ...fields } = draft;
  const data = { ...fields, slug: id, published: visible };
  const entity = getClient().entities[model];
  return recordId ? entity.update(recordId, data) : entity.create(data);
}

export function removeCatalog(model: "product" | "category", id: string) {
  return getClient().entities[model].delete(id);
}

export function filterProducts(rows: ProductRow[], query: { category?: string; q?: string; sort?: string }) {
  let out = rows;
  if (query.category) out = out.filter((r) => r.categoryId === query.category);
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
  return out;
}
