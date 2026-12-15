import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import AdminNav from "@/components/admin/AdminNav";
import { getSessionUser } from "@/lib/auth";
import { backendInfo } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-kraft/70 lg:grid lg:grid-cols-[260px_1fr]">
      <AdminNav
        user={{ name: user.name, phone: user.phone, role: user.role, via: user.via }}
        backend={backendInfo()}
      />
      <div className="min-w-0">
        <div className="mx-auto max-w-[1240px] px-4 py-7 sm:px-7 sm:py-9">
          {children}
        </div>
      </div>
    </div>
  );
}
