/* ------------------------------------------------------------------ */
/* Seed catalogue — replaces the PostgreSQL-backed catalog.ts           */
/* ------------------------------------------------------------------ */

export type Filters = {
  gender?: string;
  category?: string;
  sizes?: string[];
  colors?: string[];
  min?: number;
  max?: number;
  q?: string;
  sort?: string;
};

export type ProductCardData = {
  id: number;
  slug: string;
  name: string;
  line: string;
  gender: string;
  category: string;
  colorName: string;
  colorHex: string;
  price: number;
  compareAt: number | null;
  badge: string | null;
  featured: boolean;
  image: string;
  rating: number;
  reviewCount: number;
  sold7: number;
  stock: number;
};

export type ProductFull = ProductCardData & {
  description: string;
  story: string;
  fit: string;
  fabric: string;
  care: string;
  origin: string;
  createdAt: Date;
  images: Array<{ url: string; alt: string; caption: string | null }>;
  variants: Array<{ id: number; size: string; sku: string; stock: number }>;
  histogram: Record<number, number>;
  recommendPct: number;
};

export type ReviewRow = {
  id: number;
  productId: number;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  fit: string | null;
  verified: boolean;
  helpful: number;
  createdAt: Date;
};

export type OrderRow = {
  id: string;
  email: string;
  name: string;
  phone: string | null;
  address1: string;
  address2: string | null;
  city: string;
  postcode: string;
  country: string;
  shippingMethod: string;
  shippingCost: number;
  discountCode: string | null;
  discountAmount: number;
  subtotal: number;
  total: number;
  status: string;
  createdAt: Date;
  items: Array<{
    id: number;
    orderId: string;
    productId: number;
    name: string;
    size: string;
    price: number;
    qty: number;
    image: string | null;
  }>;
};

const now = Date.now();
const day = 86400000;

type SeedProduct = {
  id: number;
  slug: string;
  name: string;
  line: string;
  gender: string;
  category: string;
  colorName: string;
  colorHex: string;
  price: number;
  compareAt?: number | null;
  description: string;
  story: string;
  fit: string;
  fabric: string;
  care: string;
  origin: string;
  badge?: string | null;
  featured: boolean;
  image: string;
  images?: Array<{ url: string; alt: string; caption: string | null }>;
  sizes?: string[];
  stockPerSize?: number;
  reviews?: Array<[string, string, number, string, string]>;
};

const SEED: SeedProduct[] = [
  {
    id: 1,
    slug: "ashgrove-double-face-overcoat",
    name: "Ashgrove Double-Face Overcoat",
    line: "Autumn Index No. 04",
    gender: "men",
    category: "outerwear",
    colorName: "Charcoal",
    colorHex: "#3A3A38",
    price: 62000,
    description:
      "A 640-gram double-face wool overcoat with no lining, no interlining and hand-felled edges. Cut with room at the shoulder and a clean drop to the knee.",
    story:
      "We removed the lining entirely so the coat would drape like a shirt and age like one too. The wool is woven in Biella on looms that have run since 1924, then cut in a workshop we visit every month.",
    fit: "True to size. Between sizes, take the larger for layering.",
    fabric: "640 g/m double-face wool, 100% new merino.",
    care: "Brush after wear. Dry clean sparingly, professional only.",
    origin: "Biella, Italy",
    badge: null,
    featured: true,
    image: "/images/p-overcoat-1.jpg",
    images: [
      { url: "/images/p-overcoat-1.jpg", alt: "Ashgrove Overcoat front", caption: "Daylight, atelier wall" },
      { url: "/images/p-overcoat-3.jpg", alt: "Ashgrove Overcoat detail", caption: "Hand-felled edge" },
      { url: "/images/campaign-hero.jpg", alt: "Ashgrove Overcoat campaign", caption: "Autumn campaign" },
    ],
    sizes: ["S", "M", "L", "XL"],
    stockPerSize: 4,
    reviews: [
      ["Daniel R.", "Portland, OR", 5, "Four weeks, still looks cut", "The hand-felled edges are the tell — no lining means nothing to bunch up."],
      ["Marcus L.", "Brooklyn, NY", 5, "The best coat I own", "Drapes like a shirt, weighs nothing for the warmth. Worth every cent."],
      ["Tom B.", "London, UK", 4, "Excellent, warm", "Beautiful cloth. A touch long on me at 5'9 but the tailor took it up free."],
    ],
  },
  {
    id: 2,
    slug: "merino-crew-knit",
    name: "Merino Crew Knit",
    line: "Autumn Index No. 04",
    gender: "men",
    category: "knitwear",
    colorName: "Oatmeal",
    colorHex: "#D9CFBC",
    price: 18000,
    compareAt: 22000,
    description:
      "18.5-micron merino knitted at 12 gauge in soft border water. A crew-neck sweater that feels like a second skin and layers under everything.",
    story:
      "Knitted in Hawick, Scotland, in 18.5-micron merino — the reason it feels this soft is the border water the mill has used since 1901.",
    fit: "True to size. Slightly relaxed through the body.",
    fabric: "100% 18.5-micron merino wool, 12 gauge.",
    care: "Hand wash cold, lay flat to dry.",
    origin: "Hawick, Scotland",
    badge: "Final markdown",
    featured: true,
    image: "/images/p-merino-crew.jpg",
    images: [
      { url: "/images/p-merino-crew.jpg", alt: "Merino Crew Knit", caption: "Knitted in Hawick" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stockPerSize: 6,
    reviews: [
      ["Elena K.", "Toronto, CA", 5, "Incredibly soft", "Doesn't itch at all. The softest knit I own."],
      ["Sam P.", "Austin, TX", 5, "Great layering piece", "Goes under everything. Holds its shape after washing."],
    ],
  },
  {
    id: 3,
    slug: "linen-camp-shirt",
    name: "Linen Camp Shirt",
    line: "Atelier Line",
    gender: "men",
    category: "shirting",
    colorName: "Ivory",
    colorHex: "#EFE7DA",
    price: 14500,
    description:
      "Washed linen shirting with a camp collar and a relaxed body. Pre-washed twice so it softens with every wear and never needs ironing.",
    story:
      "Linen woven in Como and washed twice before it reaches you, so the first wear already feels lived-in.",
    fit: "Relaxed. True to size for a looser look.",
    fabric: "100% washed linen, 160 g/m.",
    care: "Machine wash cold, tumble low. Wrinkles are the point.",
    origin: "Como, Italy",
    badge: null,
    featured: false,
    image: "/images/p-linen-shirt.jpg",
    images: [{ url: "/images/p-linen-shirt.jpg", alt: "Linen Camp Shirt", caption: "Washed twice" }],
    sizes: ["S", "M", "L", "XL"],
    stockPerSize: 8,
    reviews: [
      ["Chris W.", "Seattle, WA", 5, "Never needs ironing", "Exactly what I wanted. Soft from day one."],
      ["Noor A.", "Dubai, AE", 4, "Great summer shirt", "Breathable and relaxed. Runs slightly large."],
    ],
  },
  {
    id: 4,
    slug: "seraphine-bias-slip-dress",
    name: "Seraphine Bias Slip Dress",
    line: "Atelier Line",
    gender: "women",
    category: "dresses",
    colorName: "Washed Indigo",
    colorHex: "#3E4C63",
    price: 32000,
    description:
      "Silk cut on the true bias from 19-momme sandwashed fabric. A slip dress that moves half a beat behind you and falls without a seam.",
    story:
      "Bias cutting wastes a third of the cloth. We accept that, because nothing else falls like it.",
    fit: "True to size. Between sizes, take the smaller in silk.",
    fabric: "19-momme sandwashed silk, 100%.",
    care: "Hand wash cold, line dry in shade.",
    origin: "Florence, Italy",
    badge: null,
    featured: true,
    image: "/images/p-slip-dress.jpg",
    images: [
      { url: "/images/p-slip-dress.jpg", alt: "Seraphine Slip Dress", caption: "True bias cut" },
      { url: "/images/campaign-hero.jpg", alt: "Seraphine campaign", caption: "Autumn campaign" },
    ],
    sizes: ["XS", "S", "M", "L"],
    stockPerSize: 3,
    reviews: [
      ["Tara M.", "Melbourne, AU", 5, "Drapes perfectly", "Moves like nothing else I own. The bias cut is unreal."],
      ["Ada S.", "New York, NY", 5, "Worth it", "Expensive but flawless. Hand wash and it lasts."],
      ["Luis V.", "Madrid, ES", 4, "Beautiful fabric", "Gorgeous. A touch long on me but that's fine."],
    ],
  },
  {
    id: 5,
    slug: "high-waist-wool-trouser",
    name: "High-Waist Wool Trouser",
    line: "Atelier Line",
    gender: "women",
    category: "tailoring",
    colorName: "Charcoal",
    colorHex: "#3A3A38",
    price: 28000,
    description:
      "High-waisted trousers drafted from our tailor's own block across sixty fit sessions. A clean leg that sits at the natural waist.",
    story:
      "Drafted from our tailor's own block across sixty fit sessions — the leg is cut to fall clean without pressing.",
    fit: "True to size. Free hemming on every trouser, always.",
    fabric: "Wool twill, 100%.",
    care: "Dry clean. Press on medium with a cloth.",
    origin: "Florence, Italy",
    badge: null,
    featured: false,
    image: "/images/p-trouser.jpg",
    images: [{ url: "/images/p-trouser.jpg", alt: "High-Waist Wool Trouser", caption: "Tailor's block" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    stockPerSize: 5,
    reviews: [
      ["Robin T.", "Chicago, IL", 5, "Perfect fit", "The waist sits exactly right. Hemmed free, arrived in three days."],
      ["Maya F.", "San Francisco, CA", 5, "My go-to trouser", "Pairs with everything. Worth the price."],
    ],
  },
  {
    id: 6,
    slug: "cashmere-cardigan",
    name: "Cashmere Cardigan",
    line: "Autumn Index No. 04",
    gender: "women",
    category: "knitwear",
    colorName: "Cognac",
    colorHex: "#8A4B2A",
    price: 34000,
    description:
      "Two-ply Grade-A cashmere cardigan with a clean drop-shoulder and mother-of-pearl buttons. Layers over everything or stands alone.",
    story:
      "Knitted in two-ply Grade-A cashmere from Inner Mongolia, graded and sorted by hand for the longest fibres.",
    fit: "Relaxed. True to size for a looser look.",
    fabric: "100% Grade-A two-ply cashmere.",
    care: "Hand wash cold, lay flat. Dry clean for best results.",
    origin: "Hawick, Scotland",
    badge: null,
    featured: true,
    image: "/images/p-cardigan.jpg",
    images: [{ url: "/images/p-cardigan.jpg", alt: "Cashmere Cardigan", caption: "Grade-A cashmere" }],
    sizes: ["XS", "S", "M", "L"],
    stockPerSize: 4,
    reviews: [
      ["Grace H.", "Boston, MA", 5, "Luxurious", "The softest thing I own. Worth every cent."],
      ["Iris D.", "Los Angeles, CA", 5, "Beautiful", "Color is rich. Buttons are lovely."],
    ],
  },
  {
    id: 7,
    slug: "kestrel-leather-tote",
    name: "Kestrel Leather Tote",
    line: "Atelier Line",
    gender: "unisex",
    category: "accessories",
    colorName: "Cognac",
    colorHex: "#8A4B2A",
    price: 19500,
    description:
      "Vegetable-tanned leather tote, eight weeks in the pit, burnished by a four-person workshop. Develops a patina with wear.",
    story:
      "Vegetable-tanned in Florence, eight weeks in the pit, then burnished by hand. It will mark and soften — that is the point.",
    fit: "One size. Carries a 15-inch laptop and everything else.",
    fabric: "Vegetable-tanned cowhide, full grain.",
    care: "Wipe with a dry cloth. Condition annually.",
    origin: "Florence, Italy",
    badge: null,
    featured: false,
    image: "/images/p-tote.jpg",
    images: [{ url: "/images/p-tote.jpg", alt: "Kestrel Leather Tote", caption: "Vegetable-tanned" }],
    sizes: ["One Size"],
    stockPerSize: 10,
    reviews: [
      ["Priya N.", "London, UK", 5, "Gorgeous leather", "Smells incredible. Will age beautifully."],
      ["Owen C.", "Dublin, IE", 4, "Great bag", "Holds everything. A little stiff at first but softening up."],
    ],
  },
  {
    id: 8,
    slug: "silk-wrap-blouse",
    name: "Silk Wrap Blouse",
    line: "Atelier Line",
    gender: "women",
    category: "shirting",
    colorName: "Ivory",
    colorHex: "#EFE7DA",
    price: 16500,
    description:
      "Bias-cut silk wrap blouse with a self-tie waist. Cut to move and drape without a collar.",
    story:
      "Cut on the bias from the same sandwashed silk as the slip dress — a wrap blouse that moves with you.",
    fit: "True to size. Adjustable at the waist.",
    fabric: "19-momme sandwashed silk, 100%.",
    care: "Hand wash cold, line dry in shade.",
    origin: "Florence, Italy",
    badge: null,
    featured: false,
    image: "/images/p-slip-dress.jpg",
    images: [{ url: "/images/p-slip-dress.jpg", alt: "Silk Wrap Blouse", caption: "Bias-cut silk" }],
    sizes: ["XS", "S", "M", "L"],
    stockPerSize: 5,
    reviews: [
      ["Nadia R.", "Toronto, CA", 5, "So elegant", "Drapes beautifully. The wrap is adjustable which is great."],
    ],
  },
];

/* Build the full internal records from seed */
const ALL_PRODUCTS: Array<
  ProductFull & { reviews: ReviewRow[] }
> = SEED.map((sp) => {
  const variantIds = (sp.sizes ?? ["M"]).map((size, i) => sp.id * 100 + i + 1);
  const variants = (sp.sizes ?? ["M"]).map((size, i) => ({
    id: variantIds[i],
    size,
    sku: `JT-${String(sp.id).padStart(2, "0")}-${size}`,
    stock: sp.stockPerSize ?? 5,
  }));
  const reviewRows: ReviewRow[] = (sp.reviews ?? []).map((r, i) => ({
    id: sp.id * 1000 + i + 1,
    productId: sp.id,
    author: r[0],
    location: r[1],
    rating: r[2],
    title: r[3],
    body: r[4],
    fit: r[2] >= 4 ? "True to size" : "Runs small",
    verified: true,
    helpful: [3, 1, 0, 5, 2][i % 5],
    createdAt: new Date(now - (i + 1) * 3 * day),
  }));
  const histogram: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  for (const r of reviewRows) histogram[r.rating] = (histogram[r.rating] ?? 0) + 1;
  const count = reviewRows.length;
  const avg = count ? reviewRows.reduce((a, r) => a + r.rating, 0) / count : 0;
  const recommend = count
    ? Math.round((reviewRows.filter((r) => r.rating >= 4).length / count) * 100)
    : 0;
  const stock = variants.reduce((a, v) => a + v.stock, 0);
  const base: ProductCardData = {
    id: sp.id,
    slug: sp.slug,
    name: sp.name,
    line: sp.line,
    gender: sp.gender,
    category: sp.category,
    colorName: sp.colorName,
    colorHex: sp.colorHex,
    price: sp.price,
    compareAt: sp.compareAt ?? null,
    badge: sp.badge ?? null,
    featured: sp.featured,
    image: sp.image,
    rating: Math.round(avg * 10) / 10,
    reviewCount: count,
    sold7: 3 + (sp.id % 5),
    stock,
  };
  return {
    ...base,
    description: sp.description,
    story: sp.story,
    fit: sp.fit,
    fabric: sp.fabric,
    care: sp.care,
    origin: sp.origin,
    createdAt: new Date(now - (sp.id * 2 + 1) * day),
    images: sp.images ?? [{ url: sp.image, alt: sp.name, caption: null }],
    variants,
    histogram,
    recommendPct: recommend,
    reviews: reviewRows,
  };
});

function toCard(p: (typeof ALL_PRODUCTS)[number]): ProductCardData {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    line: p.line,
    gender: p.gender,
    category: p.category,
    colorName: p.colorName,
    colorHex: p.colorHex,
    price: p.price,
    compareAt: p.compareAt,
    badge: p.badge,
    featured: p.featured,
    image: p.image,
    rating: p.rating,
    reviewCount: p.reviewCount,
    sold7: p.sold7,
    stock: p.stock,
  };
}

/* ------------------------------ queries ------------------------------ */

export function listProducts(f: Filters = {}): ProductCardData[] {
  let cards = ALL_PRODUCTS.map(toCard);
  if (f.gender) cards = cards.filter((p) => p.gender === f.gender);
  if (f.category) cards = cards.filter((p) => p.category === f.category);
  if (f.q) {
    const q = f.q.toLowerCase();
    cards = cards.filter(
      (p) => p.name.toLowerCase().includes(q) || p.line.toLowerCase().includes(q),
    );
  }
  if (f.sizes?.length) {
    cards = cards.filter((p) => {
      const p2 = ALL_PRODUCTS.find((x) => x.id === p.id)!;
      return p2.variants.some((v) => f.sizes!.includes(v.size) && v.stock > 0);
    });
  }
  if (f.colors?.length) cards = cards.filter((p) => f.colors!.includes(p.colorName));
  if (typeof f.min === "number") cards = cards.filter((p) => p.price >= f.min!);
  if (typeof f.max === "number") cards = cards.filter((p) => p.price <= f.max!);

  switch (f.sort) {
    case "price-asc":
      cards.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      cards.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      cards.sort((a, b) => b.rating - a.rating);
      break;
    case "selling":
      cards.sort((a, b) => b.sold7 - a.sold7);
      break;
    case "newest":
      cards.sort((a, b) => b.id - a.id);
      break;
    case "featured":
      cards.sort((a, b) => Number(b.featured) - Number(a.featured) || b.sold7 - a.sold7);
      break;
    default:
      cards.sort((a, b) => Number(b.featured) - Number(a.featured) || b.sold7 - a.sold7);
  }
  return cards;
}

export function getProduct(slug: string): ProductFull | null {
  const p = ALL_PRODUCTS.find((x) => x.slug === slug);
  if (!p) return null;
  const { reviews: _r, ...rest } = p;
  return rest;
}

export function getProductReviews(productId: number): ReviewRow[] {
  const p = ALL_PRODUCTS.find((x) => x.id === productId);
  return p ? p.reviews : [];
}

export function listReviews(productId: number): ReviewRow[] {
  const rows = getProductReviews(productId);
  return [...rows].sort((a, b) => b.helpful - a.helpful || +new Date(b.createdAt) - +new Date(a.createdAt));
}

export function soldInLast7Days(productId: number): number {
  return 3 + (productId % 5);
}

export function recentBuyer(productId: number): { name: string; city: string; mins: number } | null {
  const names = ["Maya", "Jordan", "Elena", "Chris", "Noor", "Sam", "Tara", "Luis", "Ada", "Rob"];
  const cities = ["Portland", "Brooklyn", "London", "Toronto", "Austin", "Melbourne"];
  return {
    name: names[productId % names.length],
    city: cities[productId % cities.length],
    mins: 12 + (productId % 40),
  };
}

const PAIRS: Record<string, string[]> = {
  outerwear: ["knitwear", "accessories"],
  dresses: ["accessories", "knitwear"],
  tailoring: ["shirting", "accessories"],
  knitwear: ["tailoring", "outerwear"],
  shirting: ["knitwear", "tailoring"],
  accessories: ["knitwear", "outerwear"],
};

export function relatedFor(product: ProductFull): { bundle: ProductCardData[]; cross: ProductCardData[] } {
  const all = listProducts({});
  const others = all.filter((p) => p.id !== product.id);
  const pick = (cats: string[], used: Set<number>) =>
    others
      .filter((p) => cats.includes(p.category) && !used.has(p.id))
      .sort((a, b) => {
        const score = (x: ProductCardData) =>
          (x.gender === product.gender ? 2 : x.gender === "unisex" ? 1 : 0) + x.rating / 10;
        return score(b) - score(a);
      })[0];

  const used = new Set<number>([product.id]);
  const bundle: ProductCardData[] = [];
  for (const cat of PAIRS[product.category] ?? ["knitwear", "accessories"]) {
    const found = pick([cat], used);
    if (found) {
      bundle.push(found);
      used.add(found.id);
    }
  }
  while (bundle.length < 2) {
    const fallback = others.find((p) => !used.has(p.id));
    if (!fallback) break;
    bundle.push(fallback);
    used.add(fallback.id);
  }
  const cross = others
    .filter((p) => !used.has(p.id))
    .sort((a, b) => b.sold7 - a.sold7 || b.rating - a.rating)
    .slice(0, 4);
  return { bundle, cross };
}

export function recentlyViewed(slugs: string[]): ProductCardData[] {
  const clean = slugs.filter(Boolean).slice(0, 6);
  if (!clean.length) return [];
  return clean
    .map((slug) => {
      const p = ALL_PRODUCTS.find((x) => x.slug === slug);
      return p ? toCard(p) : null;
    })
    .filter((p): p is ProductCardData => p !== null)
    .sort((a, b) => clean.indexOf(a.slug) - clean.indexOf(b.slug));
}

export function facets() {
  const allVars = ALL_PRODUCTS.flatMap((p) => p.variants);
  const sizes = [...new Set(allVars.map((v) => v.size))].sort();
  const colors = [...new Set(ALL_PRODUCTS.map((p) => p.colorName))];
  const categories = [...new Set(ALL_PRODUCTS.map((p) => p.category))];
  const prices = ALL_PRODUCTS.map((p) => p.price);
  return {
    sizes,
    colors,
    categories,
    min: Math.min(...prices),
    max: Math.max(...prices),
    count: ALL_PRODUCTS.length,
  };
}

export function defaultVariantFor(productId: number): number | null {
  const p = ALL_PRODUCTS.find((x) => x.id === productId);
  if (!p) return null;
  const inStock = p.variants.find((v) => v.stock > 0) ?? p.variants[0];
  return inStock?.id ?? null;
}

export function variantStock(variantId: number): number {
  for (const p of ALL_PRODUCTS) {
    const v = p.variants.find((x) => x.id === variantId);
    if (v) return v.stock;
  }
  return 0;
}

export function variantById(variantId: number): { productId: number; size: string; stock: number } | null {
  for (const p of ALL_PRODUCTS) {
    const v = p.variants.find((x) => x.id === variantId);
    if (v) return { productId: p.id, size: v.size, stock: v.stock };
  }
  return null;
}

export function productById(productId: number): (typeof ALL_PRODUCTS)[number] | null {
  return ALL_PRODUCTS.find((x) => x.id === productId) ?? null;
}

/* ------------------------------ orders ------------------------------ */

const SEED_ORDERS: OrderRow[] = [
  {
    id: "JT-8F42K1",
    email: "daniel.r@example.com",
    name: "Daniel Reed",
    phone: "+1 503 555 0142",
    address1: "4420 NW 21st Ave",
    address2: null,
    city: "Portland",
    postcode: "97209",
    country: "United States",
    shippingMethod: "standard",
    shippingCost: 0,
    discountCode: "FIRST10",
    discountAmount: 6200,
    subtotal: 62000,
    total: 62000,
    status: "confirmed",
    createdAt: new Date(now - 2 * day),
    items: [
      { id: 1, orderId: "JT-8F42K1", productId: 1, name: "Ashgrove Double-Face Overcoat", size: "M", price: 62000, qty: 1, image: "/images/p-overcoat-1.jpg" },
    ],
  },
  {
    id: "JT-7C91M3",
    email: "tara.m@example.com",
    name: "Tara Moore",
    phone: "+61 412 555 019",
    address1: "12 Harbour St",
    address2: "Floor 3",
    city: "Melbourne",
    postcode: "3000",
    country: "Australia",
    shippingMethod: "standard",
    shippingCost: 0,
    discountCode: null,
    discountAmount: 0,
    subtotal: 32000,
    total: 32000,
    status: "confirmed",
    createdAt: new Date(now - 5 * day),
    items: [
      { id: 2, orderId: "JT-7C91M3", productId: 4, name: "Seraphine Bias Slip Dress", size: "S", price: 32000, qty: 1, image: "/images/p-slip-dress.jpg" },
    ],
  },
];

export function getOrder(id: string): OrderRow | null {
  return SEED_ORDERS.find((o) => o.id === id) ?? null;
}

export function ordersForEmail(email: string): OrderRow[] {
  const e = email.toLowerCase();
  return SEED_ORDERS.filter((o) => o.email.toLowerCase() === e);
}
