import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  Package,
  Star,
  Tags,
  Inbox,
} from "lucide-react";
import { AdminHeader, EmptyState } from "@/components/admin/ui";
import { useEffect, useState } from "react";
import { listProducts, listCategories } from "@/lib/content";
import { listMessages } from "@/lib/entities";
import { appId } from "@/lib/joorchin";
import { SeedPanel } from "@/components/admin/SeedPanel";
import { faThousands, formatDate } from "@/lib/format";

const CARDS = [
  { key: "products", label: "کل محصولات", icon: Package },
  { key: "visibleProducts", label: "قابل نمایش", icon: Package },
  { key: "categories", label: "دسته‌بندی", icon: Tags },
  { key: "featured", label: "محصول ویژه", icon: Star },
  { key: "outOfStock", label: "ناموجود", icon: AlertTriangle },
  { key: "inquiries", label: "پیام‌های دریافتی", icon: Inbox },
] as const;

async function getOverview() {
  const [products, categories, inquiries] = await Promise.all([
    listProducts(), listCategories(), listMessages(),
  ]);
  const stats = {
    products: products.length, categories: categories.length, inquiries: inquiries.length,
    visibleProducts: products.filter(p => p.visible).length,
    outOfStock: products.filter(p => p.stock <= 0).length,
    featured: products.filter(p => p.featured).length,
  };
  return { stats, inquiries: inquiries.slice(0, 8) };
}

export default function AdminOverviewPage() {
  const [data, setData] = useState<Awaited<ReturnType<typeof getOverview>>>();
  const [error, setError] = useState("");
  const [revision, refresh] = useState(0);
  useEffect(() => {
    let current = true;
    setError("");
    getOverview().then(result => {
      if (current) setData(result);
    }).catch(e => {
      if (current) setError(e.message);
    });
    return () => { current = false; };
  }, [revision]);

  const seed = <SeedPanel onDone={() => refresh(n => n + 1)} />;
  if (error || !data) return <>{seed}<p role="status">{error || "در حال بارگذاری…"}</p></>;
  const { stats, inquiries } = data;

  return (
    <>
      <AdminHeader
        eyebrow="نمای کلی"
        title="سلام، پیشخوان‌دار"
        description="وضعیت کاتالوگ و پیام‌های رسیده در یک نگاه."
        actions={
          <>
            <Link to="/admin/products" className="btn-solid">
              <Package size={16} /> مدیریت محصولات
            </Link>
            <Link to="/" className="btn-outline">
              مشاهدهٔ سایت
              <ArrowLeft size={15} />
            </Link>
          </>
        }
      />

      <p className="mb-6 border border-pine bg-pine/10 p-4 text-sm text-pine">
        متصل به جورچین با شناسهٔ <bdi>{appId}</bdi>
      </p>
      {seed}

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
          <Link to="/contact" className="text-xs text-persimmon-deep hover:underline">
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
                    {i.createdAt && formatDate(i.createdAt)}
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
