import { fail, json, requireAdmin } from "@/lib/api";
import { getContentStats, listContent } from "@/lib/content";
import { backendInfo } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const guard = await requireAdmin();
  if ("response" in guard) return guard.response;
  try {
    const [stats, content] = await Promise.all([getContentStats(), listContent()]);
    return json({ ok: true, data: { stats, content, ...backendInfo() } });
  } catch (error) {
    return fail((error as Error).message ?? "خطا در خواندن آمار", 500);
  }
}
