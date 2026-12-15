import { getSession } from "@/lib/auth";
import { AdminApp } from "@/components/admin/AdminApp";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const session = await getSession();
  return <AdminApp view="orders" name={session?.name ?? "مدیر"} />;
}
