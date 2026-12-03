# clothing-ecommerce-with-marketing-psychology — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `clothing-ecommerce-with-marketing-psychology/index.html`: /src/main.tsx

- `clothing-ecommerce-with-marketing-psychology/src/App.tsx`: /, /cart, /checkout, /men, /order/, /product/, /shop, /wishlist, /women

- `clothing-ecommerce-with-marketing-psychology/src/pages/Cart.tsx`

- `clothing-ecommerce-with-marketing-psychology/src/pages/Checkout.tsx`

- `clothing-ecommerce-with-marketing-psychology/src/pages/Home.tsx`: /images/campaign-hero.jpg, /images/p-overcoat-3.jpg, /images/p-slip-dress.jpg, /men, /shop, /shop?sort=newest, /women

- `clothing-ecommerce-with-marketing-psychology/src/pages/Men.tsx`: /images/p-linen-shirt.jpg, /images/p-merino-crew.jpg, /images/p-overcoat-1.jpg, /images/p-overcoat-3.jpg

- `clothing-ecommerce-with-marketing-psychology/src/pages/NotFound.tsx`: /, /shop

- `clothing-ecommerce-with-marketing-psychology/src/pages/Order.tsx`: /cart, /shop

- `clothing-ecommerce-with-marketing-psychology/src/pages/Product.tsx`: /, /men, /shop, /women

- `clothing-ecommerce-with-marketing-psychology/src/pages/Shop.tsx`: /shop

- `clothing-ecommerce-with-marketing-psychology/src/pages/Wishlist.tsx`: /shop

- `clothing-ecommerce-with-marketing-psychology/src/pages/Women.tsx`: /images/p-cardigan.jpg, /images/p-slip-dress.jpg, /images/p-trouser.jpg

### Data, persistence and services

- `clothing-ecommerce-with-marketing-psychology/src/components/chrome/NewsletterForm.tsx`: ; 

- `clothing-ecommerce-with-marketing-psychology/src/lib/api.ts`: CART_COOKIE, SID_COOKIE, HOLD_SECONDS, delay, readCartId, readSessionId, ensureCart, loadCart, setQty, addMany, clearCart, touchHold, cartGet, cartPost, cartPatch, cartDelete, cartPut, wishlistGet, wishlistPost, newsletterPost, NewReview, reviewPost, getStoredReviews, checkoutPost, orderGet; localStorage.getItem; localStorage.setItem

- `clothing-ecommerce-with-marketing-psychology/src/lib/cart.ts`: CartLine, Cart, CART_COOKIE, SID_COOKIE; 

- `clothing-ecommerce-with-marketing-psychology/src/lib/commerce.ts`: FREE_SHIPPING_THRESHOLD, EXPRESS_SHIPPING, STANDARD_SHIPPING, GIFT_THRESHOLD, BUNDLE_DISCOUNT, HOLD_SECONDS, QUANTITY_TIERS, tierFor, tierQuote, bundleQuote, shippingFor, freeShippingProgress, giftProgress, discountFor, installments, liveViewers, toastBuyer, lowStockTone, stockLine; 

- `clothing-ecommerce-with-marketing-psychology/src/lib/data.ts`: Filters, ProductCardData, ProductFull, ReviewRow, OrderRow, listProducts, getProduct, getProductReviews, listReviews, soldInLast7Days, recentBuyer, relatedFor, recentlyViewed, facets, defaultVariantFor, variantStock, variantById, productById, getOrder, ordersForEmail; 

- `clothing-ecommerce-with-marketing-psychology/src/lib/format.ts`: CURRENCY, money, pct, cn, timeAgo, etaRange; 

- `clothing-ecommerce-with-marketing-psychology/src/lib/router.tsx`: parseHash, navigate, useRoute, useCurrentPath, useSearchParams, usePathname, useRouter, Link, RouterProvider, useRouteValue; 

### Assets, content and environment

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.


## Source record shapes
- `src/components/GenderLanding.tsx`: `Config`: `gender: "men" | "women"`, `index: string`, `eyebrow: string`, `headline: React.ReactNode`, `intro: string`, `hero: string`, `heroPos: string`, `categories: Array<{ label: string`, `quote: string`, `quoteBy: string`, `notes: Array<[string, string]>`
- `src/components/checkout/CheckoutView.tsx`: `Line`: `slug: string`, `name: string`, `size: string`, `price: number`, `qty: number`, `image: string`
- `src/components/product/ReviewSection.tsx`: `Review`: `id: number`, `author: string`, `location: string`, `rating: number`, `title: string`, `body: string`, `fit: string | null`, `verified: boolean`, `helpful: number`, `createdAt: Date | string`
- `src/components/shop/FilterRail.tsx`: `Facets`: `sizes: string[]`, `colors: string[]`, `categories: string[]`, `min: number`, `max: number`, `count: number`
- `src/lib/api.ts`: `NewReview`: `productId: number`, `rating: number`, `author: string`, `title: string`, `body: string`, `location: string`, `fit: string`, `verified: boolean`
- `src/lib/cart.ts`: `CartLine`: `variantId: number`, `productId: number`, `slug: string`, `name: string`, `line: string`, `colorName: string`, `colorHex: string`, `size: string`, `sku: string`, `price: number`, `compareAt: number | null`, `image: string`, `stock: number`, `qty: number`, `total: number`; `Cart`: `id: string`, `lines: CartLine[]`, `count: number`, `subtotal: number`, `savings: number`, `holdSecondsLeft: number`
- `src/lib/data.ts`: `Filters`: `gender: string`, `category: string`, `sizes: string[]`, `colors: string[]`, `min: number`, `max: number`, `q: string`, `sort: string`; `ProductCardData`: `id: number`, `slug: string`, `name: string`, `line: string`, `gender: string`, `category: string`, `colorName: string`, `colorHex: string`, `price: number`, `compareAt: number | null`, `badge: string | null`, `featured: boolean`, `image: string`, `rating: number`, `reviewCount: number`, `sold7: number`, `stock: number`; `ReviewRow`: `id: number`, `productId: number`, `author: string`, `location: string`, `rating: number`, `title: string`, `body: string`, `fit: string | null`, `verified: boolean`, `helpful: number`, `createdAt: Date`; `OrderRow`: `id: string`, `email: string`, `name: string`, `phone: string | null`, `address1: string`, `address2: string | null`, `city: string`, `postcode: string`, `country: string`, `shippingMethod: string`, `shippingCost: number`, `discountCode: string | null`, `discountAmount: number`, `subtotal: number`, `total: number`, `status: string`, `createdAt: Date`, `items: Array<{`; `SeedProduct`: `id: number`, `slug: string`, `name: string`, `line: string`, `gender: string`, `category: string`, `colorName: string`, `colorHex: string`, `price: number`, `compareAt: number | null`, `description: string`, `story: string`, `fit: string`, `fabric: string`, `care: string`, `origin: string`, `badge: string | null`, `featured: boolean`, `image: string`, `images: Array<{ url: string`, `sizes: string[]`, `stockPerSize: number`, `reviews: Array<[string, string, number, string, string]>`
- `src/lib/router.tsx`: `Route`: `path: string`, `query: URLSearchParams`
