import type { Metadata } from "next";
import ProductsAdmin from "@/components/admin/ProductsAdmin";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "محصولات · پنل مدیریت" };

export default function AdminProductsPage() {
  return <ProductsAdmin />;
}
