export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  images: string[];
  description: string;
  details: string;
  options: string[];
  badge?: string;
  rating: number;
  reviews: number;
  featured?: boolean;
};

const photo = (id: number, width = 1000) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

export const categories = ["All", "Ceramics", "Textiles", "Living", "Candles"];

export const products: Product[] = [
  { id: "solstice-vase", name: "Solstice Ceramic Vase", category: "Ceramics", price: 68, image: photo(7185748), images: [photo(7185748), photo(7185792), photo(7663201)], description: "An easy, organic shape for the branches you bring home and the flowers you keep forever. Each vase has subtle variations that make it entirely its own.", details: "Hand-finished stoneware · Approx. 9 in tall · Watertight interior · Wipe clean with a soft cloth", options: ["Oat", "Sand"], badge: "Bestseller", rating: 4.9, reviews: 48, featured: true },
  { id: "everyday-mug", name: "The Everyday Mug", category: "Ceramics", price: 34, image: photo(31452608), images: [photo(31452608), photo(31203631), photo(7009698)], description: "A little ritual for your morning coffee. Comfortable to hold, generous enough for a slow start, and made to be reached for every day.", details: "Hand-thrown stoneware · Holds 12 oz · Food safe · Dishwasher safe, hand washing recommended", options: ["Cream", "Clay"], badge: "Bestseller", rating: 4.9, reviews: 63, featured: true },
  { id: "heirloom-throw", name: "Heirloom Cotton Throw", category: "Textiles", price: 112, image: photo(37544980), images: [photo(37544980), photo(27515199), photo(14063721)], description: "Soft, substantial, and made for the moments in between. A beautifully textured layer to keep close on the sofa or at the foot of your bed.", details: "100% cotton · 50 x 70 in · Machine wash cold, tumble dry low · Ethically made", options: ["Oatmeal", "Warm White"], badge: "New", rating: 4.8, reviews: 27, featured: true },
  { id: "slow-morning-candle", name: "Slow Morning Candle", category: "Candles", price: 32, image: photo(7004678), images: [photo(7004678), photo(7004669), photo(7004676)], description: "A gentle invitation to slow down. Notes of cedar, warm amber, and soft fig make any room feel a little more like yours.", details: "Natural soy wax · Approx. 45-hour burn time · Cotton wick · 8 oz reusable glass vessel", options: ["Cedar & Fig", "Amber & Moss"], rating: 4.9, reviews: 39, featured: true },
  { id: "terra-serving-bowl", name: "Terra Serving Bowl", category: "Ceramics", price: 76, image: photo(11065504), images: [photo(11065504), photo(14341984), photo(14341974)], description: "Made for gathering around the table. This versatile bowl is equally lovely filled with fresh fruit or your favorite shared dish.", details: "Hand-finished ceramic · Approx. 10 in diameter · Food safe · Dishwasher safe", options: ["Ivory", "Natural"], rating: 4.8, reviews: 31 },
  { id: "linen-napkins", name: "Gather Linen Napkins", category: "Textiles", price: 48, image: photo(4856955), images: [photo(4856955), photo(36496719), photo(5977226)], description: "Relaxed linen that makes every meal feel a touch more special. A timeless, useful set to bring to the table again and again.", details: "Set of 4 · 100% linen · 18 x 18 in each · Machine washable", options: ["Natural", "Olive"], badge: "New", rating: 4.7, reviews: 22 },
  { id: "arch-vase", name: "Arch Sculptural Vase", category: "Ceramics", price: 84, image: photo(5040792), images: [photo(5040792), photo(27584189), photo(6805522)], description: "A sculptural silhouette with a quiet presence. Beautiful on its own, or styled with a few dried stems.", details: "Hand-finished stoneware · Approx. 11 in tall · Decorative use · Wipe clean", options: ["Chalk", "Warm Sand"], rating: 4.8, reviews: 19 },
  { id: "woven-storage-basket", name: "Woven Storage Basket", category: "Living", price: 94, image: photo(20113419), images: [photo(20113419), photo(31047257), photo(15440777)], description: "Beautiful storage for the everyday things. A naturally textured piece that makes tidying up feel like part of the decor.", details: "Handwoven natural fibers · Approx. 15 x 13 in · Indoor use · Spot clean only", options: ["Natural", "Honey"], rating: 4.8, reviews: 26 },
  { id: "dusk-vessel", name: "Dusk Stoneware Vessel", category: "Ceramics", price: 58, image: photo(7663201), images: [photo(7663201), photo(6944537), photo(7185748)], description: "A softly rounded vessel inspired by the changing light. A simple statement for a shelf, bedside, or dining table.", details: "Hand-finished stoneware · Approx. 7 in tall · Decorative use · Wipe clean", options: ["Sand", "Charcoal"], rating: 4.9, reviews: 17 },
  { id: "evening-glow-candle", name: "Evening Glow Candle", category: "Candles", price: 32, image: photo(8484055), images: [photo(8484055), photo(7004676), photo(7004669)], description: "A comforting scent for winding down. Warm sandalwood and a little vanilla meet in a beautifully simple reusable jar.", details: "Natural soy wax · Approx. 45-hour burn time · Cotton wick · 8 oz reusable glass vessel", options: ["Sandalwood", "Vanilla"], rating: 4.8, reviews: 34 },
  { id: "studio-cup", name: "Studio Stoneware Cup", category: "Ceramics", price: 28, image: photo(31203631), images: [photo(31203631), photo(31452608), photo(7009698)], description: "A small and sturdy cup for espresso, tea, and all the little pauses in your day.", details: "Hand-thrown stoneware · Holds 6 oz · Food safe · Dishwasher safe", options: ["Earth", "Cream"], rating: 4.7, reviews: 21 },
  { id: "quiet-corner-vase", name: "Quiet Corner Vase", category: "Living", price: 62, image: photo(5793645), images: [photo(5793645), photo(6952331), photo(6963769)], description: "The finishing touch for a favorite corner. Its textured finish brings natural warmth wherever it lands.", details: "Textured ceramic · Approx. 8 in tall · Decorative use · Wipe clean", options: ["Stone", "Oat"], rating: 4.8, reviews: 15 },
];

export const collections = [
  { title: "Ceramics", subtitle: "Objects for everyday rituals", image: photo(14341984, 1200), href: "/shop?category=Ceramics" },
  { title: "Textiles", subtitle: "Layers to live in", image: photo(37544980, 1200), href: "/shop?category=Textiles" },
  { title: "The little details", subtitle: "Finishing touches for home", image: photo(6963769, 1200), href: "/shop?category=Living" },
];

export const formatPrice = (price: number) => `$${price.toFixed(2)}`;
export const getProduct = (id: string) => products.find((product) => product.id === id);
