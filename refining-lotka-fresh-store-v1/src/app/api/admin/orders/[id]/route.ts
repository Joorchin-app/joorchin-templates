import { updateOrderStatus } from "@/lib/store";
import { errorResponse, json, readJson, requireAdmin } from "@/lib/http";
import type { Order } from "@/lib/types";

export const dynamic = "force-dynamic";

const ALLOWED: Order["status"][] = ["pending", "confirmed", "delivered", "cancelled"];

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    const { id } = await ctx.params;
    const body = await readJson<{ status?: Order["status"] }>(req);
    if (!body.status || !ALLOWED.includes(body.status)) {
      return json({ error: "وضعیت نامعتبر است." }, { status: 400 });
    }
    await updateOrderStatus(id, body.status);
    return json({ ok: true });
  } catch (err) {
    return errorResponse(err, "وضعیت سفارش به‌روزرسانی نشد.");
  }
}
