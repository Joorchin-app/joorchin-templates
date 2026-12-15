import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { localCredentialHint } from "@/lib/seed";
import { AdminLoginCard } from "@/components/admin/AdminLoginCard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "ورود مدیر",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getSession();
  if (session) redirect("/admin");
  return <AdminLoginCard hint={localCredentialHint()} />;
}
