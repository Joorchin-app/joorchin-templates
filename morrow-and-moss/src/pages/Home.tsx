import { ArrowRight, Heart, PackageCheck, Sparkles } from "lucide-react";
import { Link } from "@/lib/router";
import { collections, products } from "@/lib/catalog";
import { ProductCard } from "@/components/storefront";
import { useLanguage, usePageTitle } from "@/components/language-provider";

export function HomePage() {
  const { t, number, price } = useLanguage();
  usePageTitle(t("heroEyebrow"));
  const collectionCopy = [
    { title: t("ceramics"), subtitle: t("ceramicsSubtitle") },
    { title: t("textiles"), subtitle: t("textilesSubtitle") },
    { title: t("littleDetails"), subtitle: t("livingSubtitle") },
  ];
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-copy-inner">
            <span className="eyebrow hero-eyebrow">
              <span className="eyebrow-line" />
              {t("heroEyebrow")}
            </span>
            <h1>
              {t("heroTitle")}
              <br />
              {t("heroTitleEnd")} <em>{t("heroEmphasis")}</em>
            </h1>
            <p>{t("heroDescription")}</p>
            <Link className="button button-dark hero-button" href="/shop">
              {t("exploreCollection")} <ArrowRight size={17} strokeWidth={1.7} />
            </Link>
            <span className="hero-footnote">{t("heroFootnote")}</span>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.pexels.com/photos/6952331/pexels-photo-6952331.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt={t("heroAlt")}
          />
          <div className="hero-image-label">
            <span>
              {number(1, { minimumIntegerDigits: 2 })} /{" "}
              {number(3, { minimumIntegerDigits: 2 })}
            </span>
            <span>{t("everydayEdit")}</span>
          </div>
        </div>
      </section>

      <div className="benefits-bar">
        <div className="container-wide benefits-inner">
          <div>
            <PackageCheck size={20} strokeWidth={1.35} />
            <span>{t("freeShippingShort", { amount: price(150) })}</span>
          </div>
          <span className="benefit-separator" />
          <div>
            <Heart size={20} strokeWidth={1.35} />
            <span>{t("madeWithIntention")}</span>
          </div>
          <span className="benefit-separator" />
          <div>
            <Sparkles size={20} strokeWidth={1.35} />
            <span>{t("everydaySpecial")}</span>
          </div>
        </div>
      </div>

      <section className="collections-section section-space container-wide">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("curated")}</p>
            <h2>
              {t("exploreCollections")}
              <span className="period">.</span>
            </h2>
          </div>
          <Link className="text-link" href="/shop">
            {t("shopCollections")} <ArrowRight size={18} strokeWidth={1.5} />
          </Link>
        </div>
        <div className="collection-grid">
          {collections.map((collection, index) => (
            <Link
              className="collection-card"
              href={collection.href}
              key={collection.title}
            >
              <div className="collection-image">
                <img src={collection.image} alt={collectionCopy[index].title} loading="lazy" />
              </div>
              <div className="collection-content">
                <div>
                  <span className="collection-number">
                    {number(index + 1, { minimumIntegerDigits: 2 })} / {t("collection")}
                  </span>
                  <h3>{collectionCopy[index].title}</h3>
                  <p>{collectionCopy[index].subtitle}</p>
                </div>
                <span className="circle-arrow">
                  <ArrowRight size={20} strokeWidth={1.5} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bestsellers-section section-space">
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t("lovedPieces")}</p>
              <h2>
                {t("favorites")}
                <span className="period">.</span>
              </h2>
            </div>
            <Link className="text-link" href="/shop">
              {t("shopPieces")} <ArrowRight size={18} strokeWidth={1.5} />
            </Link>
          </div>
          <div className="product-grid home-products">
            {products
              .filter((product) => product.featured)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>
      </section>

      <section className="story-section" id="our-story">
        <div className="story-image">
          <img
            src="https://images.pexels.com/photos/14341974/pexels-photo-14341974.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt={t("storyAlt")}
            loading="lazy"
          />
          <span className="story-image-tag">{t("goodThingsTakeTime")}</span>
        </div>
        <div className="story-copy">
          <div className="story-copy-inner">
            <p className="eyebrow">{t("noteFromUs")}</p>
            <h2>
              {t("storyTitle")}
              <br />
              {t("storyTitleEnd")} <em>{t("storyEmphasis")}</em>
            </h2>
            <p>{t("storyBody")}</p>
            <p>{t("storyBodyEnd")}</p>
            <Link href="/shop" className="text-link story-link">
              {t("discoverPieces")} <ArrowRight size={19} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bottom-quote">
        <span className="eyebrow">{t("reminder")}</span>
        <p>
          {t("quote")} <em>{t("quoteEmphasis")}</em>
        </p>
        <Link href="/shop" className="button button-outline">
          {t("exploreShop")} <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}
