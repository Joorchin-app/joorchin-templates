import { photo } from "@/lib/images";
import { Link } from "react-router-dom";
import AddToCart from "./AddToCart";
import { faThousands, stockLabel } from "@/lib/format";
import type { ProductRow } from "@/lib/content";

/**
 * Product card on ruled paper with a die-cut hanging price tag — the motif
 * that carries the whole storefront.
 */
export default function ProductCard({
  product,
  currency = "تومان",
  priority = false,
}: {
  product: ProductRow;
  currency?: string;
  priority?: boolean;
}) {
  const out = product.stock <= 0;
  return (
    <article className="group relative flex flex-col border border-kraft-line bg-paper transition-shadow duration-300 hover:shadow-lift">
      <Link
        to={`/products/${product.id}`}
        className="relative block aspect-[3/2] overflow-hidden bg-kraft-deep"
      >
        <img
          src={photo(product.image || "lotka:counter")}
          alt={product.name}
          width={411}
          height={398}
          sizes="(min-width: 1280px) 33vw, (min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
            out ? "grayscale-[0.7] opacity-70" : ""
          }`}
        />
        <span className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/45 to-transparent" />
        {product.featured && (
          <span className="stamp absolute right-3 top-3 !bg-persimmon !text-white">
            انتخاب پیشخوان
          </span>
        )}
        {out && (
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-6 border-2 border-pine bg-kraft px-4 py-1.5 text-sm font-black text-pine">
            ناموجود
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="eyebrow text-ink-faint">{product.origin}</span>
          <span className="num text-[0.7rem] tracking-widest text-sage">
            {String(product.rating / 10).replace(".", "٫")}
          </span>
        </div>

        <h3 className="mt-2 font-display text-lg leading-7 text-pine">
          <Link to={`/products/${product.id}`} className="hover:text-persimmon-deep">
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-[0.86rem] leading-6 text-ink-soft">
          {product.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-full border border-kraft-line px-2 py-0.5 text-[0.68rem] text-ink-faint"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-4">
          <div className="hairline mb-3" />
          <div className="flex items-end justify-between gap-3">
            <div>
              <div className="price-tag">
                <span className="num text-lg font-black text-pine">
                  {faThousands(product.price)}
                </span>
                <span className="text-[0.68rem] font-bold text-ink-faint">
                  {currency}
                </span>
              </div>
              <p className="mt-2 text-[0.7rem] text-ink-faint">
                به ازای هر {product.unit} · {stockLabel(product.unit, product.stock)}
              </p>
            </div>
            <AddToCart
              id={product.id}
              name={product.name}
              price={product.price}
              unit={product.unit}
              image={product.image}
              max={product.stock}
              compact
            />
          </div>
        </div>
      </div>
    </article>
  );
}
