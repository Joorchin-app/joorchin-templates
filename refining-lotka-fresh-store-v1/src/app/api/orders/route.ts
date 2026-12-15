import { createOrder, getSettings } from "@/lib/store";
import { errorResponse, json, readJson, requireField } from "@/lib/http";
import type { OrderItem } from "@/lib/types";

export const dynamic = "force-dynamic";

interface OrderBody {
  customer?: string;
  phone?: string;
  address?: string;
  note?: string;
  items?: OrderItem[];
}

export async function POST(req: Request) {
  try {
    const body = await readJson<OrderBody>(req);
    const customer = requireField(body.customer, "نام");
    const phone = requireField(body.phone, "شمارهٔ تماس");
    const items = Array.isArray(body.items) ? body.items.filter((i) => i && i.slug) : [];
    if (items.length === 0) {
      return json({ error: "سبد خرید خالی است." }, { status: 400 });
    }
    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

    const settings = await getSettings();
    const general = (settings.general ?? {}) as Record<string, number | string>;
    const minOrder = Number(general.minOrder ?? 0);
    if (minOrder && total < minOrder) {
      return json(
        { error: `حداقل سفارش ${minOrder.toLocaleString("fa-IR")} تومان است.` },
        { status: 400 },
      );
    }

    const order = await createOrder({
      customer,
      phone,
      address: (body.address ?? "").slice(0, 400),
      note: (body.note ?? "").slice(0, 1000),
      items: items.map((i) => ({
        slug: i.slug,
        name: i.name,
        qty: Math.max(1, Math.min(99, Number(i.qty) || 1)),
        price: Number(i.price) || 0,
        variant: i.variant,
      })),
      total,
    });
    return json({ ok: true, order: { code: order.code, total: order.total } });
  } catch (err) {
    return errorResponse(err, "سفارش ثبت نشد.");
  }
}
