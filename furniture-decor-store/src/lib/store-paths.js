import { generatePath } from "react-router-dom";

export const CATEGORY_ROUTE = "/categories/:slug";
export const COLLECTION_ROUTE = "/collections/:slug";

export function categoryPath(category) {
  const value = category?.slug || category?._id || category?.id;
  return value ? generatePath(CATEGORY_ROUTE, { slug: String(value) }) : "/categories";
}

export function collectionPath(collection) {
  const value = collection?.slug || collection?._id || collection?.id;
  return value ? generatePath(COLLECTION_ROUTE, { slug: String(value) }) : "/collections";
}
