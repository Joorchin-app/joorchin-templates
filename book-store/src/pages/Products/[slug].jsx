import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { image } from "@/lib/images";
import { Button } from "@/components/ui/button";
import Chrome, { useLanguage } from "@/site/Chrome";
import { text, words, money, number, displayDate } from "@/site/shared";
import config from "@/site/config.json";
import { APP_ID } from "@/api/joorchin";
import { getProduct, listProducts, addToCart } from "@/api/plugins/ecommerce";
import { useEntityList } from "@/api/hooks";

export default function ProductDetail() {
  const params = useParams();
  const navigate = useNavigate();
  const [lang, setLang] = useLanguage();
  const t = words[lang];
  const [quantity, setQuantity] = useState(1);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");

  // Fetch live product data if configured
  const [liveProduct, setLiveProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const configured = Boolean(APP_ID?.trim());
  const demoCard = config.cards.find((c) => c.id === params.slug);
  const isLive = configured && !demoCard;

  // Fetch live product from Joorchin
  useState(() => {
    if (isLive) {
      setLoading(true);
      getProduct(params.slug)
        .then((product) => {
          if (product) {
            setLiveProduct(product);
            // Fetch related products from same category
            listProducts({
              filter: { category: product.category },
              limit: 4,
            }).then((products) => {
              const related = products.filter(
                (p) => p._id !== params.slug && p.category === product.category
              );
              setRelatedProducts(Array.from(related).slice(0, 3));
            });
          }
        })
        .catch(() => {
          setStatus("error");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [isLive, params.slug]);

  const book = isLive ? liveProduct : demoCard;

  if (!book && !loading) {
    return (
      <Chrome lang={lang} setLang={setLang}>
        <main id="main" style={{ padding: "60px 24px", textAlign: "center" }}>
          <p style={{ color: "var(--ink-muted)", fontSize: "1.125rem" }}>
            {t.notFound}
          </p>
          <Link
            to="/products"
            style={{
              display: "inline-block",
              marginTop: "16px",
              color: "var(--accent)",
              fontWeight: "500",
              textDecoration: "none",
            }}
          >
            {t.backToCatalog}
          </Link>
        </main>
      </Chrome>
    );
  }

  const title = isLive
    ? (typeof book.name === "string" ? book.name : book.title)
    : text(demoCard.title, lang);
  const author = isLive
    ? book.author || ""
    : text(demoCard.author, lang);
  const description = isLive
    ? book.description || ""
    : text(demoCard.body, lang);
  const category = isLive
    ? book.category || ""
    : text(demoCard.category, lang);
  const price = isLive
    ? (book.priceInCents ? book.priceInCents / 100 : (book.price || 0))
    : demoCard.price;
  const coverColor = demoCard?.coverColor || "#166534";
  const rating = demoCard?.rating || 4.0;
  const genre = demoCard?.genre || "fiction";

  const relatedDemoBooks = config.cards
    .filter((c) => c.id !== (demoCard?.id))
    .filter((c) => c.genre === genre)
    .slice(0, 3);

  return (
    <Chrome lang={lang} setLang={setLang}>
      <main id="main">
        {/* Back link */}
        <div
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid var(--line)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <Link
            to="/products"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "var(--ink-muted)",
              fontSize: "0.9rem",
              fontWeight: "500",
              textDecoration: "none",
              transition: "color var(--transition-fast)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--ink-muted)";
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            {t.back} {t.catalog}
          </Link>
          {!isLive && (
            <span
              style={{
                fontSize: "0.8rem",
                color: "var(--ink-light)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              {t.demo}
            </span>
          )}
        </div>

        {/* Book Detail Grid */}
        <div
          className="section-container"
          style={{
            padding: "32px 24px",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "400px 1fr",
              gap: "48px",
              alignItems: "start",
            }}
          >
            {/* Book Cover / Image */}
            <div
              style={{
                position: "sticky",
                top: "100px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div
                style={{
                  aspectRatio: "3 / 4",
                  borderRadius: "var(--radius-xl)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-elevated)",
                  background: coverColor,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    padding: "32px",
                    background:
                      "linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.5) 100%)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.75rem",
                      fontWeight: "600",
                      color: "white",
                      lineHeight: "1.3",
                      textShadow: "0 2px 12px rgba(0,0,0,0.4)",
                      padding: "4px",
                    }}
                    dir={lang === "fa" ? "rtl" : "ltr"}
                  >
                    {title}
                  </div>
                  {author && (
                    <div
                      style={{
                        fontSize: "1rem",
                        color: "rgba(255,255,255,0.9)",
                        marginTop: "12px",
                        fontStyle: "italic",
                        padding: "4px",
                      }}
                    >
                      {lang === "fa" ? `by ${author}` : `by ${author}`}
                    </div>
                  )}
                </div>
                {/* Decorative corner accents */}
                <div
                  style={{
                    position: "absolute",
                    top: "16px",
                    left: "16px",
                    right: "16px",
                    height: "3px",
                    background: "rgba(255,255,255,0.3)",
                    borderRadius: "2px",
                  }}
                />
              </div>

              {/* Rating */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 16px",
                  background: "var(--paper-alt)",
                  borderRadius: "var(--radius-lg)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "2px",
                    color: "#fbbf24",
                    fontSize: "0.9rem",
                  }}
                >
                  {"★".repeat(Math.round(rating))}
                  {"★".repeat(5 - Math.round(rating))}
                </div>
                <span style={{ fontSize: "0.9rem", color: "var(--ink-muted)" }}>
                  {rating.toFixed(1)} / 5.0
                </span>
              </div>
            </div>

            {/* Book Info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {/* Category badge */}
              <div>
                <span
                  style={{
                    display: "inline-block",
                    padding: "6px 14px",
                    background: "color-mix(in srgb, var(--accent) 10%, transparent)",
                    color: "var(--accent)",
                    borderRadius: "var(--radius-pill)",
                    fontSize: "0.75rem",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  {category}
                </span>
              </div>

              {/* Title */}
              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2rem, 5vw, 3rem)",
                  fontWeight: "600",
                  lineHeight: "1.15",
                  letterSpacing: "-0.025em",
                  color: "var(--ink)",
                  margin: "8px 0",
                }}
                dir={lang === "fa" ? "rtl" : "ltr"}
              >
                {title}
              </h1>

              {/* Author */}
              <p
                style={{
                  fontSize: "1.125rem",
                  color: "var(--ink-muted)",
                  fontStyle: "italic",
                  margin: "4px 0 16px",
                }}
              >
                {lang === "fa" ? `نویسنده: ${author}` : `by ${author}`}
              </p>

              {/* Price */}
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "12px",
                  padding: "20px 0",
                  borderTop: "1px solid var(--line)",
                  borderBottom: "1px solid var(--line)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "2.5rem",
                    fontWeight: "600",
                    color: "var(--accent)",
                    lineHeight: "1",
                  }}
                >
                  {money(price, lang)}
                </span>
                {demoCard?.price && price > 0 && (
                  <span
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--ink-light)",
                      textDecoration: "line-through",
                    }}
                  >
                    {money(price * 1.3, lang)}
                  </span>
                )}
              </div>

              {/* Description */}
              <div
                style={{
                  fontSize: "1.05rem",
                  lineHeight: "1.8",
                  color: "var(--ink)",
                  padding: "20px",
                  background: "var(--paper-alt)",
                  borderRadius: "var(--radius-lg)",
                  borderLeft: "3px solid var(--accent)",
                }}
              >
                {description}
              </div>

              {/* Specifications */}
              <dl
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px 24px",
                  padding: "20px",
                  background: "var(--paper)",
                  borderRadius: "var(--radius-lg)",
                  border: "1px solid var(--line)",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto",
                    gap: "8px",
                    alignItems: "baseline",
                  }}
                >
                  <dt
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--ink-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      fontWeight: "600",
                    }}
                  >
                    {t.author}
                  </dt>
                  <dd
                    style={{
                      fontSize: "0.95rem",
                      color: "var(--ink)",
                      fontWeight: "500",
                    }}
                  >
                    {author}
                  </dd>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto",
                    gap: "8px",
                    alignItems: "baseline",
                  }}
                >
                  <dt
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--ink-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      fontWeight: "600",
                    }}
                  >
                    {t.category}
                  </dt>
                  <dd
                    style={{
                      fontSize: "0.95rem",
                      color: "var(--ink)",
                      fontWeight: "500",
                    }}
                  >
                    {category}
                  </dd>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto",
                    gap: "8px",
                    alignItems: "baseline",
                  }}
                >
                  <dt
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--ink-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      fontWeight: "600",
                    }}
                  >
                    Format
                  </dt>
                  <dd
                    style={{
                      fontSize: "0.95rem",
                      color: "var(--ink)",
                      fontWeight: "500",
                    }}
                  >
                    Paperback
                  </dd>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto",
                    gap: "8px",
                    alignItems: "baseline",
                  }}
                >
                  <dt
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--ink-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      fontWeight: "600",
                    }}
                  >
                    Pages
                  </dt>
                  <dd
                    style={{
                      fontSize: "0.95rem",
                      color: "var(--ink)",
                      fontWeight: "500",
                    }}
                  >
                    {demoCard?.id === "atlas" ? "288" :
                      demoCard?.id === "garden" ? "312" :
                      demoCard?.id === "journal" ? "192" :
                      demoCard?.id === "horizons" ? "356" :
                      demoCard?.id === "poetry" ? "168" :
                      demoCard?.id === "science" ? "304" : "240"}
                  </dd>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto",
                    gap: "8px",
                    alignItems: "baseline",
                  }}
                >
                  <dt
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--ink-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      fontWeight: "600",
                    }}
                  >
                    {t.language}
                  </dt>
                  <dd
                    style={{
                      fontSize: "0.95rem",
                      color: "var(--ink)",
                      fontWeight: "500",
                    }}
                  >
                    {lang === "fa" ? "فارسی / انگلیسی" : "English / Persian"}
                  </dd>
                </div>
              </dl>

              {/* Add to Cart / Actions */}
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-lg)",
                    padding: "4px",
                    background: "var(--paper)",
                  }}
                >
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    style={{
                      width: "36px",
                      height: "36px",
                      border: "none",
                      background: "var(--paper-alt)",
                      borderRadius: "var(--radius-md)",
                      fontSize: "1.125rem",
                      fontWeight: "600",
                      color: "var(--ink)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    aria-label={t.decrease}
                  >
                    -
                  </button>
                  <span
                    style={{
                      width: "40px",
                      textAlign: "center",
                      fontSize: "1rem",
                      fontWeight: "600",
                      color: "var(--ink)",
                    }}
                  >
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                    style={{
                      width: "36px",
                      height: "36px",
                      border: "none",
                      background: "var(--paper-alt)",
                      borderRadius: "var(--radius-md)",
                      fontSize: "1.125rem",
                      fontWeight: "600",
                      color: "var(--ink)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    aria-label={t.increase}
                  >
                    +
                  </button>
                </div>

                <Button
                  size="lg"
                  onClick={async () => {
                    if (isLive && configured) {
                      setPending(true);
                      setStatus("");
                      try {
                        await addToCart(
                          book._id,
                          quantity,
                          book.variants?.[0]?.id
                        );
                        setStatus("added");
                      } catch {
                        setStatus("error");
                      } finally {
                        setPending(false);
                      }
                    } else {
                      // Demo mode - show success state
                      setStatus("demoAdded");
                    }
                  }}
                  disabled={pending || quantity < 1}
                  style={{
                    padding: "14px 28px",
                    fontSize: "1rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    boxShadow:
                      status === "added" || status === "demoAdded"
                        ? "0 4px 12px rgba(22, 101, 52, 0.3)"
                        : "none",
                  }}
                  onMouseEnter={(e) => {
                    if (!e.currentTarget.disabled) {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "var(--shadow-md)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    if (status !== "added" && status !== "demoAdded") {
                      e.currentTarget.style.boxShadow = "none";
                    }
                  }}
                >
                  {pending
                    ? t.loading
                    : status === "added"
                    ? t.added
                    : status === "demoAdded"
                    ? t.demoAdded
                    : isLive
                    ? t.addToCart
                    : t.addToBag}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ display: status === "added" || status === "demoAdded" ? "none" : "block" }}
                  >
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                </Button>

                {(status === "added" || status === "demoAdded") && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setStatus("")}
                    style={{ padding: "10px 16px", fontSize: "0.875rem" }}
                  >
                    {t.continueShopping}
                  </Button>
                )}
              </div>

              {/* Features list */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  padding: "20px",
                  background: "var(--paper)",
                  borderRadius: "var(--radius-lg)",
                  border: "1px solid var(--line)",
                }}
              >
                <p
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--ink-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    fontWeight: "600",
                    marginBottom: "4px",
                  }}
                >
                  {lang === "fa" ? "امکانات" : "Features"}
                </p>
                {[
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <path d="M9 9h6v6H9z" />
                        <path d="M15 15h3M9 21V9" />
                      </svg>
                    ),
                    text: lang === "fa" ? "ح 보류 되어있는 도서 و نسخه‌های ویراستی" : "In stock and ready to ship",
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    ),
                    text: lang === "fa" ? "برای سفارشات بالای ۵۰ دلار ارسال رایگان" : "Free shipping on orders over $50",
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 10h18M3 14h18M5 6h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
                      </svg>
                    ),
                    text: lang === "fa" ? "۳۰ روزẩyسي برای بازگشت" : "30-day return policy",
                  },
                ].map((feature, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      fontSize: "0.95rem",
                      color: "var(--ink)",
                    }}
                  >
                    <span
                      style={{
                        width: "32px",
                        height: "32px",
                        background: "color-mix(in srgb, var(--accent) 10%, transparent)",
                        borderRadius: "var(--radius-md)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--accent)",
                        flexShrink: 0,
                      }}
                    >
                      {feature.icon}
                    </span>
                    {feature.text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Related Books */}
          {relatedDemoBooks.length > 0 && (
            <section
              style={{
                marginTop: "64px",
                paddingTop: "40px",
                borderTop: "1px solid var(--line)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  marginBottom: "24px",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <h2
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(1.5rem, 3vw, 2rem)",
                    fontWeight: "600",
                    color: "var(--ink)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {lang === "fa" ? "کتابهای مشابه" : "You might also enjoy"}
                </h2>
                <Link
                  to="/products"
                  style={{
                    color: "var(--accent)",
                    fontWeight: "500",
                    fontSize: "0.9rem",
                    textDecoration: "none",
                  }}
                >
                  {t.viewAll} {t.catalog} →
                </Link>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "20px",
                }}
              >
                {relatedDemoBooks.map((card) => (
                  <Link
                    key={card.id}
                    to={`/products/${card.id}`}
                    style={{
                      display: "block",
                      background: "var(--paper)",
                      border: "1px solid var(--line)",
                      borderRadius: "var(--radius-xl)",
                      overflow: "hidden",
                      textDecoration: "none",
                      transition: "all var(--transition-spring)",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-4px)";
                      e.currentTarget.style.boxShadow = "var(--shadow-card)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <div
                      style={{
                        aspectRatio: "3 / 4",
                        background: card.coverColor,
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "flex-end",
                          padding: "20px",
                          background:
                            "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.5) 100%)",
                        }}
                      >
                        <div
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "1.375rem",
                            fontWeight: "600",
                            color: "white",
                            lineHeight: "1.3",
                            textShadow: "0 2px 8px rgba(0,0,0,0.3)",
                            padding: "4px",
                          }}
                          dir={lang === "fa" ? "rtl" : "ltr"}
                        >
                          {text(card.title, lang)}
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "16px 20px 20px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.7rem",
                          fontWeight: "600",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          color: "var(--accent)",
                        }}
                      >
                        {text(card.category, lang)}
                      </span>
                      <h3
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontSize: "1.125rem",
                          fontWeight: "600",
                          color: "var(--ink)",
                          lineHeight: "1.35",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {text(card.title, lang)}
                      </h3>
                      <p
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--ink-muted)",
                          fontStyle: "italic",
                        }}
                      >
                        {text(card.author, lang)}
                      </p>
                      <span
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.25rem",
                          fontWeight: "600",
                          color: "var(--accent)",
                          marginTop: "4px",
                        }}
                      >
                        {money(card.price, lang)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </Chrome>
  );
}
