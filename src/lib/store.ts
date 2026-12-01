import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { seedProducts } from "./catalog";

export async function getProducts() {
  let rows = await db.select().from(products).where(eq(products.active, true));
  if (rows.length === 0) {
    await db.insert(products).values(seedProducts.map((product) => ({ id: product.id, data: product }))).onConflictDoNothing();
    rows = await db.select().from(products).where(eq(products.active, true));
  }
  const order = seedProducts.map((product) => product.id);
  return rows.map((row) => row.data).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}
