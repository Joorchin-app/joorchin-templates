/**
 * tazeh market — shop section.
 *
 * Fetches products from the Joorchin ecommerce plugin via `useProducts`, then
 * filters/sorts the merged display list client-side. Tabs map to tazeh
 * categories (fish/chicken/meat), search filters by bilingual title, and sort
 * orders by price or name. Money and availability remain server-owned.
 */

import { useMemo, useState } from "react";
import { useLanguage } from "./LanguageContext";
import { useProducts } from "@/api/plugins/ecommerce";
import ProductCard from "./ProductCard";
import { Search, ChevronDown } from "@/lib/icons";
import { categoryTabs, productMeta } from "@/lib/catalog";

const SORT_LABELS = {
  featured: { en: "Featured", fa: "برتر" },
  priceAsc: { en: "Price: low to high", fa: "قیمت: کم به زیاد" },
  priceDesc: { en: "Price: high to low", fa: "قیمت: زیاد به کم" },
  nameAsc: { en: "Name: A–Z", fa: "نام: الف تا ي" },
};

/** Resolve the tazeh display metadata for a server product row. */
function metaOf(p) {
  return productMeta[p.slug] || productMeta[p._id] || null;
}

export default function Shop({ onOpenProduct }) {
  const { L } = useLanguage();
  const { data: products, isLoading, isError } = useProducts({ limit: 50 });
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  const merged = useMemo(() => (products || []).map((p) => ({ ...p })), [products]);

  const filtered = useMemo(() => {
    let list = merged;
    if (tab !== "all") {
      list = list.filter((p) => metaOf(p)?.category === tab);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((p) => {
        const meta = metaOf(p);
        const hay = `${meta?.nameEn || p.title || ""} ${meta?.nameFa || ""} ${p.title || ""}`.toLowerCase();
        return hay.includes(q);
      });
    }
    const sorted = [...list];
    if (sort === "priceAsc") sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
    else if (sort === "priceDesc") sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
    else if (sort === "nameAsc") {
      sorted.sort((a, b) => {
        const ta = (metaOf(a)?.nameEn || a.title || "").toLowerCase();
        const tb = (metaOf(b)?.nameEn || b.title || "").toLowerCase();
        return ta.localeCompare(tb);
      });
    } else {
      const order = new Map(merged.map((p, i) => [p._id, i]));
      sorted.sort((a, b) => {
        const fa = metaOf(a)?.featured ? 0 : 1;
        const fb = metaOf(b)?.featured ? 0 : 1;
        if (fa !== fb) return fa - fb;
        return (order.get(a._id) ?? 0) - (order.get(b._id) ?? 0);
      });
    }
    return sorted;
  }, [merged, tab, query, sort]);

  return (
    <section id="shop" className="tazeh-section tazeh-shop">
      <div className="tazeh-container">
        <div className="tazeh-section-head">
          <span className="tazeh-eyebrow">{L("Fresh from the counter", "تازه از پیشخوان")}</span>
          <h2>{L("Shop fresh, shop chilled", "خرید تازه، خرید خنک")}</h2>
          <p>{L("Hand-picked fish, chicken and meat — delivered chilled the same day.", "ماهی، مرغ و گوشت دست‌چین‌شده؛ همان روز خنک تحویل می‌شود.")}</p>
        </div>

        <div className="tazeh-tabs">
          {categoryTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              className="tazeh-tab"
              data-active={tab === t.id ? "true" : "false"}
              onClick={() => setTab(t.id)}
            >
              {L(t.labelEn, t.labelFa)}
            </button>
          ))}
        </div>

        <div className="tazeh-toolbar-row">
          <div className="tazeh-search">
            <Search size={18} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={L("Search products…", "جستجوی محصول…")}
              aria-label={L("Search products", "جستجوی محصولات")}
            />
          </div>
          <label style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.85rem", color: "var(--color-muted, var(--color-ink))" }}>
            {L("Sort", "مرتب‌سازی")}
            <span style={{ position: "relative", display: "inline-flex" }}>
              <select
                className="tazeh-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                style={{ appearance: "none", paddingInlineEnd: "2.25rem" }}
                aria-label={L("Sort products", "مرتب‌سازی محصولات")}
              >
                {Object.entries(SORT_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>{L(label.en, label.fa)}</option>
                ))}
              </select>
              <ChevronDown size={16} style={{ position: "absolute", insetInlineEnd: "0.6rem", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "var(--color-muted, var(--color-ink))" }} />
            </span>
          </label>
        </div>

        {isLoading ? (
          <div className="tazeh-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="tazeh-card">
                <div className="tazeh-card-media tazeh-skeleton" />
                <div className="tazeh-card-body">
                  <div className="tazeh-skeleton" style={{ height: "1rem", width: "60%" }} />
                  <div className="tazeh-skeleton" style={{ height: "0.9rem", width: "100%" }} />
                  <div className="tazeh-skeleton" style={{ height: "0.9rem", width: "80%" }} />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="tazeh-empty">
            <p>{L("Products could not be loaded. Please try again.", "محصولات بارگذاری نشد. لطفاً دوباره تلاش کنید.")}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="tazeh-empty">
            <p>{L("No products match your search.", "هيچ محصولی با جستجوی شما مطابقت ندارد.")}</p>
          </div>
        ) : (
          <div className="tazeh-grid">
            {filtered.map((p) => (
              <ProductCard key={p._id} product={p} onOpen={onOpenProduct} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
