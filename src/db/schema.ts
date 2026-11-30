import {
  serial,
  integer,
  text,
  timestamp,
  boolean,
  primaryKey,
  pgTable,
  index,
  numeric,
} from "drizzle-orm/pg-core";

/* ------------------------------------------------------------------ */
/* Catalogue                                                          */
/* ------------------------------------------------------------------ */

export const products = pgTable(
  "products",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    line: text("line").notNull(), // e.g. "Autumn Index No. 04"
    gender: text("gender").notNull(), // men | women | unisex
    category: text("category").notNull(), // outerwear | knitwear | shirting | tailoring | dresses | accessories
    colorName: text("color_name").notNull(),
    colorHex: text("color_hex").notNull(),
    price: integer("price").notNull(), // cents
    compareAt: integer("compare_at"), // cents, anchor price
    description: text("description").notNull(),
    story: text("story").notNull(),
    fit: text("fit").notNull(),
    fabric: text("fabric").notNull(),
    care: text("care").notNull(),
    origin: text("origin").notNull(),
    badge: text("badge"), // e.g. "Final markdown"
    featured: boolean("featured").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("products_gender_idx").on(t.gender), index("products_category_idx").on(t.category)],
);

export const productImages = pgTable("product_images", {
  id: serial("id").primaryKey(),
  productId: integer("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  url: text("url").notNull(),
  alt: text("alt").notNull(),
  caption: text("caption"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const productVariants = pgTable(
  "product_variants",
  {
    id: serial("id").primaryKey(),
    productId: integer("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    size: text("size").notNull(),
    sku: text("sku").notNull().unique(),
    stock: integer("stock").notNull().default(0),
  },
  (t) => [index("variants_product_idx").on(t.productId)],
);

/* ------------------------------------------------------------------ */
/* Social proof                                                        */
/* ------------------------------------------------------------------ */

export const reviews = pgTable(
  "reviews",
  {
    id: serial("id").primaryKey(),
    productId: integer("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    author: text("author").notNull(),
    location: text("location").notNull(),
    rating: integer("rating").notNull(),
    title: text("title").notNull(),
    body: text("body").notNull(),
    fit: text("fit"), // "Runs small" | "True to size" | "Runs large"
    verified: boolean("verified").notNull().default(false),
    helpful: integer("helpful").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("reviews_product_idx").on(t.productId)],
);

/* ------------------------------------------------------------------ */
/* Commerce                                                            */
/* ------------------------------------------------------------------ */

export const carts = pgTable("carts", {
  id: text("id").primaryKey(),
  holdExpiresAt: timestamp("hold_expires_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const cartItems = pgTable(
  "cart_items",
  {
    cartId: text("cart_id")
      .notNull()
      .references(() => carts.id, { onDelete: "cascade" }),
    variantId: integer("variant_id")
      .notNull()
      .references(() => productVariants.id, { onDelete: "cascade" }),
    qty: integer("qty").notNull().default(1),
  },
  (t) => [primaryKey({ columns: [t.cartId, t.variantId] })],
);

export const orders = pgTable("orders", {
  id: text("id").primaryKey(), // "JT-8F42K1"
  email: text("email").notNull(),
  name: text("name").notNull(),
  phone: text("phone"),
  address1: text("address1").notNull(),
  address2: text("address2"),
  city: text("city").notNull(),
  postcode: text("postcode").notNull(),
  country: text("country").notNull(),
  shippingMethod: text("shipping_method").notNull(),
  shippingCost: integer("shipping_cost").notNull().default(0),
  discountCode: text("discount_code"),
  discountAmount: integer("discount_amount").notNull().default(0),
  subtotal: integer("subtotal").notNull(),
  total: integer("total").notNull(),
  status: text("status").notNull().default("confirmed"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const orderItems = pgTable(
  "order_items",
  {
    id: serial("id").primaryKey(),
    orderId: text("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productId: integer("product_id").notNull(),
    name: text("name").notNull(),
    size: text("size").notNull(),
    price: integer("price").notNull(),
    qty: integer("qty").notNull(),
    image: text("image"),
  },
  (t) => [index("order_items_product_idx").on(t.productId)],
);

/* ------------------------------------------------------------------ */
/* Marketing                                                           */
/* ------------------------------------------------------------------ */

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  source: text("source").notNull().default("footer"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const discountCodes = pgTable("discount_codes", {
  code: text("code").primaryKey(),
  percentOff: integer("percent_off").notNull(),
  minSpend: integer("min_spend").notNull().default(0),
  active: boolean("active").notNull().default(true),
  usageCount: integer("usage_count").notNull().default(0),
});

export const wishlistItems = pgTable(
  "wishlist_items",
  {
    sessionId: text("session_id").notNull(),
    productId: integer("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.sessionId, t.productId] })],
);

/* numeric export kept for drizzle-kit introspection stability */
export type Product = typeof products.$inferSelect;
export type Variant = typeof productVariants.$inferSelect;
export type Review = typeof reviews.$inferSelect;
export type CartItemRow = typeof cartItems.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type _NumericGuard = typeof numeric;
