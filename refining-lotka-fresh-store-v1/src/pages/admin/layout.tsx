import { Outlet, useLoaderData } from "react-router-dom";
import type { requireStaff } from "@/lib/staff";
import { Link } from "react-router-dom";
import { AdminNav } from "@/components/admin/AdminNav";
import { Logo } from "@/components/Logo";

export default function AdminLayout() {
  const user = useLoaderData<typeof requireStaff>();

  return (
    <div className="min-h-screen bg-ice">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 lg:flex-row lg:items-start lg:gap-8">
        <aside className="lg:sticky lg:top-6 lg:w-60 lg:shrink-0">
          <div className="rounded-2xl border border-line bg-paper p-4">
            <Link to="/" className="block">
              <Logo />
            </Link>
            <div className="mt-4 border-t border-line pt-3">
              <p className="text-[0.72rem] text-ink-soft">مدیر واردشده</p>
              <p className="truncate font-heading text-sm font-bold">{user.name}</p>
              <p className="num truncate text-[0.72rem] text-crest">{user.phone}</p>
            </div>
          </div>
          <div className="mt-3">
            <AdminNav />
          </div>
        </aside>

        <main className="min-w-0 flex-1"><Outlet /></main>
      </div>
    </div>
  );
}
