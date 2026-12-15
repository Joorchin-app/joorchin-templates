import { listProducts, saveProduct } from "@/lib/store";
import { errorResponse, json, readJson, requireAdmin, requireField } from "@/lib/http";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireAdmin();
    const products = await listProducts({}, false);
    return json({ products });
  } catch (err) {
    return errorResponse(err, "محصولات بارگذاری نشدند.");
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await readJson<Partial<Product>>(req);
    const slug = requireField(body.slug, "اسلاگ");
    if (!/^[a-z0-9-]+$/.test(slug)) {
      return json({ error: "اسلاگ فقط باید حروف کوچک انگلیسی، عدد و خط تیره باشد." }, { status: 400 });
    }
    const saved = await saveProduct({
      slug,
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
    return json({ product: saved }, { status: 201 });
  } catch (err) {
    return errorResponse(err, "محصول ذخیره نشد.");
  }
}
