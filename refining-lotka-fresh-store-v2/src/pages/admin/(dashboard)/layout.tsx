import { Outlet, useLoaderData } from "react-router-dom";
import type { requireStaff } from "@/lib/staff";
import AdminNav from "@/components/admin/AdminNav";
import { appId } from "@/lib/joorchin";
import { usePageMeta } from "@/lib/meta";

export default function AdminLayout() {
  const user = useLoaderData<typeof requireStaff>();
  usePageMeta("پنل مدیریت | لوتکا");

  return (
    <div className="min-h-screen bg-kraft/70 lg:grid lg:grid-cols-[260px_1fr]">
      <AdminNav
        user={{ name: user.name, phone: user.phone, role: user.role, via: user.via }}
        backend={{ backend: "joorchin", connected: true, appId }}
      />
      <div className="min-w-0">
        <div className="mx-auto max-w-[1240px] px-4 py-7 sm:px-7 sm:py-9">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
