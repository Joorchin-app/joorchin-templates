import type { Metadata } from "next";
import CategoriesAdmin from "@/components/admin/CategoriesAdmin";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "دسته‌بندی‌ها · پنل مدیریت" };

export default function AdminCategoriesPage() {
  return <CategoriesAdmin />;
}
