import { sql } from "drizzle-orm";
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
  index,
} from "drizzle-orm/pg-core";

/** دسته‌بندی‌های فروشگاه: مرغ، گوشت، ماهی، میگو، ماهی شور */
export const categories = pgTable("categories", {
  id: varchar("id", { length: 64 }).primaryKey(),
  slug: varchar("slug", { length: 64 }).notNull().unique(),
  nameFa: varchar("name_fa", { length: 120 }).notNull(),
  tagline: text("tagline"),
  image: text("image"),
  hue: varchar("hue", { length: 32 }),
});

export const products = pgTable(
  "products",
  {
    id: uuid("id")
      .defaultRandom()
      .primaryKey(),
    slug: varchar("slug", { length: 120 }).notNull().unique(),
    nameFa: varchar("name_fa", { length: 160 }).notNull(),
    categorySlug: varchar("category_slug", { length: 64 })
      .notNull()
      .references(() => categories.slug, { onDelete: "cascade" }),
    description: text("description"),
    image: text("image"),
    /** قیمت برای هر واحد (تومان) */
    priceToman: integer("price_toman").notNull(),
    unit: varchar("unit", { length: 32 }).notNull().default("کیلوگرم"),
    /** بسته‌بندی‌ها / وزن‌های قابل انتخاب */
    variants: jsonb("variants").$type<{ label: string; mult: number }[]>().notNull(),
    stockKg: integer("stock_kg").notNull().default(0),
    origin: varchar("origin", { length: 120 }),
    tags: jsonb("tags").$type<string[]>().notNull().default([]),
    rating: integer("rating").notNull().default(50),
    reviewCount: integer("review_count").notNull().default(0),
    featured: boolean("featured").notNull().default(false),
    active: boolean("active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .default(sql`now()`),
  },
  (t) => [index("products_category_idx").on(t.categorySlug)],
);

export const testimonials = pgTable("testimonials", {
  id: uuid("id")
    .defaultRandom()
    .primaryKey(),
  nameFa: varchar("name_fa", { length: 120 }).notNull(),
  role: varchar("role", { length: 160 }),
  city: varchar("city", { length: 80 }),
  quote: text("quote").notNull(),
  rating: integer("rating").notNull().default(50),
  source: varchar("source", { length: 40 }).notNull().default("review"),
});

export const users = pgTable("users", {
  id: uuid("id")
    .defaultRandom()
    .primaryKey(),
  phone: varchar("phone", { length: 20 }).notNull().unique(),
  fullName: varchar("full_name", { length: 120 }),
  email: varchar("email", { length: 160 }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .default(sql`now()`),
});

export const otpCodes = pgTable("otp_codes", {
  phone: varchar("phone", { length: 20 }).primaryKey(),
  code: varchar("code", { length: 8 }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  attempts: integer("attempts").notNull().default(0),
});

export const messages = pgTable("messages", {
  id: uuid("id")
    .defaultRandom()
    .primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  subject: varchar("subject", { length: 160 }),
  body: text("body").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .default(sql`now()`),
});

export const orders = pgTable("orders", {
  id: uuid("id")
    .defaultRandom()
    .primaryKey(),
  orderNumber: varchar("order_number", { length: 24 }).notNull().unique(),
  phone: varchar("phone", { length: 20 }).notNull(),
  fullName: varchar("full_name", { length: 120 }).notNull(),
  address: text("address"),
  city: varchar("city", { length: 80 }).notNull().default("لاهیجان"),
  note: text("note"),
  deliveryMethod: varchar("delivery_method", { length: 24 }).notNull().default("courier"),
  paymentMethod: varchar("payment_method", { length: 24 }).notNull().default("online"),
  status: varchar("status", { length: 24 }).notNull().default("pending"),
  subtotal: integer("subtotal").notNull().default(0),
  discount: integer("discount").notNull().default(0),
  deliveryFee: integer("delivery_fee").notNull().default(0),
  total: integer("total").notNull().default(0),
  gatewayRef: varchar("gateway_ref", { length: 80 }),
  gateway: varchar("gateway", { length: 40 }).notNull().default("joorchin"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .default(sql`now()`),
});

export const orderItems = pgTable(
  "order_items",
  {
    id: uuid("id")
      .defaultRandom()
      .primaryKey(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productSlug: varchar("product_slug", { length: 120 }).notNull(),
    nameFa: varchar("name_fa", { length: 160 }).notNull(),
    variant: varchar("variant", { length: 60 }),
    quantity: integer("quantity").notNull().default(1),
    unitPrice: integer("unit_price").notNull().default(0),
    lineTotal: integer("line_total").notNull().default(0),
  },
  (t) => [index("order_items_order_idx").on(t.orderId)],
);
