/**
 * tazeh market — product detail dialog (wide).
 *
 * Shows the full product: image, bilingual title/description, origin, weight,
 * server price, and an add-to-cart action. Reads server values for money and
 * availability; bilingual display metadata from catalog.js.
 */

import { useLanguage } from "./LanguageContext";
import { useCart } from "@/lib/cart-context";
import { image } from "@/lib/images";
import { formatPrice } from "@/lib/money";
import { Close, Plus, Truck, Leaf, Shield, Check } from "@/lib/icons";
import { productMeta, categoryLabel } from "@/lib/catalog";

export default function ProductDialog({ product, open, onClose }) {
  const { L } = useLanguage();
  const { add, mutating } = useCart();

  if (!open || !product) return null;

  const meta = productMeta[product.slug] || productMeta[product._id];
  const title = L(meta?.nameEn || product.title || "", meta?.nameFa || product.title || "");
  const description = L(
    meta?.descriptionEn || product.description || "",
    meta?.descriptionFa || product.description || "",
  );
  const origin = L(meta?.originEn || "", meta?.originFa || "");
  const weight = L(meta?.weight || "", meta?.weightFa || "");
  const category = meta?.category || "all";
  const inStock = typeof product.stock === "number" ? product.stock > 0 : true;
  const productImage =
    product.images && product.images.length ? product.images[0] : image(meta?.imageKey || "sample");

  async function handleAdd() {
    try {
      await add(product._id, 1);
      onClose?.();
    } catch {
      /* cart-provider surfaces the error */
    }
  }

  return (
    <div className="tazeh-drawer-overlay" onClick={onClose} aria-hidden="true">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "fixed",
          inset: "50% 50% auto auto",
          transform: "translate(50%, -50%)",
          width: "min(92vw, 56rem)",
          maxHeight: "88vh",
          overflowY: "auto",
          background: "var(--color-surface)",
          borderRadius: "1.25rem",
          boxShadow: "var(--shadow-lg, 0 16px 40px rgb(0 0 0 / 0.12))",
          zIndex: 51,
          animation: "overlay-in 200ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div className="tazeh-drawer-head">
          <h2 className="tazeh-dialog-title">{title}</h2>
          <button type="button" className="tazeh-icon-btn" onClick={onClose} aria-label={L("Close", "بستن")}>
            <Close size={20} />
          </button>
        </div>
        <div style={{ padding: "0 1.5rem 1.5rem" }}>
          <img
            src={productImage}
            alt={title}
            style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", borderRadius: "1rem", marginBottom: "1.25rem" }}
          />
          <div className="tazeh-dialog-body">
            <span className="tazeh-card-cat">{L(categoryLabel(category, "en"), categoryLabel(category, "fa"))}</span>
            <p style={{ color: "var(--color-muted, var(--color-ink))", lineHeight: 1.7, margin: 0 }}>{description}</p>

            <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", margin: "1rem 0" }}>
              {origin ? (
                <span className="tazeh-card-meta" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                  <Leaf size={16} /> {origin}
                </span>
              ) : null}
              {weight ? (
                <span className="tazeh-card-meta" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                  <Truck size={16} /> {weight}
                </span>
              ) : null}
              <span className="tazeh-card-meta" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                <Shield size={16} /> {L("Chilled at 0–4°C", "خنک‌سازی در ۰–۴ درجه سانتی‌گراد")}
              </span>
            </div>

            <div className="tazeh-card-foot" style={{ marginTop: "0.5rem" }}>
              <span className="tazeh-price" style={{ fontSize: "1.5rem" }}>{formatPrice(product)}</span>
              <button
                type="button"
                className="tazeh-btn tazeh-btn-primary"
                onClick={handleAdd}
                disabled={!inStock || mutating}
              >
                <Plus size={18} /> {L("Add to bag", "افزودن به سبد")}
              </button>
            </div>
            {inStock ? (
              <p className="tazeh-form-note" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                <Check size={14} /> {L("In stock — same-day delivery", "در انبار — تحویل امروز")}
              </p>
            ) : (
              <p className="tazeh-form-note">{L("Currently out of stock.", "فعلاً از انبار به پایان رسیده است.")}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
