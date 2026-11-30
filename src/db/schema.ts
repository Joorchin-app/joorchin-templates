import {
  pgTable,
  serial,
  text,
  integer,
  numeric,
  jsonb,
  timestamp,
  varchar,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const products = pgTable(
  "products",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 120 }).notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    category: varchar("category", { length: 40 }).notNull(), // bean | machine | accessory
    origin: varchar("origin", { length: 120 }),
    process: varchar("process", { length: 80 }),
    roast: varchar("roast", { length: 60 }),
    notes: text("notes"),
    blurb: text("blurb"),
    price: numeric("price", { precision: 10, scale: 2 }).notNull(),
    unit: varchar("unit", { length: 60 }).default("340g"),
    score: numeric("score", { precision: 4, scale: 1 }),
    stock: integer("stock").default(24),
    specs: jsonb("specs").$type<Array<[string, string]>>().default([]),
    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => [uniqueIndex("products_slug_idx").on(t.slug)],
);

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  ref: varchar("ref", { length: 20 }).notNull().unique(),
  customerName: varchar("customer_name", { length: 160 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 60 }),
  city: varchar("city", { length: 120 }),
  fulfilment: varchar("fulfilment", { length: 40 }).default("delivery"),
  items: jsonb("items")
    .$type<Array<{ slug: string; name: string; qty: number; price: number }>>()
    .notNull(),
  subtotal: numeric("subtotal", { precision: 10, scale: 2 }).notNull(),
  shipping: numeric("shipping", { precision: 10, scale: 2 }).default("0"),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  status: varchar("status", { length: 30 }).default("new"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 60 }),
  project: varchar("project", { length: 80 }),
  message: text("message"),
  estimate: numeric("estimate", { precision: 10, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const subscribers = pgTable(
  "subscribers",
  {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 200 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => [uniqueIndex("subscribers_email_idx").on(t.email)],
);
