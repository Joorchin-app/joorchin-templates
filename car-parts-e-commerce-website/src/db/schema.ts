import {
  boolean,
  doublePrecision,
  index,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";

/* ------------------------------------------------------------------ */
/* Catalog                                                             */
/* ------------------------------------------------------------------ */

export const categories = pgTable(
  "categories",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 96 }).notNull(),
    name: varchar("name", { length: 120 }).notNull(),
    tagline: text("tagline").notNull().default(""),
    description: text("description").notNull().default(""),
    icon: varchar("icon", { length: 16 }).notNull().default("🔧"),
    imageUrl: varchar("image_url", { length: 256 }).notNull().default(""),
    accent: varchar("accent", { length: 32 }).notNull().default("red"),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (table) => [uniqueIndex("categories_slug_idx").on(table.slug)],
);

export const brands = pgTable(
  "brands",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 96 }).notNull(),
    name: varchar("name", { length: 120 }).notNull(),
    country: varchar("country", { length: 64 }).notNull().default(""),
    tier: varchar("tier", { length: 24 }).notNull().default("premium"),
    description: text("description").notNull().default(""),
    foundedYear: integer("founded_year").notNull().default(1970),
  },
  (table) => [uniqueIndex("brands_slug_idx").on(table.slug)],
);

export const parts = pgTable(
  "parts",
  {
    id: serial("id").primaryKey(),
    sku: varchar("sku", { length: 32 }).notNull(),
    slug: varchar("slug", { length: 160 }).notNull(),
    name: varchar("name", { length: 200 }).notNull(),
    subtitle: varchar("subtitle", { length: 220 }).notNull().default(""),
    description: text("description").notNull().default(""),
    categoryId: integer("category_id")
      .notNull()
      .references(() => categories.id, { onDelete: "cascade" }),
    brandId: integer("brand_id")
      .notNull()
      .references(() => brands.id, { onDelete: "cascade" }),
    priceCents: integer("price_cents").notNull(),
    compareAtCents: integer("compare_at_cents"),
    rating: doublePrecision("rating").notNull().default(4.5),
    reviewCount: integer("review_count").notNull().default(0),
    stock: integer("stock").notNull().default(50),
    partCondition: varchar("part_condition", { length: 24 }).notNull().default("new"),
    warrantyMonths: integer("warranty_months").notNull().default(24),
    position: varchar("position", { length: 64 }).notNull().default("Universal"),
    features: jsonb("features").$type<string[]>().notNull().default([]),
    specs: jsonb("specs").$type<Record<string, string>>().notNull().default({}),
    isFeatured: boolean("is_featured").notNull().default(false),
    isDeal: boolean("is_deal").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("parts_slug_idx").on(table.slug),
    uniqueIndex("parts_sku_idx").on(table.sku),
    index("parts_category_idx").on(table.categoryId),
    index("parts_brand_idx").on(table.brandId),
  ],
);

/* ------------------------------------------------------------------ */
/* Fitment / garage                                                    */
/* ------------------------------------------------------------------ */

export const vehicles = pgTable(
  "vehicles",
  {
    id: serial("id").primaryKey(),
    make: varchar("make", { length: 64 }).notNull(),
    model: varchar("model", { length: 96 }).notNull(),
    yearFrom: integer("year_from").notNull(),
    yearTo: integer("year_to").notNull(),
    engine: varchar("engine", { length: 96 }).notNull().default(""),
    platform: varchar("platform", { length: 96 }).notNull().default(""),
  },
  (table) => [
    index("vehicles_make_idx").on(table.make),
    index("vehicles_model_idx").on(table.model),
  ],
);

export const fitments = pgTable(
  "fitments",
  {
    id: serial("id").primaryKey(),
    partId: integer("part_id")
      .notNull()
      .references(() => parts.id, { onDelete: "cascade" }),
    vehicleId: integer("vehicle_id")
      .notNull()
      .references(() => vehicles.id, { onDelete: "cascade" }),
    notes: text("notes").notNull().default(""),
  },
  (table) => [
    uniqueIndex("fitments_part_vehicle_idx").on(table.partId, table.vehicleId),
    index("fitments_vehicle_idx").on(table.vehicleId),
  ],
);

/* ------------------------------------------------------------------ */
/* Commerce                                                            */
/* ------------------------------------------------------------------ */

export const cartItems = pgTable(
  "cart_items",
  {
    id: serial("id").primaryKey(),
    sessionId: varchar("session_id", { length: 64 }).notNull(),
    partId: integer("part_id")
      .notNull()
      .references(() => parts.id, { onDelete: "cascade" }),
    quantity: integer("quantity").notNull().default(1),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("cart_items_session_part_idx").on(table.sessionId, table.partId),
    index("cart_items_session_idx").on(table.sessionId),
  ],
);

export const orders = pgTable(
  "orders",
  {
    id: serial("id").primaryKey(),
    orderNumber: varchar("order_number", { length: 24 }).notNull(),
    sessionId: varchar("session_id", { length: 64 }).notNull().default(""),
    customerName: varchar("customer_name", { length: 120 }).notNull(),
    email: varchar("email", { length: 160 }).notNull(),
    phone: varchar("phone", { length: 40 }).notNull().default(""),
    company: varchar("company", { length: 120 }).notNull().default(""),
    address1: varchar("address1", { length: 160 }).notNull().default(""),
    city: varchar("city", { length: 96 }).notNull().default(""),
    region: varchar("region", { length: 96 }).notNull().default(""),
    postalCode: varchar("postal_code", { length: 32 }).notNull().default(""),
    country: varchar("country", { length: 64 }).notNull().default(""),
    shippingMethod: varchar("shipping_method", { length: 32 }).notNull().default("ground"),
    vehicle: varchar("vehicle", { length: 160 }).notNull().default(""),
    subtotalCents: integer("subtotal_cents").notNull().default(0),
    shippingCents: integer("shipping_cents").notNull().default(0),
    taxCents: integer("tax_cents").notNull().default(0),
    totalCents: integer("total_cents").notNull().default(0),
    status: varchar("status", { length: 32 }).notNull().default("processing"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("orders_number_idx").on(table.orderNumber)],
);

export const orderItems = pgTable(
  "order_items",
  {
    id: serial("id").primaryKey(),
    orderId: integer("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    partId: integer("part_id").notNull(),
    name: varchar("name", { length: 200 }).notNull(),
    sku: varchar("sku", { length: 32 }).notNull(),
    imageUrl: varchar("image_url", { length: 256 }).notNull().default(""),
    unitPriceCents: integer("unit_price_cents").notNull(),
    quantity: integer("quantity").notNull().default(1),
  },
  (table) => [index("order_items_order_idx").on(table.orderId)],
);

/* ------------------------------------------------------------------ */
/* Engagement                                                          */
/* ------------------------------------------------------------------ */

export const reviews = pgTable(
  "reviews",
  {
    id: serial("id").primaryKey(),
    partId: integer("part_id")
      .notNull()
      .references(() => parts.id, { onDelete: "cascade" }),
    author: varchar("author", { length: 96 }).notNull(),
    rating: integer("rating").notNull().default(5),
    title: varchar("title", { length: 160 }).notNull().default(""),
    body: text("body").notNull().default(""),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("reviews_part_idx").on(table.partId)],
);

export const newsletterSubscribers = pgTable(
  "newsletter_subscribers",
  {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 160 }).notNull(),
    source: varchar("source", { length: 64 }).notNull().default("footer"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("newsletter_email_idx").on(table.email)],
);

export const supportTickets = pgTable("support_tickets", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 160 }).notNull(),
  topic: varchar("topic", { length: 96 }).notNull().default("general"),
  vehicle: varchar("vehicle", { length: 160 }).notNull().default(""),
  message: text("message").notNull(),
  status: varchar("status", { length: 24 }).notNull().default("open"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Category = typeof categories.$inferSelect;
export type Brand = typeof brands.$inferSelect;
export type Part = typeof parts.$inferSelect;
export type Vehicle = typeof vehicles.$inferSelect;
export type Review = typeof reviews.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
