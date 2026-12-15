import { useParams } from "react-router-dom";
import ProductDetailPage from "@/site/pages/ProductDetail";

export default function ProductDetailRoute() {
  const { id } = useParams();
  return <ProductDetailPage key={id} />;
}
