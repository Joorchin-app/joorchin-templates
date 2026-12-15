import { clearSession } from "@/lib/auth";
import { errorResponse, json } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    await clearSession();
    return json({ ok: true });
  } catch (err) {
    return errorResponse(err, "خروج ناموفق بود.");
  }
}
