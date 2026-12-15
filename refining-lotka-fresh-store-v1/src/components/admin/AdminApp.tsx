"use client";

import { useCallback, useEffect, useState } from "react";
import { CategoryManager } from "@/components/admin/CategoryManager";
import { ContentManager } from "@/components/admin/ContentManager";
import { Notice } from "@/components/admin/ui";
import { OverviewView } from "@/components/admin/OverviewView";
import { OrdersManager } from "@/components/admin/OrdersManager";
import { ProductManager } from "@/components/admin/ProductManager";
import { SettingsManager } from "@/components/admin/SettingsManager";
import { api } from "@/lib/client";

export type AdminView =
  | "overview"
  | "products"
  | "categories"
  | "content"
  | "orders"
  | "settings";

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

interface ModeInfo {
  enabled: boolean;
  appId: string;
  serverUrl: string;
}

export function AdminApp({ view, name }: { view: AdminView; name: string }) {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [mode, setMode] = useState<ModeInfo | null>(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  const load = useCallback(async () => {
    setError("");
    try {
      const res = await api<{ overview: Overview; mode: ModeInfo }>("/api/admin/overview");
      setOverview(res.overview);
      setMode(res.mode);
    } catch (err) {
      setError(err instanceof Error ? err.message : "داشبورد بارگذاری نشد.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, attempt]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">
            {mode?.enabled
              ? `Joorchin · app ${mode.appId}`
              : "Local content store · PostgreSQL"}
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
          href="/"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-line px-4 py-2 text-[0.82rem] text-ink-soft transition hover:border-deep hover:text-deep"
        >
          دیدن سایت ↗
        </a>
      </div>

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
