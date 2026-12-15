import { listCategories, saveCategory } from "@/lib/store";
import { errorResponse, json, readJson, requireAdmin, requireField } from "@/lib/http";
import type { Category } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireAdmin();
    const categories = await listCategories(false);
    return json({ categories });
  } catch (err) {
    return errorResponse(err, "دسته‌بندی‌ها بارگذاری نشدند.");
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await readJson<Partial<Category>>(req);
    const slug = requireField(body.slug, "اسلاگ");
    if (!/^[a-z0-9-]+$/.test(slug)) {
      return json({ error: "اسلاگ فقط باید حروف کوچک انگلیسی، عدد و خط تیره باشد." }, { status: 400 });
    }
    const saved = await saveCategory({
      slug,
      name: requireField(body.name, "نام دسته"),
      tagline: body.tagline ?? "",
      image: body.image ?? "",
      hue: body.hue || "#4c7a7a",
      sortOrder: Number(body.sortOrder) || 0,
      active: body.active ?? true,
    });
    return json({ category: saved }, { status: 201 });
  } catch (err) {
    return errorResponse(err, "دسته‌بندی ذخیره نشد.");
  }
}
