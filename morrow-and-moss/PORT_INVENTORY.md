# morrow-and-moss — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `morrow-and-moss/index.html`: /src/main.tsx

- `morrow-and-moss/src/App.tsx`

- `morrow-and-moss/src/pages/Checkout.tsx`: /, /shop

- `morrow-and-moss/src/pages/Home.tsx`: /shop

- `morrow-and-moss/src/pages/Info.tsx`

- `morrow-and-moss/src/pages/NotFound.tsx`: /

- `morrow-and-moss/src/pages/Product.tsx`: /, /shop

- `morrow-and-moss/src/pages/Shop.tsx`

### Data, persistence and services

- `morrow-and-moss/src/components/storefront.tsx`: useCart, StoreProvider, ProductCard; localStorage.getItem; localStorage.setItem

- `morrow-and-moss/src/lib/catalog-fa.ts`: persianProducts; 

- `morrow-and-moss/src/lib/catalog.ts`: Product, categories, products, collections, formatPrice, getProduct; 

- `morrow-and-moss/src/lib/info-pages.ts`: infoPages; 

- `morrow-and-moss/src/lib/newsletter.ts`: NewsletterResult, subscribeToNewsletter; localStorage.getItem; localStorage.setItem

- `morrow-and-moss/src/lib/router.tsx`: ParamsProvider, useParams, Route, parseHash, navigate, scrollToId, goToSection, consumePendingSection, useRoute, Link; 

- `morrow-and-moss/src/lib/translations.ts`: Locale, MessageKey, messages, translate, categoryKeys, optionKeys; 

### Assets, content and environment

- public: `public/downloads/SHA256SUMS.txt`, `public/fonts/README.md`, `public/fonts/dm-sans-OFL.txt`, `public/fonts/playfair-display-OFL.txt`, `public/fonts/vazirmatn-OFL.txt`

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.


## Source record shapes
- `src/components/language-provider.tsx`: `LanguageContextValue`: `locale: Locale`, `setLocale: (locale: Locale) => void`, `t: (key: MessageKey, values?: Record<string, string | number>) => string`, `number: (value: number, options?: Intl.NumberFormatOptions) => string`, `price: (value: number) => string`, `categoryName: (value: string) => string`, `optionName: (value: string) => string`, `localizeProduct: (product: Product) => Product`
- `src/components/storefront.tsx`: `CartItem`: `items: CartItem[]`, `addItem: (id: string, option: string, quantity?: number) => void`, `updateQuantity: (id: string, option: string, quantity: number) => void`, `removeItem: (id: string, option: string) => void`, `openCart: () => void`, `count: number`, `subtotal: number`
- `src/lib/catalog.ts`: `Product`: `id: string`, `name: string`, `category: string`, `price: number`, `image: string`, `images: string[]`, `description: string`, `details: string`, `options: string[]`, `badge: string`, `rating: number`, `reviews: number`, `featured: boolean`
- `src/lib/info-pages.ts`: `InfoPage`: `shipping: { eyebrow: "practical", title: "shippingReturns", intro: "shippingIntro", sections: [{ heading: "shipping", body: "shippingPolicy" }, { heading: "returns", body: "returnsPolicy" }, { heading: "orderingNote", body: "orderingBody" }] },`, `contact: { eyebrow: "sayHello", title: "getInTouch", intro: "contactIntro", sections: [{ heading: "hereToHelp", body: "contactBody" }, { heading: "stayInLoop", body: "stayInLoopBody" }] },`, `faq: { eyebrow: "goodToKnow", title: "faqTitle", intro: "faqIntro", sections: [{ heading: "canOrder", body: "canOrderBody" }, { heading: "howMade", body: "howMadeBody" }, { heading: "offerShipping", body: "offerShippingBody" }, { heading: "howCare", body: "howCareBody" }] },`
- `src/lib/router.tsx`: `Route`: `path: string`, `segments: string[]`, `query: URLSearchParams`
