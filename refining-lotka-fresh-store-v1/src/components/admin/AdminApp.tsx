import { useCallback, useEffect, useState } from "react";
import { CategoryManager } from "@/components/admin/CategoryManager";
import { ContentManager } from "@/components/admin/ContentManager";
import { Notice } from "@/components/admin/ui";
import { OverviewView } from "@/components/admin/OverviewView";
import { OrdersManager } from "@/components/admin/OrdersManager";
import { ProductManager } from "@/components/admin/ProductManager";
import { SettingsManager } from "@/components/admin/SettingsManager";
import { appId } from "@/lib/joorchin";
import { getOverview } from "@/lib/store";
import { SeedPanel } from "./SeedPanel";
import { useRouteLoaderData } from "react-router-dom";
import type { requireStaff } from "@/lib/staff";

export type AdminView =
  | "overview"
  | "products"
  | "categories"
  | "content"
  | "orders"
  | "settings";

export function AdminApp({ view }: { view: AdminView }) {
  const { name } = useRouteLoaderData<typeof requireStaff>("admin")!;
  const [overview, setOverview] = useState<Awaited<ReturnType<typeof getOverview>> | null>(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  const load = useCallback(async () => {
    setError("");
    try {
      setOverview(await getOverview());
    } catch (err) {
      setError(err instanceof Error ? err.message : "داشبورد بارگذاری نشد.");
    }
  }, []);

  useEffect(() => {
    if (view === "overview") load();
  }, [load, attempt, view]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">
            Joorchin · {appId}
          </p>
          <h1 className="mt-1 text-[clamp(1.4rem,3vw,2rem)] font-bold">
            {view === "overview"
              ? `خوش آمدید، ${name}`
              : {
                  products: "مدیریت محصولات",
                  categories: "مدیریت دسته‌بندی‌ها",
                  content: "محتوای صفحه‌ها",
                  orders: "سفارش‌ها و پیام‌ها",
                  settings: "تنظیمات فروشگاه",
                }[view]}
          </h1>
        </div>
        <a
          href={import.meta.env.BASE_URL}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-line px-4 py-2 text-[0.82rem] text-ink-soft transition hover:border-deep hover:text-deep"
        >
          دیدن سایت ↗
        </a>
      </div>

      {view === "overview" && <SeedPanel onDone={load} />}
      {error ? <Notice tone="error">{error}</Notice> : null}

      {view === "overview" ? (
        <OverviewView
          overview={overview}
          loading={!overview && !error}
          onRetry={() => setAttempt((n) => n + 1)}
        />
      ) : null}
      {view === "products" ? <ProductManager /> : null}
      {view === "categories" ? <CategoryManager /> : null}
      {view === "content" ? <ContentManager /> : null}
      {view === "orders" ? <OrdersManager /> : null}
      {view === "settings" ? <SettingsManager /> : null}
    </div>
  );
}
