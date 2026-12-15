import { getSession } from "@/lib/auth";
import { AdminApp } from "@/components/admin/AdminApp";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  const session = await getSession();
  return <AdminApp view="content" name={session?.name ?? "مدیر"} />;
}
