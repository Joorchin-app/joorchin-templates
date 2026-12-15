import { getProductBySlug } from "@/lib/store";
import { errorResponse, json } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await ctx.params;
    const product = await getProductBySlug(decodeURIComponent(slug));
    if (!product) return json({ error: "محصول پیدا نشد." }, { status: 404 });
    return json({ product });
  } catch (err) {
    return errorResponse(err, "محصول بارگذاری نشد.");
  }
}
