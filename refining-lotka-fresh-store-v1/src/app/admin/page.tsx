import { getSession } from "@/lib/auth";
import { AdminApp } from "@/components/admin/AdminApp";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const session = await getSession();
  return <AdminApp view="overview" name={session?.name ?? "مدیر"} />;
}
