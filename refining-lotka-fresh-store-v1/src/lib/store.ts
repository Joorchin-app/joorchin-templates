import { useRouteLoaderData } from "react-router-dom";
import { getClient } from "./joorchin";
import { listMessages, listRows, recordId, upsert, type Row } from "./entities";
import type { Category, ContentBlock, ContentMap, Order, Product } from "./types";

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
    id: recordId(r),
    slug: str(r.slug),
    name: str(r.name),
    tagline: str(r.tagline),
    image: str(r.image),
    hue: str(r.hue, "#4c7a7a"),
    sortOrder: num(r.sortOrder ?? r.sort_order),
    active: r.published === true,
  };
}

function normalizeProduct(r: Row): Product {
  const rawVariants = Array.isArray(r.variants) ? r.variants : [];
  const rawTags = Array.isArray(r.tags) ? r.tags : [];
  return {
    id: recordId(r),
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
    active: r.published === true,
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


export async function listCategories() {
  return (await listRows("category", "sortOrder")).map(normalizeCategory);
}

export async function listProducts() {
  return (await listRows("product", "-created_at")).map(normalizeProduct);
}

export async function getContent(): Promise<ContentMap> {
  return Object.fromEntries((await listRows("content")).map(r => [str(r.key), normalizeContent(r)]));
}

export async function getSettings(): Promise<Record<string, Record<string, unknown>>> {
  return Object.fromEntries((await listRows("setting")).map(r => [str(r.key), r.value as Row]));
}

export async function loadStore() {
  const [categories, products, content, settings] = await Promise.all([
    listCategories(), listProducts(), getContent(), getSettings(),
  ]);
  if (!content.hero && !products.length) {
    throw new Error("فروشگاه هنوز راه‌اندازی نشده است. در بخش مدیریت، اطلاعات نمونه را اضافه کنید.");
  }
  return {
    categories: categories.filter(c => c.active),
    products: products.filter(p => p.active),
    content, settings,
  };
}

export function useStore() {
  return useRouteLoaderData("store") as Awaited<ReturnType<typeof loadStore>>;
}

export function saveCatalog(model: "category" | "product", draft: Product | Category) {
  const { id, active, ...fields } = draft;
  const data = { ...fields, published: active };
  const entity = getClient().entities[model];
  return id ? entity.update(id, data) : entity.create(data);
}

export async function getInbox() {
  const [messages, states] = await Promise.all([listMessages(), listRows("order_status")]);
  const statuses = new Map(states.map(r => [r.messageId, r.status as Order["status"]]));
  const orders: Order[] = [];
  const inquiries = [];
  for (const message of messages) {
    if (/^LK-[A-F0-9]{12}$/.test(message.subject)) {
      orders.push({
        id: message.id, code: message.subject, customer: message.name, phone: message.phone,
        summary: message.message, status: statuses.get(message.id) ?? "pending", createdAt: message.createdAt,
      });
    } else inquiries.push(message);
  }
  return { orders, inquiries };
}

export function updateStatus(messageId: string, status: Order["status"]) {
  return upsert("order_status", "messageId", { messageId, status });
}

export async function getOverview() {
  const [products, categories, { orders, inquiries }] = await Promise.all([
    listProducts(), listCategories(), getInbox(),
  ]);
  return {
    products: products.length, categories: categories.length,
    activeProducts: products.filter(p => p.active).length,
    featuredProducts: products.filter(p => p.featured).length,
    orders: orders.length, pendingOrders: orders.filter(o => o.status === "pending").length,
    inquiries: inquiries.length,
  };
}
