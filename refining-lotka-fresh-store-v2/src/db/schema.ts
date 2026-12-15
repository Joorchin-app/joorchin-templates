import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

/** دسته‌بندی محصولات — mirrors the `category` Joorchin model. */
export const categories = pgTable("categories", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull().default(""),
  description: text("description").notNull().default(""),
  image: text("image").notNull().default(""),
  hue: text("hue").notNull().default("#17564A"),
  sortOrder: integer("sort_order").notNull().default(0),
  visible: boolean("visible").notNull().default(true),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/** محصولات — mirrors the `product` Joorchin model. */
export const products = pgTable("products", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  categoryId: text("category_id")
    .notNull()
    .references(() => categories.id, { onDelete: "set null" }),
  price: integer("price").notNull().default(0),
  unit: text("unit").notNull().default("کیلوگرم"),
  stock: integer("stock").notNull().default(0),
  origin: text("origin").notNull().default(""),
  tags: text("tags").array().notNull().default([]),
  image: text("image").notNull().default(""),
  gallery: text("gallery").array().notNull().default([]),
  featured: boolean("featured").notNull().default(false),
  visible: boolean("visible").notNull().default(true),
  rating: integer("rating").notNull().default(48),
  reviewCount: integer("review_count").notNull().default(0),
  sortOrder: integer("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/**
 * Website content + configuration — mirrors the `site_content` / `site_setting`
 * Joorchin models. One row per editable block (hero, promo, about, …) or key.
 */
export const contentBlocks = pgTable("content_blocks", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const adminUsers = pgTable("admin_users", {
  id: text("id").primaryKey(),
  phone: text("phone").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("owner"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const adminSessions = pgTable("admin_sessions", {
  token: text("token").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => adminUsers.id, { onDelete: "cascade" }),
  /** Joorchin staff access token when the session came from a Joorchin sign-in. */
  jToken: text("j_token"),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull().default(""),
  email: text("email").notNull().default(""),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type Category = typeof categories.$inferSelect;
export type Product = typeof products.$inferSelect;
export type ContentBlock = typeof contentBlocks.$inferSelect;
export type AdminUser = typeof adminUsers.$inferSelect;
export type Inquiry = typeof inquiries.$inferSelect;
