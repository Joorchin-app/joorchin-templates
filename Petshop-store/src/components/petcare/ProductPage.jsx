import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ChevronLeft,
  Clock,
  Heart,
  Link2,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { PRODUCT_PAGE, ROUTES } from "@/content/petcare";
import { cn } from "@/lib/utils";
import { PetImage } from "./PetImage";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";
import { discountPercent, formatPrice, toFa } from "./format";

const TABS = [
  { id: "description", label: PRODUCT_PAGE.tabs.description },
  { id: "specs", label: PRODUCT_PAGE.tabs.specs },
  { id: "usage", label: PRODUCT_PAGE.tabs.usage },
  { id: "reviews", label: PRODUCT_PAGE.tabs.reviews },
];

/** Five star glyphs; `filled` of them are solid orange. */
function Stars({ value = 0, className }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-hidden>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn("size-3.5", star <= Math.round(value) ? "fill-orange text-orange" : "text-cream-300")}
        />
      ))}
    </span>
  );
}

const averageRating = (reviews = []) =>
  reviews.length ? reviews.reduce((sum, row) => sum + (Number(row.rating) || 0), 0) / reviews.length : 0;

const shopHref = (product) =>
  product?.groups?.includes("dry") ? ROUTES.dryFood : ROUTES.accessories;

/**
 * Dedicated product page (`/product/:slug`).
 *
 * Layout follows DESIGN.md: gallery + buy box in a cream card, tabbed details,
 * reviews, FAQ and a "similar products" grid built from the same ProductCard.
 * The buy box is wired to the shared cart through `SiteShell`'s `onAdd`.
 */
export function ProductPage({
  product,
  detail,
  catalog,
  wishlist,
  onAdd,
  onQuickView,
  onWishlist,
  onToast,
  loading,
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("description");

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-[2rem] bg-cream-200" />
          <div className="space-y-4">
            <div className="h-4 w-1/3 animate-pulse rounded-full bg-cream-200" />
            <div className="h-8 w-4/5 animate-pulse rounded-full bg-cream-200" />
            <div className="h-24 w-full animate-pulse rounded-3xl bg-cream-200" />
            <div className="h-12 w-2/3 animate-pulse rounded-full bg-cream-200" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-black text-ink">{PRODUCT_PAGE.notFoundTitle}</h1>
        <p className="mt-3 text-sm leading-7 text-muted">{PRODUCT_PAGE.notFoundBody}</p>
        <Link
          to={ROUTES.dryFood}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-black text-ink shadow-glow"
        >
          <ArrowLeft aria-hidden className="size-4 rotate-180" />
          {PRODUCT_PAGE.backToShop}
        </Link>
      </section>
    );
  }

  const gallery = (detail?.gallery?.length ? detail.gallery : product.images) || [];
  const discount = discountPercent(product.price, product.compareAtPrice);
  const reviews = detail?.reviews || [];
  const rating = averageRating(reviews);
  const wished = wishlist ? wishlist.has(product.id) : false;
  const stock = product.stock;
  const inStock = stock === undefined || stock === null || Number(stock) > 0;

  const related = (detail?.related || [])
    .map((id) => catalog.products.find((row) => row.id === id))
    .filter(Boolean);

  // Catalogue-only rows (server products without editorial content) fall back to
  // a generic answer instead of an empty FAQ card.
  const faq = detail?.faq?.length
    ? detail.faq
    : [
        { question: "این محصول اصل است؟", answer: PRODUCT_PAGE.authenticityBody },
        { question: "شرایط بازگشت کالا چیست؟", answer: PRODUCT_PAGE.returnsBody },
        { question: "ارسال چطور انجام می‌شود؟", answer: PRODUCT_PAGE.deliveryBody },
      ];

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      onToast?.(PRODUCT_PAGE.shared);
    } catch {
      onToast?.("امکان کپی لینک نبود.");
    }
  };

  return (
    <article className="pb-16">
      {/* Breadcrumb trail beyond the shared bar: home / shop / product */}
      <div className="border-b border-cream-300/70 bg-cream-50">
        <nav aria-label="مسیر محصول" className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <li>
              <Link to={ROUTES.home} className="transition-colors hover:text-orange-ink">
                {PRODUCT_PAGE.breadcrumbHome}
              </Link>
            </li>
            <li aria-hidden className="text-cream-300">
              <ArrowLeft className="size-3" />
            </li>
            <li>
              <Link to={shopHref(product)} className="transition-colors hover:text-orange-ink">
                {product.groups?.includes("dry") ? "غذای خشک" : "لوازم جانبی"}
              </Link>
            </li>
            <li aria-hidden className="text-cream-300">
              <ArrowLeft className="size-3" />
            </li>
            <li aria-current="page" className="truncate font-bold text-ink">
              {product.title}
            </li>
          </ol>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          {/* Gallery */}
          <div>
            <div className="relative overflow-hidden rounded-[2rem] border border-cream-300 bg-cream-50 shadow-card">
              <PetImage
                src={gallery[activeImage]}
                alt={product.title}
                eager
                className="aspect-[4/3] w-full object-cover"
              />
              {discount > 0 ? (
                <span className="absolute start-4 top-4 rounded-full bg-orange px-3.5 py-1.5 text-xs font-black text-ink shadow-glow">
                  {toFa(discount)}٪ تخفیف
                </span>
              ) : null}
              <button
                type="button"
                onClick={() => onWishlist?.(product.id)}
                aria-pressed={wished}
                aria-label={wished ? PRODUCT_PAGE.wished : PRODUCT_PAGE.wishlist}
                className="absolute end-4 top-4 grid size-11 place-items-center rounded-full bg-white/95 text-ink shadow-soft transition-colors hover:bg-white"
              >
                <Heart aria-hidden className={cn("size-5", wished && "fill-orange text-orange")} />
              </button>
            </div>

            {gallery.length > 1 ? (
              <div className="mt-3 flex gap-3">
                {gallery.map((src, index) => (
                  <button
                    key={`${src}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`تصویر ${toFa(index + 1)}`}
                    aria-pressed={index === activeImage}
                    className={cn(
                      "overflow-hidden rounded-2xl border-2 transition-colors",
                      index === activeImage ? "border-orange" : "border-cream-300 hover:border-orange/50",
                    )}
                  >
                    <PetImage src={src} alt="" className="size-20 object-cover sm:size-24" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {/* Buy box */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {detail?.brand ? (
                <span className="rounded-full bg-sage px-3 py-1 text-xs font-black text-white">{detail.brand}</span>
              ) : null}
              {product.categoryLabel ? (
                <span className="rounded-full bg-cream-200 px-3 py-1 text-xs font-bold text-muted">
                  {product.categoryLabel}
                </span>
              ) : null}
              {detail?.badges?.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1 rounded-full bg-orange-light px-3 py-1 text-xs font-bold text-orange-ink"
                >
                  <BadgeCheck aria-hidden className="size-3.5" />
                  {badge}
                </span>
              ))}
            </div>

            <h1 className="mt-4 text-2xl leading-[1.35] font-black text-ink sm:text-3xl">{product.title}</h1>

            {reviews.length ? (
              <div className="mt-2 flex items-center gap-2 text-xs text-muted">
                <Stars value={rating} />
                <span className="font-bold text-ink">{toFa(rating.toFixed(1))}</span>
                <span>({toFa(reviews.length)} نظر)</span>
              </div>
            ) : null}

            <p className="mt-3 text-sm leading-7 text-muted">{product.description}</p>

            <div className="mt-5 flex flex-wrap items-end gap-3">
              <span className="text-2xl font-black text-sage">{formatPrice(product)}</span>
              {discount > 0 ? (
                <>
                  <span className="text-sm text-muted line-through">
                    {formatPrice({ price: product.compareAtPrice, currency: product.currency })}
                  </span>
                  <span className="rounded-full bg-orange-light px-2.5 py-1 text-xs font-black text-orange-ink">
                    {toFa(discount)}٪ کمتر
                  </span>
                </>
              ) : null}
            </div>

            <p className="mt-2 flex items-center gap-1.5 text-xs font-bold">
              {inStock ? (
                <>
                  <Check aria-hidden className="size-4 text-sage" />
                  <span className="text-sage">{PRODUCT_PAGE.inStock}</span>
                  {Number(stock) > 0 && Number(stock) <= 5 ? (
                    <span className="text-orange-ink">· {PRODUCT_PAGE.lowStock}</span>
                  ) : null}
                </>
              ) : (
                <span className="text-destructive">{PRODUCT_PAGE.outOfStock}</span>
              )}
            </p>

            {detail?.highlights?.length ? (
              <ul className="mt-5 grid gap-2 rounded-2xl border border-cream-300 bg-cream-50 p-4">
                {detail.highlights.map((row) => (
                  <li key={row} className="flex items-start gap-2 text-sm leading-6 text-ink">
                    <span aria-hidden className="mt-1 grid size-4 shrink-0 place-items-center rounded-full bg-orange-light text-orange-ink">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {row}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-full border border-cream-300 bg-white px-1">
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  aria-label="کاهش تعداد"
                  className="grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-orange-light"
                >
                  <Minus aria-hidden className="size-4" />
                </button>
                <span className="min-w-8 text-center text-sm font-black text-ink">{toFa(qty)}</span>
                <button
                  type="button"
                  onClick={() => setQty((value) => value + 1)}
                  aria-label="افزایش تعداد"
                  className="grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-orange-light"
                >
                  <Plus aria-hidden className="size-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={!inStock}
                onClick={() => onAdd?.(product, qty)}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-orange px-6 text-sm font-black text-ink shadow-glow transition-colors hover:bg-orange-dark disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none sm:px-8"
              >
                <ShoppingBag aria-hidden className="size-4" />
                {PRODUCT_PAGE.addToCart}
              </button>

              <button
                type="button"
                onClick={share}
                aria-label={PRODUCT_PAGE.share}
                className="grid size-12 place-items-center rounded-full border border-cream-300 bg-white text-ink transition-colors hover:border-orange hover:text-orange-ink"
              >
                <Link2 aria-hidden className="size-5" />
              </button>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { id: "delivery", icon: Truck, title: PRODUCT_PAGE.deliveryTitle, body: PRODUCT_PAGE.deliveryBody },
                { id: "returns", icon: RotateCcw, title: PRODUCT_PAGE.returnsTitle, body: PRODUCT_PAGE.returnsBody },
                { id: "auth", icon: ShieldCheck, title: PRODUCT_PAGE.authenticityTitle, body: PRODUCT_PAGE.authenticityBody },
              ].map((row) => (
                <li key={row.id} className="rounded-2xl border border-cream-300 bg-white p-3">
                  <span className="flex items-center gap-1.5 text-xs font-black text-ink">
                    <row.icon aria-hidden className="size-4 text-orange-ink" />
                    {row.title}
                  </span>
                  <span className="mt-1 block text-[11px] leading-5 text-muted">{row.body}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Details */}
        <section aria-label="جزئیات محصول" className="mt-12">
          <div role="tablist" aria-label="جزئیات محصول" className="flex flex-wrap gap-2">
            {TABS.map((row) => (
              <button
                key={row.id}
                type="button"
                role="tab"
                aria-selected={tab === row.id}
                onClick={() => setTab(row.id)}
                className={cn(
                  "h-11 rounded-full px-5 text-sm font-black transition-colors",
                  tab === row.id
                    ? "bg-sage text-white shadow-soft"
                    : "border border-cream-300 bg-white text-muted hover:border-sage hover:text-ink",
                )}
              >
                {row.label}
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-[2rem] border border-cream-300 bg-cream-50 p-5 sm:p-8">
            {tab === "description" ? (
              <div className="grid gap-6 lg:grid-cols-2">
                <div>
                  <h2 className="text-base font-black text-ink">{PRODUCT_PAGE.highlightsTitle}</h2>
                  <p className="mt-2 text-sm leading-8 text-ink/90">{product.description}</p>
                  {detail?.ingredients ? (
                    <>
                      <h3 className="mt-6 text-base font-black text-ink">{PRODUCT_PAGE.ingredientsTitle}</h3>
                      <p className="mt-2 text-sm leading-8 text-muted">{detail.ingredients}</p>
                    </>
                  ) : null}
                </div>
                <div>
                  <h2 className="text-base font-black text-ink">{PRODUCT_PAGE.usageTitle}</h2>
                  <p className="mt-2 text-sm leading-8 text-ink/90">{detail?.usage || PRODUCT_PAGE.deliveryBody}</p>
                  {detail?.warnings ? (
                    <p className="mt-4 rounded-2xl border border-orange/40 bg-orange-light/60 p-4 text-xs leading-6 text-ink">
                      <b className="mb-1 block text-orange-ink">{PRODUCT_PAGE.warningTitle}</b>
                      {detail.warnings}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : null}

            {tab === "specs" ? (
              detail?.specs?.length ? (
                <dl className="grid gap-2 sm:grid-cols-2">
                  {detail.specs.map((row) => (
                    <div
                      key={row.key}
                      className="flex items-center justify-between gap-4 rounded-xl border border-cream-200 bg-white px-4 py-3 text-sm"
                    >
                      <dt className="text-muted">{row.key}</dt>
                      <dd className="font-bold text-ink">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="text-sm text-muted">مشخصات تفصیلی برای این محصول ثبت نشده است.</p>
              )
            ) : null}

            {tab === "usage" ? (
              <div className="max-w-3xl">
                <h2 className="text-base font-black text-ink">{PRODUCT_PAGE.usageTitle}</h2>
                <p className="mt-2 text-sm leading-8 text-ink/90">{detail?.usage || "—"}</p>
                <h3 className="mt-6 text-base font-black text-ink">{PRODUCT_PAGE.deliveryTitle}</h3>
                <p className="mt-2 text-sm leading-8 text-muted">{PRODUCT_PAGE.deliveryBody}</p>
                <h3 className="mt-6 text-base font-black text-ink">{PRODUCT_PAGE.returnsTitle}</h3>
                <p className="mt-2 text-sm leading-8 text-muted">{PRODUCT_PAGE.returnsBody}</p>
              </div>
            ) : null}

            {tab === "reviews" ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-base font-black text-ink">
                    {PRODUCT_PAGE.tabs.reviews}{" "}
                    <span className="text-xs font-bold text-muted">
                      {PRODUCT_PAGE.reviewedBy.replace("{count}", toFa(reviews.length))}
                    </span>
                  </h2>
                  {reviews.length ? (
                    <span className="flex items-center gap-2 text-sm">
                      <Stars value={rating} />
                      <b className="text-ink">{toFa(rating.toFixed(1))}</b>
                    </span>
                  ) : null}
                </div>

                {reviews.length ? (
                  <ul className="mt-4 grid gap-3">
                    {reviews.map((row) => (
                      <li key={row.id} className="rounded-2xl border border-cream-300 bg-white p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-black text-ink">{row.name}</span>
                          <span className="flex items-center gap-2 text-xs text-muted">
                            <Stars value={row.rating} />
                            {row.date}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-7 text-muted">{row.text}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-muted">{PRODUCT_PAGE.noReviews}</p>
                )}
              </div>
            ) : null}
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="product-faq" className="mt-10">
          <h2 id="product-faq" className="text-xl font-black text-ink">
            {PRODUCT_PAGE.faqTitle}
          </h2>
          <div className="mt-4 grid gap-3">
            {faq.map((row) => (
              <details key={row.question} className="group rounded-2xl border border-cream-300 bg-cream-50 p-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-black text-ink marker:hidden">
                  {row.question}
                  <span
                    aria-hidden
                    className="grid size-6 shrink-0 place-items-center rounded-full bg-orange-light text-orange-ink transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted">{row.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Related */}
        {related.length ? (
          <section aria-label={PRODUCT_PAGE.relatedTitle} className="mt-14">
            <SectionHeading title={PRODUCT_PAGE.relatedTitle} subtitle="محصولاتی که مشتریان همراه این کالا دیده‌اند." />
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((row) => (
                <ProductCard
                  key={row.id}
                  product={row}
                  wished={wishlist ? wishlist.has(row.id) : false}
                  onToggleWishlist={(id) => wishlist?.toggle(id)}
                  onQuickView={onQuickView}
                  onAdd={onAdd}
                  href={ROUTES.product(row.id)}
                />
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <Link
                to={shopHref(product)}
                className="inline-flex items-center gap-2 rounded-full border border-cream-300 bg-white px-6 py-3 text-sm font-bold text-ink transition-colors hover:border-orange hover:text-orange-ink"
              >
                <Clock aria-hidden className="size-4" />
                {PRODUCT_PAGE.backToShop}
                <ChevronLeft aria-hidden className="size-4" />
              </Link>
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}

export default ProductPage;
