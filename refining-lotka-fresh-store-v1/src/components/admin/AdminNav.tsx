"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { api } from "@/lib/client";

const ITEMS = [
  { href: "/admin", label: "نمای کلی", icon: "◎" },
  { href: "/admin/products", label: "محصولات", icon: "▤" },
  { href: "/admin/categories", label: "دسته‌بندی‌ها", icon: "▣" },
  { href: "/admin/content", label: "محتوای سایت", icon: "✎" },
  { href: "/admin/orders", label: "سفارش‌ها و پیام‌ها", icon: "✉" },
  { href: "/admin/settings", label: "تنظیمات", icon: "⚙" },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    try {
      await api("/api/auth/logout", { method: "POST" });
    } finally {
      router.push("/admin/login");
      router.refresh();
    }
  };

  return (
    <nav aria-label="منوی مدیریت" className="rounded-2xl border border-line bg-paper p-2">
      <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        {ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.88rem] transition ${
                  active
                    ? "bg-deep font-bold text-ice"
                    : "text-ink-soft hover:bg-ice-deep hover:text-ink"
                }`}
              >
                <span aria-hidden="true" className="w-4 text-center opacity-70">
                  {item.icon}
                </span>
                <span className="whitespace-nowrap">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={logout}
        className="mt-2 w-full rounded-xl border border-line px-3 py-2.5 text-[0.85rem] text-clay transition hover:border-clay hover:bg-clay/10"
      >
        خروج از حساب
      </button>
    </nav>
  );
}
