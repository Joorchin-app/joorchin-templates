# lotka-fresh-food-store — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `lotka-fresh-food-store/index.html`: /src/main.tsx

- `lotka-fresh-food-store/src/App.tsx`: /, /auth, /checkout, /checkout/success, /contact, /faq, /gallery, /products, /services

- `lotka-fresh-food-store/src/pages/Auth.tsx`

- `lotka-fresh-food-store/src/pages/Checkout.tsx`: /checkout/success, /products

- `lotka-fresh-food-store/src/pages/Contact.tsx`: /services#b2b

- `lotka-fresh-food-store/src/pages/Faq.tsx`: /contact, /products

- `lotka-fresh-food-store/src/pages/Gallery.tsx`: /products

- `lotka-fresh-food-store/src/pages/Home.tsx`: /contact, /gallery, /products, /services

- `lotka-fresh-food-store/src/pages/Products.tsx`

- `lotka-fresh-food-store/src/pages/Services.tsx`: /contact

- `lotka-fresh-food-store/src/pages/Success.tsx`: /auth, /products

### Data, persistence and services

- `lotka-fresh-food-store/src/components/AuthForm.tsx`: ; 

- `lotka-fresh-food-store/src/components/ContactForm.tsx`: ; 

- `lotka-fresh-food-store/src/lib/api.ts`: User, OrderItem, Order, delay, joorchinStatusGet, authRequestOtp, authVerifyOtp, authMe, authLogout, ordersList, ordersCreate, ordersConfirm, orderGet, contactPost; localStorage.getItem; localStorage.removeItem; localStorage.setItem

- `lotka-fresh-food-store/src/lib/data.ts`: Category, Variant, Product, Testimonial, CATEGORIES, TESTIMONIALS, getCategories, getProducts, getProduct, getTestimonials; 

- `lotka-fresh-food-store/src/lib/format.ts`: fa, faNum, toman, priceTag, faRating, clamp, img; 

- `lotka-fresh-food-store/src/lib/joorchin.ts`: BASE, asset, APP_ID, SERVER_URL, SETUP_MESSAGE, JoOrchinStatus, joorchinStatus; import.meta.env.JOORCHIN_SERVER_URL; import.meta.env.VITE_APP_ID; import.meta.env.VITE_BASE; import.meta.env.VITE_JOORCHIN_APP_ID; import.meta.env.VITE_JOORCHIN_SERVER_URL

- `lotka-fresh-food-store/src/lib/router.tsx`: parseHash, navigate, useRoute, useCurrentPath, usePathname, useSearchParams, useRouter, Link, RouterProvider, useRouteValue; 

### Assets, content and environment

- public: `public/manifest.json`, `public/sw.js`

- Environment references: VITE_APP_ID, VITE_BASE, VITE_JOORCHIN_APP_ID, VITE_JOORCHIN_SERVER_URL. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.


## Source record shapes
- `src/components/AuthForm.tsx`: `User`: `orderNumber: string`, `total: number`, `status: string`, `createdAt: string`
- `src/components/CartProvider.tsx`: `CartLine`: `key: string`, `slug: string`, `nameFa: string`, `variant: string`, `unitPrice: number`, `qty: number`, `image: string | null`, `unit: string`; `CartCtx`: `lines: CartLine[]`, `add: (line: Omit<CartLine, "qty"> & { qty?: number }) => void`, `setQty: (key: string, qty: number) => void`, `remove: (key: string) => void`, `clear: () => void`, `count: number`, `subtotal: number`, `open: boolean`, `setOpen: (v: boolean) => void`, `lastAdded: string | null`
- `src/lib/api.ts`: `User`: `sub: string`, `phone: string`, `fullName: string | null`, `exp: number`; `OrderItem`: `productSlug: string`, `nameFa: string`, `variant: string | null`, `quantity: number`, `unitPrice: number`, `lineTotal: number`; `Order`: `id: string`, `orderNumber: string`, `phone: string`, `fullName: string`, `address: string | null`, `city: string`, `note: string | null`, `deliveryMethod: string`, `paymentMethod: string`, `status: string`, `subtotal: number`, `discount: number`, `deliveryFee: number`, `total: number`, `gatewayRef: string | null`, `gateway: string`, `createdAt: string`, `items: OrderItem[]`
- `src/lib/data.ts`: `Category`: `id: string`, `slug: string`, `nameFa: string`, `tagline: string | null`, `image: string | null`, `hue: string | null`; `Variant`: `id: string`, `slug: string`, `nameFa: string`, `categorySlug: string`, `description: string | null`, `image: string | null`, `priceToman: number`, `unit: string`, `variants: Variant[]`, `stockKg: number`, `origin: string | null`, `tags: string[]`, `rating: number`, `reviewCount: number`, `featured: boolean`, `active: boolean`; `Testimonial`: `id: string`, `nameFa: string`, `role: string | null`, `city: string | null`, `quote: string`, `rating: number`, `source: string`
- `src/lib/joorchin.ts`: `JoOrchinStatus`: `configured: boolean`, `serverUrl: string | null`, `appId: string | null`, `mode: "live" | "local"`, `base: string`, `setup: string | null`
- `src/lib/router.tsx`: `Route`: `path: string`, `query: URLSearchParams`
