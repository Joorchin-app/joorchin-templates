import type { ReactNode } from "react";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { localCredentialHint } from "@/lib/seed";
import { AdminNav } from "@/components/admin/AdminNav";
import { AdminLoginCard } from "@/components/admin/AdminLoginCard";
import { Logo } from "@/components/Logo";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "مدیریت لوتکا",
  robots: { index: false, follow: false },
};

/**
 * Route guard: the dashboard shell (and its children) is only ever rendered
 * for a verified session. Without one the sign-in card is shown instead, and
 * every `/api/admin/*` call independently rejects with 401.
 */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await getSession();

  if (!session) {
    return <AdminLoginCard hint={localCredentialHint()} />;
  }

  return (
    <div className="min-h-screen bg-ice">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 lg:flex-row lg:items-start lg:gap-8">
        <aside className="lg:sticky lg:top-6 lg:w-60 lg:shrink-0">
          <div className="rounded-2xl border border-line bg-paper p-4">
            <Link href="/" className="block">
              <Logo />
            </Link>
            <div className="mt-4 border-t border-line pt-3">
              <p className="text-[0.72rem] text-ink-soft">مدیر واردشده</p>
              <p className="truncate font-heading text-sm font-bold">{session.name}</p>
              <p className="num truncate text-[0.72rem] text-crest">{session.sub}</p>
            </div>
          </div>
          <div className="mt-3">
            <AdminNav />
          </div>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
