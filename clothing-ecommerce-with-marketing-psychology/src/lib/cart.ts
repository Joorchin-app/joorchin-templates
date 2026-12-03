/* Cart type definitions — the runtime cart logic lives in lib/api.ts */

export type CartLine = {
  variantId: number;
  productId: number;
  slug: string;
  name: string;
  line: string;
  colorName: string;
  colorHex: string;
  size: string;
  sku: string;
  price: number;
  compareAt: number | null;
  image: string;
  stock: number;
  qty: number;
  total: number;
};

export type Cart = {
  id: string;
  lines: CartLine[];
  count: number;
  subtotal: number;
  savings: number;
  holdSecondsLeft: number;
};

export const CART_COOKIE = "jt_cart";
export const SID_COOKIE = "jt_sid";
