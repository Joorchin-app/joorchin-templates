import { useParams } from "react-router-dom";
import { ProductDetail } from "@/morrow/pages/ProductDetail";
import { getProduct } from "@/morrow/lib/catalog";
import NotFound from "@/morrow/components/not-found";
export default function Product() { const { id } = useParams(); const product = getProduct(id); return product ? <ProductDetail key={product.id} product={product} /> : <NotFound />; }
