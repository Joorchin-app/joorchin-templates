import { NextResponse } from "next/server";
import { getCategories, getProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const category = url.searchParams.get("cat") ?? undefined;
  const featured = url.searchParams.get("featured") === "1";

  try {
    const [products, categories] = await Promise.all([
      getProducts({ category, featured }),
      getCategories(),
    ]);
    return NextResponse.json({ ok: true, products, categories });
  } catch (err) {
    console.error("[products]", err);
    return NextResponse.json({ ok: false, products: [], categories: [] }, { status: 500 });
  }
}
