import { generatePath } from "react-router-dom";
import { SHOP_ROUTES } from "@/api/plugins/ecommerce";

export { SHOP_ROUTES };

export function productDetailPath(product) {
  const id = product?._id || product?.id;
  return id ? generatePath(SHOP_ROUTES.productDetail, { id: String(id) }) : SHOP_ROUTES.shopIndex;
}
