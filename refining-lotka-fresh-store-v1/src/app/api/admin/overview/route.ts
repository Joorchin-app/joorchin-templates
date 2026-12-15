import { getOverview } from "@/lib/store";
import { errorResponse, json, requireAdmin } from "@/lib/http";
import { joorchinMode } from "@/lib/joorchin";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireAdmin();
    const overview = await getOverview();
    return json({ overview, mode: joorchinMode() });
  } catch (err) {
    return errorResponse(err, "داشبورد بارگذاری نشد.");
  }
}
