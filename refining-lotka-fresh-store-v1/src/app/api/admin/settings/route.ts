import { getSettings, saveSetting } from "@/lib/store";
import { errorResponse, json, readJson, requireAdmin, requireField } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireAdmin();
    return json({ settings: await getSettings() });
  } catch (err) {
    return errorResponse(err, "تنظیمات بارگذاری نشدند.");
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin();
    const body = await readJson<{ key?: string; value?: unknown }>(req);
    const key = requireField(body.key, "کلید تنظیم");
    await saveSetting(key, body.value ?? {});
    return json({ ok: true, key });
  } catch (err) {
    return errorResponse(err, "تنظیمات ذخیره نشدند.");
  }
}
