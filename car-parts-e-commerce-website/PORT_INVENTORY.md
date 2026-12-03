# car-parts-e-commerce-website — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `car-parts-e-commerce-website/index.html`: /src/main.tsx

- `car-parts-e-commerce-website/src/App.tsx`: /, /about, /brands, /cart, /catalog, /checkout, /deals, /garage, /jacks, /jacks/anatomy, /orders/, /parts/, /support, /track

- `car-parts-e-commerce-website/src/pages/About.tsx`: /catalog, /images/cat-brakes.jpg, /images/facility.jpg, /support#contact, /support#trade

- `car-parts-e-commerce-website/src/pages/Brands.tsx`

- `car-parts-e-commerce-website/src/pages/Cart.tsx`

- `car-parts-e-commerce-website/src/pages/Catalog.tsx`: /, /catalog

- `car-parts-e-commerce-website/src/pages/Checkout.tsx`

- `car-parts-e-commerce-website/src/pages/Deals.tsx`: /catalog?sort=price-asc

- `car-parts-e-commerce-website/src/pages/Garage.tsx`: /support#contact

- `car-parts-e-commerce-website/src/pages/Home.tsx`: /about, /catalog, /catalog?sort=rating, /deals, /garage, /images/facility.jpg, /images/hero.jpg, /jacks, /support#trade

- `car-parts-e-commerce-website/src/pages/JackAnatomy.tsx`: /, /catalog?category=jacks, /catalog?category=jacks&q=کیت, /jacks

- `car-parts-e-commerce-website/src/pages/Jacks.tsx`: /catalog?category=jacks, /images/jacks-shop.jpg, /jacks/anatomy

- `car-parts-e-commerce-website/src/pages/OrderDetail.tsx`: /, /catalog, /track

- `car-parts-e-commerce-website/src/pages/PartDetail.tsx`: /, /catalog, /garage, /jacks/anatomy, /support

- `car-parts-e-commerce-website/src/pages/Support.tsx`: /brands

- `car-parts-e-commerce-website/src/pages/Track.tsx`

### Data, persistence and services

- `car-parts-e-commerce-website/src/lib/api.ts`: cartGet, cartAdd, cartPatch, cartDelete, searchGet, newsletterPost, OrderInput, ordersPost, ordersGet, orderNumber, reviewsPost, supportPost; fetch() calls to /api/{cart,search,newsletter,orders,reviews,support}

- `car-parts-e-commerce-website/src/lib/catalog-params.ts`: ParsedParams, parseCatalogParams, QueryPatch, buildQuery, PRICE_BANDS, CONDITION_OPTIONS, SORT_OPTIONS; 

- `car-parts-e-commerce-website/src/lib/data.ts`: CatalogPart, SortKey, CatalogFilters, listParts, getFeaturedParts, getDeals, getTopRated, getPartsByCategory, getPartBySlug, getRelatedParts, searchSuggestions, getCategories, getBrands, getCategory, getBrandBySlug, getCategoryCounts, getBrandCounts, getPriceBounds, getVehicleCatalog, findVehicleById, findVehicle, getFitmentForPart, getPartsForVehicle, getVehicleCategoryCounts, getFitmentCount, getReviewsForPart, getRecentReviews, CartLine, getCartLines, getCartCount, getOrderByNumber, getRecentOrders, getSiteStats, OrderRecord, addCartLine, updateCartLine, removeCartLine, saveOrder; 

- `car-parts-e-commerce-website/src/lib/format.ts`: CURRENCY_LABEL, TOMAN_PER_CENT, FA_DIGITS, toFa, tomanFromCents, tomanToCents, formatMoney, formatToman, formatAmount, formatNumber, formatDate, formatDateTime, formatPercent, discountPercent, conditionLabel, STOCK_LABELS, stockLabel; 

- `car-parts-e-commerce-website/src/lib/jack-raw.ts`: JackFamily, JACK_CATEGORY, JACK_BRAND_SLUGS, JACK_FAMILIES, JACK_REVIEW_TITLES, JACK_REVIEW_BODIES; 

- `car-parts-e-commerce-website/src/lib/pricing.ts`: FREE_SHIPPING_THRESHOLD_CENTS, GROUND_SHIPPING_CENTS, EXPRESS_SHIPPING_CENTS, TAX_RATE, TAX_LABEL, ShippingMethod, SHIPPING_LABELS, SHIPPING_HINTS, shippingCentsFor, taxCentsFor, orderNumber; 

- `car-parts-e-commerce-website/src/lib/router.tsx`: parseHash, navigate, useRoute, useCurrentPath, usePathname, useSearchParams, useRouter, Link, RouterProvider, useRouteValue; 

- `car-parts-e-commerce-website/src/lib/seed.ts`: Variant, Family, Category, Brand, Vehicle, Part, Fitment, Review, CATEGORIES, BRANDS, VEHICLES, PARTS, FITMENTS, REVIEWS; 

- `car-parts-e-commerce-website/src/lib/session.ts`: CART_COOKIE, getSessionId; localStorage.getItem; localStorage.setItem

- `car-parts-e-commerce-website/src/lib/use-async.ts`: useAsync; 

### Assets, content and environment

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.


## Source record shapes
- `src/components/cart-provider.tsx`: `CartLine`: `id: number`, `partId: number`, `quantity: number`, `slug: string`, `name: string`, `sku: string`, `subtitle: string`, `priceCents: number`, `compareAtCents: number | null`, `stock: number`, `imageUrl: string`, `categoryName: string`, `brandName: string`, `lineTotalCents: number`; `CartResponse`: `items: CartLine[]`, `count: number`, `subtotalCents: number`; `CartContextValue`: `items: CartLine[]`, `count: number`, `subtotalCents: number`, `ready: boolean`, `pending: string | null`, `drawerOpen: boolean`, `toast: string | null`, `openDrawer: () => void`, `closeDrawer: () => void`, `addItem: (partId: number, quantity?: number, label?: string) => Promise<boolean>`, `setQuantity: (partId: number, quantity: number) => Promise<void>`, `removeItem: (partId: number) => Promise<void>`, `clearCart: () => Promise<void>`
- `src/components/checkout-view.tsx`: `FieldDef`: `name: string`, `label: string`, `autoComplete: string`, `type: string`, `required: boolean`, `hint: string`
- `src/components/jack/build-jack.ts`: `JackPart`: `key: string`, `group: THREE.Group`, `home: THREE.Vector3`, `explode: THREE.Vector3`, `spin: THREE.Vector3`, `start: number`, `end: number`, `anchor: THREE.Vector3`, `phase: number`, `t: number`
- `src/components/jack/jack-data.ts`: `JackLabel`: `key: string`, `no: number`, `title: string`, `spec: string`, `sku: string`; `JackStage`: `id: number`, `eyebrow: string`, `title: string`, `body: string`
- `src/components/part-card.tsx`: `PartCardData`: `id: number`, `slug: string`, `name: string`, `subtitle: string`, `priceCents: number`, `compareAtCents: number | null`, `rating: number`, `reviewCount: number`, `stock: number`, `partCondition: string`, `warrantyMonths: number`, `isDeal: boolean`, `isFeatured: boolean`, `categoryName: string`, `categoryIcon: string`, `imageUrl: string`, `brandName: string`
- `src/components/site-header.tsx`: `Suggestion`: `slug: string`, `name: string`, `brandName: string`, `categoryName: string`, `priceCents: number`, `imageUrl: string`
- `src/components/track-order-view.tsx`: `TrackedOrder`: `orderNumber: string`, `status: string`, `createdAt: string`, `totalCents: number`, `customerName: string`, `city: string`, `region: string`, `shippingMethod: string`, `itemCount: number`, `items: { name: string`
- `src/components/vehicle-finder.tsx`: `VehicleOption`: `id: number`, `make: string`, `model: string`, `yearFrom: number`, `yearTo: number`, `engine: string`
- `src/lib/api.ts`: `CartResponse`: `items: CartLine[]`, `count: number`, `subtotalCents: number`; `OrderInput`: `customerName: string`, `email: string`, `phone: string`, `company: string`, `address1: string`, `city: string`, `region: string`, `postalCode: string`, `country: string`, `shippingMethod: string`, `vehicle: string`
- `src/lib/catalog-params.ts`: `ParsedParams`: `q: string`, `category: string | null`, `brandSlugs: string[]`, `condition: string | null`, `minPriceDollars: number | null`, `maxPriceDollars: number | null`, `inStock: boolean`, `deals: boolean`, `sort: SortKey`, `page: number`
- `src/lib/data.ts`: `CatalogPart`: `id: number`, `sku: string`, `slug: string`, `name: string`, `subtitle: string`, `description: string`, `features: string[]`, `specs: Record<string, string>`, `priceCents: number`, `compareAtCents: number | null`, `rating: number`, `reviewCount: number`, `stock: number`, `partCondition: string`, `warrantyMonths: number`, `position: string`, `isFeatured: boolean`, `isDeal: boolean`, `categoryId: number`, `brandId: number`, `categorySlug: string`, `categoryName: string`, `categoryIcon: string`, `imageUrl: string`, `brandName: string`, `brandSlug: string`, `brandTier: string`; `CatalogFilters`: `q: string`, `category: string`, `brand: string[]`, `condition: string`, `minPrice: number`, `maxPrice: number`, `inStock: boolean`, `dealsOnly: boolean`, `vehicleId: number`, `sort: SortKey`, `page: number`, `perPage: number`; `CartLine`: `id: number`, `partId: number`, `quantity: number`, `slug: string`, `name: string`, `sku: string`, `subtitle: string`, `priceCents: number`, `compareAtCents: number | null`, `stock: number`, `imageUrl: string`, `categoryName: string`, `brandName: string`, `lineTotalCents: number`; `CartStoreLine`: `id: number`, `orderNumber: string`, `sessionId: string`, `customerName: string`, `email: string`, `phone: string`, `company: string`, `address1: string`, `city: string`, `region: string`, `postalCode: string`, `country: string`, `shippingMethod: string`, `vehicle: string`, `subtotalCents: number`, `shippingCents: number`, `taxCents: number`, `totalCents: number`, `status: string`, `createdAt: string`, `items: { partId: number`
- `src/lib/router.tsx`: `Route`: `path: string`, `query: URLSearchParams`
- `src/lib/seed.ts`: `Variant`: `name: string`, `slugBase: string`, `base: number`, `step: number`, `position: string`, `specs: Record<string, string>`, `variantSpecs: Record<string, Record<string, string>>`, `features: string[]`, `variants: Variant[]`; `Category`: `id: number`, `slug: string`, `name: string`, `tagline: string`, `description: string`, `icon: string`, `imageUrl: string`, `accent: string`, `sortOrder: number`; `Brand`: `id: number`, `slug: string`, `name: string`, `country: string`, `tier: "performance" | "premium" | "oem" | "value"`, `description: string`, `foundedYear: number`; `Vehicle`: `id: number`, `make: string`, `model: string`, `yearFrom: number`, `yearTo: number`, `engine: string`, `platform: string`; `Part`: `id: number`, `sku: string`, `slug: string`, `name: string`, `subtitle: string`, `description: string`, `categoryId: number`, `brandId: number`, `priceCents: number`, `compareAtCents: number | null`, `rating: number`, `reviewCount: number`, `stock: number`, `partCondition: "new" | "oem" | "refurb"`, `warrantyMonths: number`, `position: string`, `features: string[]`, `specs: Record<string, string>`, `isFeatured: boolean`, `isDeal: boolean`; `Fitment`: `id: number`, `partId: number`, `vehicleId: number`, `notes: string`; `Review`: `id: number`, `partId: number`, `author: string`, `rating: number`, `title: string`, `body: string`, `createdAt: string`
