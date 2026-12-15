import { getSession } from "@/lib/auth";
import { AdminApp } from "@/components/admin/AdminApp";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const session = await getSession();
  return <AdminApp view="categories" name={session?.name ?? "مدیر"} />;
}
