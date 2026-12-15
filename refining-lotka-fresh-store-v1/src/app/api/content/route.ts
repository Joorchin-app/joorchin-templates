import { getContent } from "@/lib/store";
import { errorResponse, json } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const key = url.searchParams.get("key");
    const content = await getContent();
    if (key) {
      const block = content[key];
      if (!block) return json({ error: "بخش پیدا نشد." }, { status: 404 });
      return json({ block });
    }
    return json({ content });
  } catch (err) {
    return errorResponse(err, "محتوا بارگذاری نشد.");
  }
}
