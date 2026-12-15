import { createInquiry } from "@/lib/store";
import { errorResponse, json, readJson, requireField } from "@/lib/http";
import type { Inquiry } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await readJson<Partial<Inquiry>>(req);
    const name = requireField(body.name, "نام");
    const message = requireField(body.message, "پیام");
    if (message.length > 2000) {
      return json({ error: "پیام بیش از حد مجاز است." }, { status: 400 });
    }
    await createInquiry({
      name,
      email: (body.email ?? "").slice(0, 254),
      phone: (body.phone ?? "").slice(0, 40),
      message,
    });
    return json({ ok: true });
  } catch (err) {
    return errorResponse(err, "پیام ارسال نشد.");
  }
}
