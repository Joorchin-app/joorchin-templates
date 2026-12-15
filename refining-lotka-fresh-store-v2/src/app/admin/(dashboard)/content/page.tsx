import type { Metadata } from "next";
import ContentEditor from "@/components/admin/ContentEditor";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "محتوای سایت · پنل مدیریت" };

export default function AdminContentPage() {
  return <ContentEditor />;
}
