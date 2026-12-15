import { deleteInquiry } from "@/lib/store";
import { errorResponse, json, requireAdmin } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    const { id } = await ctx.params;
    await deleteInquiry(id);
    return json({ ok: true });
  } catch (err) {
    return errorResponse(err, "پیام حذف نشد.");
  }
}
