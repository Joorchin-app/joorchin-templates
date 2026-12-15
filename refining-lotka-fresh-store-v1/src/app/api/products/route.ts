import { listProducts } from "@/lib/store";
import { errorResponse, json } from "@/lib/http";
import type { ProductQuery } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const query: ProductQuery = {
      category: url.searchParams.get("category") ?? undefined,
      featured: url.searchParams.get("featured") === "true" ? true : undefined,
      q: url.searchParams.get("q") ?? undefined,
      sort: (url.searchParams.get("sort") as ProductQuery["sort"]) ?? undefined,
      limit: url.searchParams.get("limit") ? Number(url.searchParams.get("limit")) : undefined,
    };
    const products = await listProducts(query, true);
    return json({ products, count: products.length });
  } catch (err) {
    return errorResponse(err, "محصولات بارگذاری نشدند.");
  }
}
