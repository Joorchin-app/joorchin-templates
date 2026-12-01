import { pgTable, text, integer, boolean, timestamp, jsonb, uuid, serial } from "drizzle-orm/pg-core";
import type { Product } from "@/lib/catalog";

export const products = pgTable("fresh_products", {
  id: text("id").primaryKey(),
  data: jsonb("data").$type<Product>().notNull(),
  active: boolean("active").default(true).notNull(),
});

export type OrderItem = { productId: string; nameEn: string; nameFa: string; quantity: number; price: number; imageKey: Product["imageKey"]; weight: string; weightFa: string };
export const orders = pgTable("fresh_orders", {
  id: uuid("id").defaultRandom().primaryKey(),
  number: serial("number").notNull().unique(),
  requestKey: uuid("request_key").notNull().unique(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  area: text("area").notNull(),
  deliveryDate: text("delivery_date").notNull(),
  deliverySlot: text("delivery_slot").notNull(),
  items: jsonb("items").$type<OrderItem[]>().notNull(),
  subtotal: integer("subtotal").notNull(),
  deliveryFee: integer("delivery_fee").notNull(),
  total: integer("total").notNull(),
  status: text("status").default("confirmed").notNull(),
  language: text("language").default("en").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const subscribers = pgTable("fresh_subscribers", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").unique().notNull(),
  language: text("language").default("en").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const inquiries = pgTable("fresh_inquiries", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
