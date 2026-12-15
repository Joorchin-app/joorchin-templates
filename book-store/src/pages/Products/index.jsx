import { useState, useRef, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Chrome, { useLanguage } from "@/site/Chrome";
import { text, words, filterCards, money, number } from "@/site/shared";
import config from "@/site/config.json";
import { APP_ID } from "@/api/joorchin";
import { listProducts } from "@/api/plugins/ecommerce";

export default function ProductsCatalog() {
  const [lang, setLang] = useLanguage();
  const t = words[lang];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [genre, setGenre] = useState("all");
  const [sort, setSort] = useState("featured");
  const [live, setLive] = useState(false);
  const [products, setProducts] = useState([]);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");

  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const configured = Boolean(APP_ID?.trim());

  const loadLive = async () => {
    if (!configured || pending) return;
    setPending(true);
    setStatus("");
    setLive(true);
    setProducts([]);
    try {
      const result = await listProducts({ limit: 100 });
      setProducts(Array.from(result));
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  };

  const categories = [
    ...new Map(config.cards.map((c) => [c.category.en, c.category])).values(),
  ];

  const genres = config.genres;

  // Filter and sort
  let displayProducts = live
    ? products
    : filterCards(config.cards, query, category, lang);

  // Apply genre filter to demo cards
  if (!live && genre !== "all") {
    displayProducts = displayProducts.filter((c) => c.genre === genre);
  }

  // Sort
  if (sort === "price-low") {
    displayProducts = [...displayProducts].sort(
      (a, b) => (a.price || 0) - (b.price || 0)
    );
  } else if (sort === "price-high") {
    displayProducts = [...displayProducts].sort(
      (a, b) => (b.price || 0) - (a.price || 0)
    );
  } else if (sort === "rating") {
    displayProducts = [...displayProducts].sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  const totalCount = live ? products.length : config.cards.length;

  return (
    <Chrome lang={lang} setLang={setLang}>
      <main id="main">
        {/* Page Header */}
        <section
          className="hero"
          style={{
            padding: "60px 24px",
            textAlign: "center",
          }}
        >
          <div className="section-container">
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
                letterSpacing: "0.12em",
                marginBottom: "16px",
              }}
            >
              {t.library}
            </span>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                fontWeight: "600",
                lineHeight: "1.1",
                letterSpacing: "-0.03em",
                color: "var(--ink)",
                marginBottom: "16px",
                maxWidth: "700px",
                margin: "0 auto 16px",
              }}
            >
              {text(config.title, lang)}
            </h1>
            <p
              style={{
                fontSize: "1.125rem",
                color: "var(--ink-muted)",
                maxWidth: "500px",
                margin: "0 auto",
                lineHeight: "1.7",
              }}
            >
              {lang === "fa"
                ? "تمام کتاب‌های موجود را بررسی کنید و کتاب مورد علاقه‌تان را پیدا کنید"
                : "Browse our complete collection and find your next great read"}
            </p>
          </div>
        </section>

        {/* Filters */}
        <section
          style={{
            padding: "32px 24px",
            borderBottom: "1px solid var(--line)",
            background: "var(--paper-alt)",
            position: "sticky",
            top: "var(--header-height)",
            zIndex: 40,
          }}
        >
          <div
            className="section-container"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              {/* Search */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "var(--paper)",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-md)",
                  padding: "4px 12px",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={{ color: "var(--ink-muted)", flexShrink: 0 }}
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={lang === "fa" ? "جست‌وجو..." : "Search..."}
                  style={{
                    border: "none",
                    background: "transparent",
                    padding: "8px 4px",
                    font: "inherit",
                    color: "var(--ink)",
                    minWidth: "160px",
                    outline: "none",
                  }}
                />
              </div>

              {/* Category filter */}
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{
                  background: "var(--paper)",
                  color: "var(--ink)",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-md)",
                  padding: "8px 14px",
                  font: "inherit",
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  minWidth: "140px",
                }}
              >
                <option value="all">{t.allCategories}</option>
                {categories.map((c) => (
                  <option key={c.en} value={c.en}>
                    {text(c, lang)}
                  </option>
                ))}
              </select>

              {/* Genre filter */}
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                style={{
                  background: "var(--paper)",
                  color: "var(--ink)",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-md)",
                  padding: "8px 14px",
                  font: "inherit",
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  minWidth: "140px",
                }}
              >
                <option value="all">{t.allGenres}</option>
                {genres.map((g) => (
                  <option key={g.id} value={g.id}>
                    {text(g.name, lang)}
                  </option>
                ))}
              </select>

              {/* Sort */}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                style={{
                  background: "var(--paper)",
                  color: "var(--ink)",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-md)",
                  padding: "8px 14px",
                  font: "inherit",
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  minWidth: "140px",
                }}
              >
                <option value="featured">{t.featured}</option>
                <option value="price-low">{t.priceLowToHigh}</option>
                <option value="price-high">{t.priceHighToLow}</option>
                <option value="rating">{t.topRated}</option>
              </select>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span
                style={{
                  fontSize: "0.9rem",
                  color: "var(--ink-muted)",
                }}
              >
                {number(displayProducts.length, lang)} {t.booksFound}
              </span>
              {!live && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setLive(false);
                      setStatus("");
                    }}
                    style={{ padding: "8px 16px" }}
                  >
                    {t.demo}
                  </Button>
                  <Button
                    size="sm"
                    disabled={!configured || pending}
                    onClick={loadLive}
                    style={{ padding: "8px 16px" }}
                  >
                    {t.liveCatalog}
                  </Button>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Catalog Grid */}
        <section
          ref={sectionRef}
          style={{
            padding: "40px 24px",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease-out",
          }}
        >
          <div className="section-container">
            {pending && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  padding: "60px",
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    border: "3px solid var(--line)",
                    borderTopColor: "var(--accent)",
                    borderRadius: "50%",
                    animation: "spin 0.8s linear infinite",
                  }}
                />
                <style>{`.spin { animation: spin 0.8s linear infinite; } @keyframes spin { to { transform: rotate(360deg); } }`}</style>
              </div>
            )}

            {status === "error" && (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px",
                  color: "var(--ink-muted)",
                }}
              >
                <p>{t.liveError}</p>
                <Button
                  variant="outline"
                  onClick={() => setLive(false)}
                  style={{ marginTop: "16px" }}
                >
                  {t.showDemo}
                </Button>
              </div>
            )}

            {!pending && (
              <>
                {displayProducts.length === 0 ? (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "60px",
                      color: "var(--ink-muted)",
                    }}
                  >
                    <svg
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      style={{ marginBottom: "16px", color: "var(--line-strong)" }}
                    >
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <p style={{ fontSize: "1.125rem", marginBottom: "8px" }}>
                      {t.noResults}
                    </p>
                    <p>{t.tryAdjusting}</p>
                  </div>
                ) : (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: "24px",
                    }}
                  >
                    {displayProducts.map((item, idx) => {
                      const card = !live && item.id
                        ? config.cards.find((c) => c.id === item.id)
                        : null;

                      const isLiveProduct = live;
                      const title = isLiveProduct
                        ? (typeof item.name === "string" ? item.name : item.title)
                        : text(card?.title, lang);
                      const author = isLiveProduct
                        ? item.author || ""
                        : text(card?.author, lang);
                      const description = isLiveProduct
                        ? item.description || ""
                        : text(card?.body, lang);
                      const price = isLiveProduct
                        ? (item.priceInCents ? item.priceInCents / 100 : (item.price || 0))
                        : (card?.price || 0);
                      const categoryName = isLiveProduct
                        ? (item.category || "")
                        : text(card?.category, lang);
                      const rating = card?.rating || 4.0;
                      const coverColor = card?.coverColor || "#166534";

                      return (
                        <Link
                          key={item._id || item.id || idx}
                          to={`/products/${
                            isLiveProduct ? item._id : card?.id
                          }`}
                          style={{
                            background: "var(--card)",
                            border: "1px solid var(--line)",
                            borderRadius: "var(--radius-xl)",
                            overflow: "hidden",
                            textDecoration: "none",
                            display: "block",
                            transition: "all var(--transition-spring)",
                            cursor: "pointer",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-6px)";
                            e.currentTarget.style.boxShadow = "var(--shadow-elevated)";
                            e.currentTarget.style.borderColor = "var(--line-strong)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow = "none";
                            e.currentTarget.style.borderColor = "var(--line)";
                          }}
                        >
                          <div
                            style={{
                              aspectRatio: "3 / 4",
                              background: coverColor,
                              position: "relative",
                              overflow: "hidden",
                            }}
                          >
                            {isLiveProduct && (
                              <div
                                style={{
                                  position: "absolute",
                                  top: "12px",
                                  left: "12px",
                                  background: "var(--accent)",
                                  color: "white",
                                  padding: "4px 10px",
                                  borderRadius: "var(--radius-pill)",
                                  fontSize: "0.7rem",
                                  fontWeight: "600",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.05em",
                                }}
                              >
                                {t.live}
                              </div>
                            )}
                            <div
                              style={{
                                width: "100%",
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "flex-end",
                                padding: "24px",
                                background:
                                  "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.4) 100%)",
                              }}
                            >
                              <div
                                style={{
                                  fontFamily: "var(--font-display)",
                                  fontSize: "1.5rem",
                                  fontWeight: "600",
                                  color: "white",
                                  lineHeight: "1.3",
                                  textShadow: "0 2px 8px rgba(0,0,0,0.3)",
                                  padding: "4px",
                                }}
                                dir={lang === "fa" ? "rtl" : "ltr"}
                              >
                                {title}
                              </div>
                              {author && (
                                <div
                                  style={{
                                    fontSize: "0.85rem",
                                    color: "rgba(255,255,255,0.85)",
                                    marginTop: "8px",
                                    fontStyle: "italic",
                                    padding: "4px",
                                  }}
                                >
                                  {author}
                                </div>
                              )}
                            </div>
                          </div>

                          <div
                            style={{
                              padding: "20px 24px 24px",
                              display: "flex",
                              flexDirection: "column",
                              gap: "8px",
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
                              {categoryName}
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
                                margin: "4px 0",
                              }}
                            >
                              {title}
                            </h3>
                            <p
                              style={{
                                fontSize: "0.875rem",
                                color: "var(--ink-muted)",
                                fontStyle: "italic",
                              }}
                            >
                              {author ? `${lang === "fa" ? "著者:" : "by"} ${author}` : ""}
                            </p>
                            <p
                              style={{
                                fontSize: "0.85rem",
                                color: "var(--ink-light)",
                                lineHeight: "1.6",
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                                marginTop: "4px",
                              }}
                            >
                              {description}
                            </p>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                marginTop: "auto",
                                paddingTop: "12px",
                                borderTop: "1px solid var(--line)",
                              }}
                            >
                              <span
                                style={{
                                  fontFamily: "var(--font-display)",
                                  fontSize: "1.375rem",
                                  fontWeight: "600",
                                  color: "var(--accent)",
                                }}
                              >
                                {money(price, lang)}
                              </span>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "4px",
                                  fontSize: "0.8rem",
                                  color: "var(--ink-muted)",
                                }}
                              >
                                <span style={{ color: "#fbbf24", letterSpacing: "1px" }}>
                                  {"★".repeat(Math.round(rating))}
                                </span>
                                <span>{rating.toFixed(1)}</span>
                              </div>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* Info Notice */}
        {config.note && (
          <section
            style={{
              padding: "40px 24px",
              background: "var(--paper-alt)",
              borderTop: "1px solid var(--line)",
            }}
          >
            <div
              className="section-container"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                flexWrap: "wrap",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                style={{ color: "var(--accent)", flexShrink: 0 }}
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--ink-muted)",
                  textAlign: "center",
                }}
              >
                {text(config.note, lang)}
              </p>
            </div>
          </section>
        )}
      </main>
    </Chrome>
  );
}
