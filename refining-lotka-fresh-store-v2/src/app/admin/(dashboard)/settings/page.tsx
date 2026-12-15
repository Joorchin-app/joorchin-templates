import type { Metadata } from "next";
import SettingsForm from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "تنظیمات · پنل مدیریت" };

export default function AdminSettingsPage() {
  return <SettingsForm />;
}
