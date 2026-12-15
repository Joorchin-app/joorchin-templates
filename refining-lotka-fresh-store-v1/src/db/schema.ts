import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import type { Variant } from "@/lib/types";

/**
 * Local content store for the Lotka Fresh Food Store.
 *
 * These tables are the *fallback* driver of `@/lib/store`. When a Joorchin app
 * id is configured, every read/write is delegated to `@joorchin/client-sdk`
 * instead, using the same field names as these columns so both drivers expose
 * one identical shape to the UI.
 */

export const categories = pgTable(
  "categories",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    tagline: text("tagline").notNull().default(""),
    image: text("image").notNull().default(""),
    hue: text("hue").notNull().default("#4c7a7a"),
    sortOrder: integer("sort_order").notNull().default(0),
    active: boolean("active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("categories_slug_idx").on(t.slug)],
);

export const products = pgTable(
  "products",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    categorySlug: text("category_slug").notNull().default(""),
    description: text("description").notNull().default(""),
    image: text("image").notNull().default(""),
    priceToman: integer("price_toman").notNull().default(0),
    unit: text("unit").notNull().default("کیلوگرم"),
    variants: jsonb("variants").$type<Variant[]>().notNull().default([]),
    stock: integer("stock").notNull().default(0),
    origin: text("origin").notNull().default(""),
    tags: jsonb("tags").$type<string[]>().notNull().default([]),
    rating: integer("rating").notNull().default(50),
    reviewCount: integer("review_count").notNull().default(0),
    featured: boolean("featured").notNull().default(false),
    active: boolean("active").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("products_slug_idx").on(t.slug)],
);

/** Homepage / page copy blocks, addressed by a stable key (hero, cta, ...). */
export const contentBlocks = pgTable("content_blocks", {
  key: text("key").primaryKey(),
  title: text("title").notNull().default(""),
  subtitle: text("subtitle").notNull().default(""),
  body: text("body").notNull().default(""),
  image: text("image").notNull().default(""),
  link: text("link").notNull().default(""),
  meta: jsonb("meta").$type<Record<string, string>>().notNull().default({}),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const settings = pgTable("site_settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").$type<unknown>().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().default(""),
  phone: text("phone").notNull().default(""),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  code: text("code").notNull(),
  customer: text("customer").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull().default(""),
  note: text("note").notNull().default(""),
  items: jsonb("items")
    .$type<{ slug: string; name: string; qty: number; price: number; variant?: string }[]>()
    .notNull()
    .default([]),
  total: integer("total").notNull().default(0),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const adminUsers = pgTable(
  "admin_users",
  {
    id: serial("id").primaryKey(),
    phone: text("phone").notNull(),
    name: text("name").notNull().default("مدیر لوتکا"),
    passwordHash: text("password_hash").notNull(),
    role: text("role").notNull().default("owner"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("admin_users_phone_idx").on(t.phone)],
);

/** Uploaded images for the local driver, served from /api/media/:id. */
export const media = pgTable("media", {
  id: text("id").primaryKey(),
  mime: text("mime").notNull().default("image/jpeg"),
  alt: text("alt").notNull().default(""),
  data: text("data").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
