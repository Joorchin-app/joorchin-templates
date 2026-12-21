import Product from "@/site/Product";
import { useParams } from "react-router-dom";

export default function ProductRoute() {
  const { slug } = useParams();
  // Remount per product so option and status reset without a sync effect.
  return <Product key={slug} />;
}
