/**
 * اسکلت اپ چک‌وَرا — سرصفحهٔ چسبان، ناوبری، نوار پایین موبایل و پابرگ.
 * به‌عنوان Layout والد روت‌ها به‌صورت خودکار توسط App.jsx سوار می‌شود.
 */

import { Link, NavLink } from "react-router-dom";
import { CalendarDays, LayoutDashboard, Landmark, Plus, ReceiptText } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { faInt } from "@/lib/fa-num";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { to: "/", label: "داشبورد", icon: LayoutDashboard, end: true },
  { to: "/cheques", label: "چک‌ها", icon: ReceiptText },
  { to: "/calendar", label: "تقویم", icon: CalendarDays },
];

export default function Layout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <Toaster position="top-center" />

      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
          <Link to="/" className="flex shrink-0 items-center gap-2.5 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-surface bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-sm"
            >
              <Landmark className="size-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight">چک‌وَرا</span>
              <span className="hidden text-[11px] text-muted-foreground sm:block">
                دفترچهٔ چک دیجیتال
              </span>
            </span>
          </Link>

          <nav className="mx-auto hidden items-center gap-1 md:flex" aria-label="ناوبری اصلی">
            {NAV_ITEMS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    "rounded-control px-3.5 py-2 text-sm font-medium transition-colors duration-150",
                    isActive
                      ? "bg-subtle text-foreground"
                      : "text-muted-foreground hover:bg-subtle/60 hover:text-foreground",
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="ms-auto md:ms-2">
            <Link to="/cheques?new=1" className={cn(buttonVariants({ size: "sm" }))}>
              <Plus aria-hidden="true" className="size-4" />
              چک جدید
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-6 sm:px-6 md:pb-12">
        {children}
      </main>

      <footer data-joorchin-site-footer="1" className="border-t bg-subtle/40">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <p className="text-sm font-bold">چک‌وَرا</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            مدیریت چک‌های دریافتی و پرداختی، یادآوری سررسید و پایش جریان نقدی.
          </p>
          <div
            data-joorchin-footer-utility="1"
            className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground"
          >
            <span className="tabular-nums">© {faInt(new Date().getFullYear())} چک‌وَرا</span>
            <Link to="/admin" className="transition-colors hover:text-foreground">
              پنل مدیریت
            </Link>
            <Link to="/notifications/inbox" className="transition-colors hover:text-foreground">
              اعلان‌ها
            </Link>
          </div>
        </div>
      </footer>

      {/* نوار ناوبری موبایل */}
      <nav
        className="cv-bottom-nav fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 backdrop-blur md:hidden"
        aria-label="ناوبری موبایل"
      >
        <div className="grid grid-cols-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium transition-colors duration-150",
                    isActive ? "text-brand-700" : "text-muted-foreground",
                  )
                }
              >
                <Icon aria-hidden="true" className="size-5" />
                {item.label}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
