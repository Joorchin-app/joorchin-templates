import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Package,
  Star,
  Tags,
  Inbox,
} from "lucide-react";
import { AdminHeader, EmptyState } from "@/components/admin/ui";
import { backendInfo } from "@/lib/api";
import { getContentStats, listInquiries } from "@/lib/content";
import { faThousands, formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

const CARDS = [
  { key: "products", label: "کل محصولات", icon: Package },
  { key: "visibleProducts", label: "قابل نمایش", icon: Package },
  { key: "categories", label: "دسته‌بندی", icon: Tags },
  { key: "featured", label: "محصول ویژه", icon: Star },
  { key: "outOfStock", label: "ناموجود", icon: AlertTriangle },
  { key: "inquiries", label: "پیام‌های دریافتی", icon: Inbox },
] as const;

export default async function AdminOverviewPage() {
  const [stats, inquiries, backend] = await Promise.all([
    getContentStats(),
    listInquiries(8),
    Promise.resolve(backendInfo()),
  ]);

  return (
    <>
      <AdminHeader
        eyebrow="نمای کلی"
        title="سلام، پیشخوان‌دار"
        description="وضعیت کاتالوگ و پیام‌های رسیده در یک نگاه."
        actions={
          <>
            <Link href="/admin/products" className="btn-solid">
              <Package size={16} /> مدیریت محصولات
            </Link>
            <Link href="/" className="btn-outline">
              مشاهدهٔ سایت
              <ArrowLeft size={15} />
            </Link>
          </>
        }
      />

      <div
        className={`mb-6 flex flex-wrap items-center gap-3 border-2 px-4 py-3 text-sm ${
          backend.connected
            ? "border-pine bg-pine/10 text-pine"
            : "border-amber-600/60 bg-amber-50 text-amber-900"
        }`}
      >
        <span
          className={`h-2.5 w-2.5 rounded-full ${backend.connected ? "bg-pine" : "bg-amber-600"}`}
        />
        {backend.connected ? (
          <span>
            متصل به Joorchin با شناسهٔ{" "}
            <span className="num font-bold" dir="ltr">
              {backend.appId}
            </span>
            .
          </span>
        ) : (
          <span>
            شناسهٔ Joorchin تعریف نشده (<code className="num">JOORCHIN_APP_ID</code>)؛
            محتوا در پایگاه‌دادهٔ محلی ذخیره و خوانده می‌شود. پس از اتصال، خواندن و
            نوشتن از طریق SDK انجام می‌گیرد.
          </span>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {CARDS.map((c) => {
          const Icon = c.icon;
          const value = stats[c.key as keyof typeof stats];
          const highlight = c.key === "outOfStock" && value > 0;
          return (
            <div
              key={c.key}
              className={`border bg-paper p-5 ${
                highlight ? "border-danger" : "border-kraft-line"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="eyebrow text-ink-faint">{c.label}</span>
                <Icon size={17} className={highlight ? "text-danger" : "text-sage"} />
              </div>
              <p
                className={`num mt-3 text-4xl font-black ${
                  highlight ? "text-danger" : "text-pine"
                }`}
              >
                {faThousands(value)}
              </p>
            </div>
          );
        })}
      </div>

      <section className="mt-9">
        <div className="mb-4 flex items-end justify-between gap-3 border-b-2 border-pine pb-3">
          <h2 className="font-display text-xl text-pine">آخرین پیام‌ها</h2>
          <Link href="/contact" className="text-xs text-persimmon-deep hover:underline">
            صفحهٔ تماس
          </Link>
        </div>

        {inquiries.length === 0 ? (
          <EmptyState
            title="هنوز پیامی نرسیده"
            body="پیام‌های فرم تماس و پیش‌نویس‌های سفارش اینجا جمع می‌شوند."
          />
        ) : (
          <ul className="grid gap-3">
            {inquiries.map((i) => (
              <li
                key={i.id}
                className="border border-kraft-line bg-paper p-4 sm:flex sm:items-start sm:gap-5"
              >
                <div className="sm:w-56 sm:shrink-0">
                  <p className="font-bold text-pine">{i.name}</p>
                  <p className="num mt-1 text-[0.75rem] text-ink-faint" dir="ltr">
                    {i.phone || "بدون شماره"}
                  </p>
                  <p className="mt-1 text-[0.72rem] text-ink-faint">
                    {formatDate(i.createdAt)}
                  </p>
                </div>
                <p className="mt-2 whitespace-pre-line text-[0.9rem] leading-7 text-ink-soft sm:mt-0">
                  {i.message}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
