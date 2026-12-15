import { fail, json, mutationResponse, requireAdmin } from "@/lib/api";
import { SEED_CONTENT } from "@/lib/seed";
import { listContent, readContent, saveContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  const guard = await requireAdmin();
  if ("response" in guard) return guard.response;
  try {
    const content = await listContent();
    return json({ ok: true, data: content });
  } catch (error) {
    return fail((error as Error).message ?? "خطا در خواندن محتوا", 500);
  }
}

export async function PUT(request: Request) {
  const guard = await requireAdmin();
  if ("response" in guard) return guard.response;

  let body: { key?: string; value?: Record<string, unknown> };
  try {
    body = await request.json();
  } catch {
    return fail("بدنهٔ درخواست نامعتبر است", 400);
  }

  const key = body.key ?? "";
  if (!(key in SEED_CONTENT)) return fail(`بلوک محتوای «${key}» تعریف نشده است`, 404);
  if (!body.value || typeof body.value !== "object") return fail("مقدار جدید الزامی است", 400);

  const current = await readContent(key);
  const merged = { ...current, ...body.value };
  return mutationResponse(await saveContent(key, merged));
}
