import { deleteProduct, saveProduct } from "@/lib/store";
import { errorResponse, json, readJson, requireAdmin, requireField } from "@/lib/http";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, ctx: Ctx) {
  try {
    await requireAdmin();
    const { id } = await ctx.params;
    const body = await readJson<Partial<Product>>(req);
    const saved = await saveProduct({
      id,
      slug: requireField(body.slug, "اسلاگ"),
      name: requireField(body.name, "نام محصول"),
      categorySlug: body.categorySlug ?? "",
      description: body.description ?? "",
      image: body.image ?? "",
      priceToman: Number(body.priceToman) || 0,
      unit: body.unit || "کیلوگرم",
      variants: Array.isArray(body.variants) ? body.variants : [],
      stock: Number(body.stock) || 0,
      origin: body.origin ?? "",
      tags: Array.isArray(body.tags) ? body.tags : [],
      rating: Number(body.rating) || 50,
      reviewCount: Number(body.reviewCount) || 0,
      featured: Boolean(body.featured),
      active: body.active ?? true,
      sortOrder: Number(body.sortOrder) || 0,
    });
    return json({ product: saved });
  } catch (err) {
    return errorResponse(err, "محصول به‌روزرسانی نشد.");
  }
}

export async function DELETE(_req: Request, ctx: Ctx) {
  try {
    await requireAdmin();
    const { id } = await ctx.params;
    await deleteProduct(id);
    return json({ ok: true });
  } catch (err) {
    return errorResponse(err, "محصول حذف نشد.");
  }
}
