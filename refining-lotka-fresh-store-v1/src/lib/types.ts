export interface Variant {
  label: string;
  /** multiplier applied to the base price */
  mult: number;
}

export interface Category {
  id?: string;
  slug: string;
  name: string;
  tagline: string;
  image: string;
  hue: string;
  sortOrder: number;
  active: boolean;
}

export interface Product {
  id?: string;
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
  id?: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt?: string;
}

export interface Order {
  id: string;
  code: string;
  customer: string;
  phone: string;
  summary: string;
  status: "pending" | "confirmed" | "delivered" | "cancelled";
  createdAt: string;
}
