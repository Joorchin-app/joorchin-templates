import { getSession } from "@/lib/auth";
import { AdminApp } from "@/components/admin/AdminApp";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const session = await getSession();
  return <AdminApp view="settings" name={session?.name ?? "مدیر"} />;
}
