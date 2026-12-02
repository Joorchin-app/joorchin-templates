import { PRINTS } from "@/data/artworks";
import { handleImageError, resolveImageKey } from "./artUtils";

function requestPrint(print) {
  const event = new CustomEvent("monograph:prefill-booking", {
    detail: {
      type: "استعلام خرید نسخه محدود",
      message: `استعلام خرید اثر «${print.title}» (${print.frame}) — ${print.edition} — ${print.size} — ${print.price} ${print.currency}`,
    },
  });
  window.dispatchEvent(event);
  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function PrintsWall() {
  return (
    <section id="prints" className="atelier-section">
      <div className="atelier-container">
        <div className="prints-head">
          <span className="section-kicker">05 — LIMITED EDITION FINE ART PRINTS</span>
          <h2 className="section-title" style={{ marginTop: "0.9rem" }}>
            نسخه‌های <strong>محدود</strong> چاپی
          </h2>
          <p style={{ maxWidth: "50ch", marginTop: "1.2rem", fontSize: 13.5, lineHeight: 2.1, color: "var(--text-muted)" }}>
            هر اثر در تیراژ حداکثر ۱۰ نسخه روی کاغذهای آرشیوی Hahnemühle چاپ،
            با دست امضا و همراه شناسنامه اصالت و شماره نسخه عرضه می‌شود.
          </p>
        </div>

        <div className="prints-grid">
          {PRINTS.map((print) => (
            <article key={print.id} className="print-card">
              <div className="print-image-wrap">
                <img src={resolveImageKey(print.imageKey)} alt={print.title} loading="lazy" onError={handleImageError} />
                <span className="print-edition">{print.edition}</span>
                <span className="print-frame-id">FRAME {print.frame}</span>
              </div>
              <h3 className="print-title">{print.title}</h3>
              <div className="print-en">{print.en}</div>
              <div className="print-specs">
                <div className="spec-row">
                  <span className="spec-key">ابعاد</span>
                  <span className="spec-val">{print.size}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">کاغذ</span>
                  <span className="spec-val">{print.paper}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">سال تولید</span>
                  <span className="spec-val">{print.year}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">گواهی</span>
                  <span className="spec-val">SIGNED + COA</span>
                </div>
              </div>
              <div className="print-price">
                <span className="price-label">قیمت نسخه موجود</span>
                <span className="price-value">
                  {print.price}
                  <small>{print.currency}</small>
                </span>
              </div>
              <div className="print-actions">
                <button type="button" className="btn-solid" onClick={() => requestPrint(print)}>
                  استعلام خرید اثر <span aria-hidden="true">←</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="prints-footnote">
          ALL PRICES IN IRR · SHIPPING INSURED WORLDWIDE · EDITIONS NEVER REPRINTED
          <br />
          هر نسخه همراه با شناسنامه دوزبانه، شماره حک‌شده و جعبه حمل موزه‌ای تحویل می‌شود.
        </p>
      </div>
    </section>
  );
}
