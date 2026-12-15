import { listInquiries, listOrders } from "@/lib/store";
import { errorResponse, json, requireAdmin } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireAdmin();
    const [orders, inquiries] = await Promise.all([listOrders(), listInquiries()]);
    return json({ orders, inquiries });
  } catch (err) {
    return errorResponse(err, "سفارش‌ها بارگذاری نشدند.");
  }
}
