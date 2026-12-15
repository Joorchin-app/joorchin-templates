import { listCategories } from "@/lib/store";
import { errorResponse, json } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const categories = await listCategories(true);
    return json({ categories, count: categories.length });
  } catch (err) {
    return errorResponse(err, "دسته‌بندی‌ها بارگذاری نشدند.");
  }
}
