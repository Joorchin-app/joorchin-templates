import { fail, json, mutationResponse, requireAdmin } from "@/lib/api";
import { listCategories, saveCategory } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  const guard = await requireAdmin();
  if ("response" in guard) return guard.response;
  try {
    return json({ ok: true, data: await listCategories({ includeHidden: true }) });
  } catch (error) {
    return fail((error as Error).message ?? "خطا در خواندن دسته‌ها", 500);
  }
}

export async function POST(request: Request) {
  const guard = await requireAdmin();
  if ("response" in guard) return guard.response;
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("بدنهٔ درخواست نامعتبر است", 400);
  }
  return mutationResponse(await saveCategory(body));
}
