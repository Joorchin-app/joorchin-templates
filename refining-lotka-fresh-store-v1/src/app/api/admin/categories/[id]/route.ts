import { deleteCategory, saveCategory } from "@/lib/store";
import { errorResponse, json, readJson, requireAdmin, requireField } from "@/lib/http";
import type { Category } from "@/lib/types";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, ctx: Ctx) {
  try {
    await requireAdmin();
    const { id } = await ctx.params;
    const body = await readJson<Partial<Category>>(req);
    const saved = await saveCategory({
      id,
      slug: requireField(body.slug, "اسلاگ"),
      name: requireField(body.name, "نام دسته"),
      tagline: body.tagline ?? "",
      image: body.image ?? "",
      hue: body.hue || "#4c7a7a",
      sortOrder: Number(body.sortOrder) || 0,
      active: body.active ?? true,
    });
    return json({ category: saved });
  } catch (err) {
    return errorResponse(err, "دسته‌بندی به‌روزرسانی نشد.");
  }
}

export async function DELETE(_req: Request, ctx: Ctx) {
  try {
    await requireAdmin();
    const { id } = await ctx.params;
    await deleteCategory(id);
    return json({ ok: true });
  } catch (err) {
    return errorResponse(err, "دسته‌بندی حذف نشد.");
  }
}
