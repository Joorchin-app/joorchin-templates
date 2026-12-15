import { Link } from "react-router-dom";
import { ArrowLeft, Gem, PackageOpen, MessageCircle } from "lucide-react";
import { useProducts, useProductSearch } from "@/api/plugins/ecommerce";
import { image } from "@/lib/images";
import Chrome, { online, outward, Status } from "./Chrome";
import { ProductGrid } from "./Store";
import { Newsletter } from "./Forms";

const edits = [
  ["ara-rings", "انگشتر", "RINGS", "rings"],
  ["ara-necklaces", "گردنبند", "NECKLACES", "necklaces"],
  ["ara-earrings", "گوشواره", "EARRINGS", "earrings"],
];
export default function Shop() {
  const latest = useProducts(
    { limit: 4, sort: "-created_at" },
    { enabled: online },
  );
  const featured = useProductSearch(
    { tags: "featured", limit: 4 },
    { enabled: online },
  );
  return (
    <Chrome>
      <section className="ara-hero">
        <img
          src={image("ara-hero", { width: 1600, format: "webp" })}
          alt=""
          width="1600"
          height="656"
          fetchPriority="high"
        />
        <div className="ara-shell ara-hero-content">
          <div>
            <p className="ara-kicker" lang="en">
              THE ART OF ADORNMENT <span />
            </p>
            <h1>
              درخششِ آرام،
              <br />
              زیباییِ ماندگار
            </h1>
            <p>زیورهایی برای لحظه‌هایی که می‌خواهید به یاد بمانند.</p>
            <Link className="ara-button light" to="/products">
              کشف زیورآلات {outward}
            </Link>
          </div>
          <span className="ara-edition" lang="en" dir="ltr">
            01 / THE SIGNATURE EDIT
          </span>
        </div>
      </section>
      <section className="ara-shell ara-section" aria-labelledby="edits">
        <div className="ara-section-heading">
          <div>
            <p className="ara-kicker" lang="en">
              THE JEWELRY EDIT
            </p>
            <h2 id="edits">دنیای زیورآلات آرا</h2>
          </div>
          <Link className="ara-text-link" to="/collections">
            مشاهدهٔ مجموعه‌ها {outward}
          </Link>
        </div>
        <div className="ara-edits">
          {edits.map(([key, title, english, slug], index) => (
            <Link key={key} to={`/categories/${slug}`} className="ara-edit">
              <div className="ara-edit-image">
                <img
                  src={image(key, { width: 800, format: "webp" })}
                  width="928"
                  height="1152"
                  alt=""
                  loading="lazy"
                />
                <span className="ara-edit-index" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <div className="ara-edit-label">
                <div>
                  <h3>{title}</h3>
                  <span lang="en">{english}</span>
                </div>
                <ArrowLeft size={21} aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="ara-editorial">
        <div className="ara-shell ara-editorial-grid">
          <img
            src={image("ara-necklaces", { width: 800, format: "webp" })}
            width="928"
            height="1152"
            alt="گردنبندی روی سنگ تیره، تصویر کارزار آرا"
            loading="lazy"
          />
          <div>
            <p className="ara-kicker" lang="en">
              THE HOUSE OF ĀRĀ
            </p>
            <h2>زیبایی در جزئیات است.</h2>
            <p>
              آرا دربارهٔ انتخاب‌های شخصی است: قطعه‌ای که هر روز به آن
              برمی‌گردید، یا هدیه‌ای که داستان یک لحظه را با خود نگه می‌دارد.
            </p>
            <Link className="ara-text-link" to="/about">
              داستان آرا {outward}
            </Link>
          </div>
        </div>
      </section>
      {online && (
        <section className="ara-shell ara-section">
          <div className="ara-section-heading">
            <div>
              <p className="ara-kicker" lang="en">
                JUST IN
              </p>
              <h2>تازه‌های آرا</h2>
            </div>
            <Link className="ara-text-link" to="/products">
              همهٔ زیورآلات {outward}
            </Link>
          </div>
          <Status query={latest}>
            {latest.data?.length ? <ProductGrid rows={latest.data} /> : null}
          </Status>
        </section>
      )}
      {online && featured.data?.length > 0 && (
        <section className="ara-shell ara-section">
          <div className="ara-section-heading">
            <div>
              <p className="ara-kicker" lang="en">
                THE SIGNATURE EDIT
              </p>
              <h2>منتخب آرا</h2>
            </div>
          </div>
          <ProductGrid rows={featured.data} />
        </section>
      )}
      <section className="ara-shell ara-services" aria-label="راهنمای مشتریان">
        <Link to="/guide/care">
          <Gem aria-hidden="true" />
          راهنمای نگهداری
        </Link>
        <Link to="/guide/shipping">
          <PackageOpen aria-hidden="true" />
          راهنمای ارسال
        </Link>
        <Link to="/contact">
          <MessageCircle aria-hidden="true" />
          گفت‌وگو با آرا
        </Link>
      </section>
      <Newsletter />
    </Chrome>
  );
}
