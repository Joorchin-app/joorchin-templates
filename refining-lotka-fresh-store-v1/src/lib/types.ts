export interface Variant {
  label: string;
  /** multiplier applied to the base price */
  mult: number;
}

export interface Category {
  id?: string | number;
  slug: string;
  name: string;
  tagline: string;
  image: string;
  hue: string;
  sortOrder: number;
  active: boolean;
}

export interface Product {
  id?: string | number;
  slug: string;
  name: string;
  categorySlug: string;
  description: string;
  image: string;
  priceToman: number;
  unit: string;
  variants: Variant[];
  stock: number;
  origin: string;
  tags: string[];
  /** 45–50 → 4.5–5.0 */
  rating: number;
  reviewCount: number;
  featured: boolean;
  active: boolean;
  sortOrder: number;
}

export interface ContentBlock {
  key: string;
  title: string;
  subtitle: string;
  body: string;
  image: string;
  link: string;
  meta: Record<string, string>;
}

export type ContentMap = Record<string, ContentBlock>;

export interface Inquiry {
  id?: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt?: string;
}

export interface OrderItem {
  slug: string;
  name: string;
  qty: number;
  price: number;
  variant?: string;
}

export interface Order {
  id?: number;
  code: string;
  customer: string;
  phone: string;
  address: string;
  note: string;
  items: OrderItem[];
  total: number;
  status: "pending" | "confirmed" | "delivered" | "cancelled";
  createdAt?: string;
}

export interface ProductQuery {
  category?: string;
  featured?: boolean;
  q?: string;
  sort?: "featured" | "price-asc" | "price-desc" | "name" | "newest";
  limit?: number;
}

export interface AdminSession {
  sub: string;
  name: string;
  role: string;
  exp: number;
  /** Joorchin staff access token, present only in Joorchin mode. */
  token?: string;
  mode: "joorchin" | "local";
}
