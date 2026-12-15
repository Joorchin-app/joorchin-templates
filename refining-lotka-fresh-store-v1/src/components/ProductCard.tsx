import Link from "next/link";
import type { Category, Product } from "@/lib/types";
import { faInt, faNum, stars } from "@/lib/format";
import { AddButton } from "@/components/AddButton";

interface Props {
  product: Product;
  category?: Category;
  priority?: boolean;
}

export function ProductCard({ product, category, priority = false }: Props) {
  const hue = category?.hue ?? "#4c7a7a";
  const out = product.stock <= 0;

  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative block overflow-hidden rounded-xl bg-ice-deep"
        aria-label={product.name}
      >
        <div className="aspect-[4/5] w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>

        <span
          className="absolute right-3 top-3 rounded-full px-2.5 py-1 text-[0.7rem] font-bold text-white shadow-sm"
          style={{ backgroundColor: hue }}
        >
          {category?.name ?? "لوتکا"}
        </span>

        {product.featured && !out ? (
          <span className="absolute left-3 top-3 rounded-full bg-ice/95 px-2.5 py-1 text-[0.7rem] font-bold text-deep">
            انتخاب لوتکا
          </span>
        ) : null}

        {out ? (
          <span className="absolute inset-x-0 bottom-0 bg-ink/80 px-3 py-1.5 text-center text-[0.75rem] font-bold text-ice">
            تمام شد
          </span>
        ) : null}
      </Link>

      <div className="mt-3 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-[1rem] font-bold leading-snug">
            <Link href={`/products/${product.slug}`} className="transition hover:text-deep">
              {product.name}
            </Link>
          </h3>
          {product.reviewCount > 0 ? (
            <span
              className="num shrink-0 rounded-full bg-ice-deep px-2 py-0.5 text-[0.7rem] text-deep"
              title={`از ۵ ${stars(product.rating)} از ${faNum(product.reviewCount)} نظر`}
            >
              ★ {stars(product.rating)}
            </span>
          ) : null}
        </div>

        <p className="mt-1 line-clamp-2 text-[0.82rem] leading-relaxed text-ink-soft">
          {product.origin ? `${product.origin} · ` : ""}
          {product.description}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <p className="leading-none">
            <span className="num font-heading text-[1.15rem] font-bold text-deep">
              {faInt(product.priceToman)}
            </span>
            <span className="mr-1 text-[0.72rem] text-ink-soft">
              تومان / {product.unit}
            </span>
          </p>
          <AddButton product={product} category={category} disabled={out} />
        </div>
      </div>
    </article>
  );
}
