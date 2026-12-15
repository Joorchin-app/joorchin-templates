import { getSettings } from "@/lib/store";
import { errorResponse, json } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return json({ settings: await getSettings() });
  } catch (err) {
    return errorResponse(err, "تنظیمات بارگذاری نشدند.");
  }
}
