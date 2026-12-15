import { getContent, saveContent } from "@/lib/store";
import { errorResponse, json, readJson, requireAdmin, requireField } from "@/lib/http";
import type { ContentBlock } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireAdmin();
    return json({ content: await getContent() });
  } catch (err) {
    return errorResponse(err, "محتوا بارگذاری نشد.");
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin();
    const body = await readJson<Partial<ContentBlock>>(req);
    const saved = await saveContent({
      key: requireField(body.key, "کلید بخش"),
      title: body.title ?? "",
      subtitle: body.subtitle ?? "",
      body: body.body ?? "",
      image: body.image ?? "",
      link: body.link ?? "",
      meta: body.meta ?? {},
    });
    return json({ block: saved });
  } catch (err) {
    return errorResponse(err, "محتوا ذخیره نشد.");
  }
}
