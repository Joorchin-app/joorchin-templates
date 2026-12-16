import { useCallback, useEffect, useState } from "react";
import { EmptyRow, Notice, Panel, RowSkeleton, inputClass } from "@/components/admin/ui";
import { OrderStatusBadge } from "@/components/admin/OverviewView";
import { getInbox, updateStatus } from "@/lib/store";
import { inbox } from "@/lib/entities";
import { faDate, faNum } from "@/lib/format";
import type { Inquiry, Order } from "@/lib/types";

const STATUSES: Order["status"][] = ["pending", "confirmed", "delivered", "cancelled"];

export function OrdersManager() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [inquiries, setInquiries] = useState<(Inquiry & { id: string })[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const load = useCallback(async () => {
    setError("");
    try {
      const res = await getInbox();
      setOrders(res.orders);
      setInquiries(res.inquiries);
    } catch (err) {
      setOrders([]);
      setError(err instanceof Error ? err.message : "سفارش‌ها بارگذاری نشدند.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, attempt]);

  const changeStatus = async (order: Order, status: Order["status"]) => {
    setBusy(true);
    setError("");
    try {
      await updateStatus(order.id, status);
      setNotice(`سفارش ${order.code} به‌روزرسانی شد.`);
      setAttempt((n) => n + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "به‌روزرسانی ناموفق بود.");
    } finally {
      setBusy(false);
    }
  };

  const removeInquiry = async (id: string) => {
    if (!window.confirm("این پیام حذف شود؟")) return;
    setBusy(true);
    try {
      await inbox().remove(id);
      setNotice("پیام حذف شد.");
      setAttempt((n) => n + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "حذف ناموفق بود.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <Notice tone="ok">{notice}</Notice>
      <Notice tone="error">{error}</Notice>

      <Panel title={`سفارش‌ها (${faNum(orders?.length ?? 0)})`}>
        {orders === null ? (
          <RowSkeleton />
        ) : orders.length === 0 ? (
          <EmptyRow>هنوز سفارشی ثبت نشده است. سفارش‌های سایت از همین‌جا مدیریت می‌شوند.</EmptyRow>
        ) : (
          <ul className="space-y-3">
            {orders.map((order) => (
              <li key={String(order.id ?? order.code)} className="rounded-xl border border-line p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-heading text-sm font-bold">
                      <span className="num">{order.code}</span> — {order.customer}
                    </p>
                    <p className="num mt-0.5 text-[0.8rem] text-ink-soft">
                      {order.phone} · {faDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <OrderStatusBadge status={order.status} />
                    <select
                      value={order.status}
                      disabled={busy}
                      onChange={(e) => changeStatus(order, e.target.value as Order["status"])}
                      className={`${inputClass} w-36 py-2`}
                      aria-label={`وضعیت سفارش ${order.code}`}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s === "pending"
                            ? "در انتظار"
                            : s === "confirmed"
                              ? "تأیید شد"
                              : s === "delivered"
                                ? "تحویل شد"
                                : "لغو شد"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <p className="mt-3 whitespace-pre-wrap border-t border-line pt-3 text-sm">{order.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel title={`پیام‌های تماس (${faNum(inquiries.length)})`}>
        {inquiries.length === 0 ? (
          <EmptyRow>پیامی از فرم تماس ثبت نشده است.</EmptyRow>
        ) : (
          <ul className="space-y-3">
            {inquiries.map((item) => (
              <li
                key={String(item.id)}
                className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-line p-4"
              >
                <div className="min-w-0">
                  <p className="font-heading text-sm font-bold">
                    {item.name}
                    {item.phone ? <span className="num text-ink-soft"> · {item.phone}</span> : null}
                    {item.email ? (
                      <span dir="ltr" className="text-ink-soft"> · {item.email}</span>
                    ) : null}
                  </p>
                  <p className="mt-1 whitespace-pre-wrap text-[0.88rem] text-ink-soft">
                    {item.message}
                  </p>
                  <p className="num mt-2 text-[0.72rem] text-crest">{faDate(item.createdAt)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeInquiry(item.id)}
                  disabled={busy}
                  className="shrink-0 rounded-full border border-line px-4 py-2 text-[0.78rem] text-clay transition hover:border-clay disabled:opacity-50"
                >
                  حذف
                </button>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}
