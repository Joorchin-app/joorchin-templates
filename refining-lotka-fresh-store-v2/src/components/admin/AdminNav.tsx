import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { getClient, asset } from "@/lib/joorchin";
import { useState } from "react";
import {
  FileText,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  Tags,
} from "lucide-react";
import Logo from "@/components/site/Logo";

const LINKS = [
  { href: "/admin", label: "نمای کلی", icon: LayoutDashboard },
  { href: "/admin/products", label: "محصولات", icon: Package },
  { href: "/admin/categories", label: "دسته‌بندی‌ها", icon: Tags },
  { href: "/admin/content", label: "محتوای سایت", icon: FileText },
  { href: "/admin/settings", label: "تنظیمات", icon: Settings },
];

type Props = {
  user: { name: string; phone: string; role: string; via: string };
  backend: { backend: string; connected: boolean; appId: string | null };
};

export default function AdminNav({ user, backend }: Props) {
  const pathname = useLocation().pathname;

  const [busy, setBusy] = useState(false);

  const logout = async () => {
    setBusy(true);
    await getClient().auth.logout(asset("admin/login"));
  };

  return (
    <aside className="paper-grain flex flex-col border-b-4 border-pine bg-pine text-kraft lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-l-4">
      <div className="flex items-center gap-2.5 border-b border-kraft/15 px-5 py-4">
        <Logo className="h-10 w-10" />
        <div className="leading-none">
          <span className="block font-display text-2xl text-white">لوتکا</span>
          <span className="eyebrow mt-1 block text-[0.58rem] text-persimmon-light">
            پنل مدیریت
          </span>
        </div>
        <button
          type="button"
          onClick={logout}
          disabled={busy}
          aria-label="خروج"
          className="mr-auto grid h-11 w-11 shrink-0 place-items-center border border-kraft/30 text-kraft/80 transition-colors hover:bg-persimmon hover:text-white disabled:opacity-50 lg:hidden"
        >
          <LogOut size={16} />
        </button>
      </div>

      <nav aria-label="ناوبری مدیریت" className="px-3 py-3 lg:flex-1 lg:py-4">
        <ul className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 lg:mx-0 lg:grid lg:overflow-visible lg:px-0 lg:pb-0">
          {LINKS.map((l) => {
            const active =
              l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
            const Icon = l.icon;
            return (
              <li key={l.href} className="shrink-0">
                <Link
                  to={l.href}
                  className={`flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap border-r-4 px-3 py-2.5 text-[0.92rem] font-bold transition-colors lg:gap-3 ${
                    active
                      ? "border-persimmon bg-kraft/15 text-white"
                      : "border-transparent text-kraft/70 hover:bg-kraft/10 hover:text-white"
                  }`}
                >
                  <Icon size={17} />
                  {l.label}
                </Link>
              </li>
            );
          })}
          <li className="shrink-0 lg:hidden">
            <Link
              to="/"
              className="flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap border-r-4 border-transparent px-3 py-2.5 text-[0.92rem] font-bold text-kraft/70 transition-colors hover:bg-kraft/10 hover:text-white"
            >
              مشاهدهٔ سایت
            </Link>
          </li>
        </ul>
      </nav>

      <div className="hidden border-t border-kraft/15 px-5 py-4 lg:block">
        <div className="flex items-center gap-2 text-[0.7rem]">
          <span
            className={`h-2 w-2 rounded-full ${
              backend.connected ? "bg-emerald-400" : "bg-amber-400"
            }`}
          />
          <span className="text-kraft/70">
            {backend.connected ? "متصل به Joorchin" : "قطع ارتباط"}
          </span>
        </div>
        <p className="mt-3 font-display text-[0.98rem] text-white">{user.name}</p>
        <p className="num text-[0.72rem] text-kraft/60" dir="ltr">
          {user.phone}
        </p>
        <div className="mt-3 flex items-center gap-2">
          <Link
            to="/"
            className="flex min-h-11 flex-1 items-center justify-center border border-kraft/30 px-2 py-1.5 text-center text-[0.75rem] text-kraft/80 transition-colors hover:bg-kraft/15"
          >
            مشاهدهٔ سایت
          </Link>
          <button
            type="button"
            onClick={logout}
            disabled={busy}
            aria-label="خروج"
            className="grid h-11 w-11 place-items-center border border-kraft/30 text-kraft/80 transition-colors hover:bg-persimmon hover:border-persimmon hover:text-white disabled:opacity-50"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
