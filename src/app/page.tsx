import { Header, SectionRail } from "@/components/header";
import { Hero } from "@/components/hero";
import { Beans } from "@/components/beans";
import { Machines } from "@/components/machines";
import { Bootstrap } from "@/components/bootstrap";
import { Studio } from "@/components/studio";
import { Proof } from "@/components/proof";
import { Closing } from "@/components/closing";
import { db } from "@/db";
import { products } from "@/db/schema";
import { fallbackBeans, fallbackMachines, type Product } from "@/lib/catalog";

export const dynamic = "force-dynamic";

async function loadProducts(): Promise<{
  beans: Product[];
  machines: Product[];
}> {
  try {
    const rows = await db.select().from(products);
    const map = (r: (typeof rows)[number]): Product => ({
      slug: r.slug,
      name: r.name,
      category: (r.category as Product["category"]) ?? "bean",
      origin: r.origin,
      process: r.process,
      roast: r.roast,
      notes: r.notes,
      blurb: r.blurb,
      price: Number(r.price),
      unit: r.unit,
      score: r.score ? Number(r.score) : null,
      stock: r.stock,
      specs: (r.specs as Array<[string, string]>) ?? [],
    });
    const all = rows.map(map);
    const beans = all.filter((p) => p.category === "bean");
    const machines = all.filter((p) => p.category !== "bean");
    if (beans.length && machines.length) return { beans, machines };
  } catch {
    /* database not reachable — fall back to the built-in catalogue */
  }
  return { beans: fallbackBeans, machines: fallbackMachines };
}

export default async function Page() {
  const { beans, machines } = await loadProducts();

  return (
    <main>
      <Header />
      <SectionRail />
      <Hero />
      <Beans products={beans} />
      <Machines products={machines} />
      <Bootstrap />
      <Studio />
      <Proof />
      <Closing />
    </main>
  );
}
