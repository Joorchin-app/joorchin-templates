"use client";

import Link from "next/link";
import { Badge, EmptyRow, Panel, RowSkeleton } from "@/components/admin/ui";
import { faDate, faInt, faNum } from "@/lib/format";

interface Overview {
  products: number;
  categories: number;
  activeProducts: number;
  featuredProducts: number;
  orders: number;
  pendingOrders: number;
  inquiries: number;
  mode: "joorchin" | "local";
}

interface OrderRow {
  id?: number;
  code: string;
  customer: string;
  total: number;
  status: string;
  createdAt?: string;
}

export function OverviewView({
  overview,
  loading,
  onRetry,
}: {
  overview: Overview | null;
  loading: boolean;
  onRetry: () => void;
}) {
  if (loading) return <RowSkeleton rows={3} />;
  if (!overview) {
    return (
      <Panel title="نمای کلی">
        <EmptyRow>
          داده‌های داشبورد در دسترس نیست.{" "}
          <button type="button" onClick={onRetry} className="font-bold text-deep underline">
            تلاش دوباره
          </button>
        </EmptyRow>
      </Panel>
    );
  }

  const stats = [
    { label: "کل محصولات", value: overview.products, hint: `${faNum(overview.activeProducts)} فعال` },
    { label: "دسته‌بندی", value: overview.categories, hint: "در سایت نمایش داده می‌شود" },
    { label: "محصول ویژه", value: overview.featuredProducts, hint: "در صفحهٔ اصلی" },
    { label: "سفارش‌ها", value: overview.orders, hint: `${faNum(overview.pendingOrders)} در انتظار` },
    { label: "پیام‌ها", value: overview.inquiries, hint: "از فرم تماس" },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-line bg-paper p-5">
            <p className="eyebrow">{s.label}</p>
            <p className="num mt-2 font-heading text-3xl font-bold text-deep">{faNum(s.value)}</p>
            <p className="mt-1 text-[0.75rem] text-ink-soft">{s.hint}</p>
          </div>
        ))}
      </div>

      <Panel
        title="شروع سریع"
        description="محتوایی که عوض کنید، بلافاصله روی سایت فروشگاه دیده می‌شود."
      >
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/admin/products", label: "افزودن یا ویرایش محصول", desc: "نام، قیمت، تصویر، موجودی" },
            { href: "/admin/categories", label: "مدیریت دسته‌بندی‌ها", desc: "نام، توضیح، تصویر و رنگ" },
            { href: "/admin/content", label: "ویرایش محتوای صفحه‌ها", desc: "بنر، معرفی، گالری، پرسش‌ها" },
            { href: "/admin/orders", label: "دیدن سفارش‌ها", desc: "تأیید، ارسال یا لغو سفارش" },
            { href: "/admin/settings", label: "تنظیمات فروشگاه", desc: "تلفن، نشانی، ساعت کاری، ارسال" },
            { href: "/products", label: "پیش‌نمایش سایت", desc: "دیدن نتیجه به‌صورت بازدیدکننده" },
          ].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-xl border border-line p-4 transition hover:border-deep hover:bg-ice/60"
              >
                <p className="font-heading text-sm font-bold">{item.label}</p>
                <p className="mt-1 text-[0.78rem] text-ink-soft">{item.desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="آخرین وضعیت" description="خلاصه‌ای از فروشگاه در یک نگاه.">
        <div className="flex flex-wrap gap-3">
          <Badge tone={overview.pendingOrders > 0 ? "clay" : "green"}>
            {overview.pendingOrders > 0
              ? `${faNum(overview.pendingOrders)} سفارش در انتظار تأیید`
              : "سفارش جدیدی در انتظار نیست"}
          </Badge>
          <Badge tone="neutral">
            {overview.mode === "joorchin" ? "متصل به Joorchin" : "پایگاه‌دادهٔ محلی"}
          </Badge>
          <Badge tone="neutral">
            {faNum(overview.products)} محصول در فهرست
          </Badge>
        </div>
        <p className="mt-4 text-[0.82rem] leading-relaxed text-ink-soft">
          {overview.mode === "joorchin"
            ? "همهٔ خواندن‌ها و نوشتن‌ها از طریق @joorchin/client-sdk انجام می‌شود و تغییرات بلافاصله در سایت بازتاب می‌یابد."
            : "شناسهٔ جورچین تنظیم نشده است؛ داده‌ها در PostgreSQL همین پروژه ذخیره می‌شوند و پس از افزودن NEXT_PUBLIC_JOORCHIN_APP_ID به همان شکل از طریق SDK خوانده می‌شوند."}
        </p>
      </Panel>
    </div>
  );
}

export function OrderStatusBadge({ status }: { status: string }) {
  const tone =
    status === "delivered" ? "green" : status === "cancelled" ? "clay" : "neutral";
  const label =
    status === "pending"
      ? "در انتظار"
      : status === "confirmed"
        ? "تأیید شد"
        : status === "delivered"
          ? "تحویل شد"
          : "لغو شد";
  return <Badge tone={tone}>{label}</Badge>;
}

export { faDate, faInt };
