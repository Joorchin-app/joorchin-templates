import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { image } from "@/lib/images";
import { Button } from "@/components/ui/button";
import Chrome, { useLanguage } from "@/site/Chrome";
import { text, words, filterCards, money, number } from "@/site/shared";
import config from "@/site/config.json";
import { APP_ID } from "@/api/joorchin";
import { listProducts } from "@/api/plugins/ecommerce";

export default function Home({ detail = false }) {
  const params = useParams();
  const [lang, setLang] = useLanguage();
  const t = words[lang];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [live, setLive] = useState(false);
  const [products, setProducts] = useState([]);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");

  // Animated entrance sections
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const categoriesRef = useRef(null);
  const booksRef = useRef(null);
  const featuredRef = useRef(null);

  const [visibleSections, setVisibleSections] = useState({
    hero: true,
    stats: false,
    categories: false,
    books: false,
    featured: false,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const section = entry.target.dataset.section;
            if (section) {
              setVisibleSections((prev) => ({ ...prev, [section]: true }));
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const sections = [
      statsRef.current,
      categoriesRef.current,
      booksRef.current,
      featuredRef.current,
    ];
    sections.forEach((s) => s && observer.observe(s));

    return () => observer.disconnect();
  }, []);

  const configured = Boolean(APP_ID?.trim());

  async function loadLive() {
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
  }

  const liveProducts = live ? products : [];
  const demoCards = filterCards(config.cards, query, category, lang);

  const displayedCards = detail
    ? demoCards.filter((c) => c.id === params.slug)
    : liveProducts.length > 0
    ? liveProducts
    : demoCards;

  const categories = [
    ...new Map(config.cards.map((c) => [c.category.en, c.category])).values(),
  ];

  // Genre icons mapping
  const genreIcons = {
    Fiction: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    Essays: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16M4 12h16M4 18h12" />
      </svg>
    ),
    Poetry: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="22" />
      </svg>
    ),
    Science: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12h6M12 9v6M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" />
      </svg>
    ),
    Travel: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    ),
    Stationery: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 5v2M15 13v2M15 21v2M7 5v2M7 13v2M7 21v2" />
        <path d="M12 3c-1 0-2 .5-2 1.5v13c0 1 1 1.5 2 1.5s2-.5 2-1.5V4.5C14 3.5 13 3 12 3z" />
      </svg>
    ),
  };

  const getCategoryIcon = (catName) => {
    return genreIcons[catName] || (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    );
  };

  return (
    <Chrome lang={lang} setLang={setLang}>
      <main id="main">
        {/* Hero Section */}
        <section className="hero" ref={heroRef} data-section="hero">
          <div className="hero-content">
            <div className="hero-eyebrow animate-fade-in">
              {t.preview}
            </div>
            <h1 className="hero-title animate-fade-in-up animate-delay-100">
              {text(config.title, lang)}
            </h1>
            <p className="hero-subtitle animate-fade-in-up animate-delay-200">
              {text(config.subtitle, lang)}
            </p>
            <p className="hero-description animate-fade-in-up animate-delay-300">
              {text(config.intro, lang)}
            </p>
            <div className="hero-actions animate-fade-in-up animate-delay-400">
              <Link
                to="/products"
                className="btn btn-primary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 28px",
                  background: "var(--accent)",
                  color: "white",
                  borderRadius: "var(--radius-button)",
                  fontSize: "1rem",
                  fontWeight: "600",
                  textDecoration: "none",
                  transition: "all var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "var(--shadow-md)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <span>{text.browse}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link
                to="/about"
                className="btn btn-secondary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 28px",
                  background: "transparent",
                  color: "var(--ink)",
                  border: "1px solid var(--line-strong)",
                  borderRadius: "var(--radius-button)",
                  fontSize: "1rem",
                  fontWeight: "500",
                  textDecoration: "none",
                  transition: "all var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--paper-alt)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <span>{text.about}</span>
              </Link>
            </div>
          </div>
          <div className="hero-visual animate-fade-in animate-delay-200">
            <img
              src={image("hero")}
              alt={text(config.brand, lang)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            <div className="hero-badge">
              <span className="hero-badge-label">{t.library}</span>
              <span className="hero-badge-value">{text(config.stats.books, lang)}</span>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section style={{ padding: "0 24px" }} ref={statsRef} data-section="stats">
          <div className="section-container">
            <div className="stats-grid" style={{
              opacity: visibleSections.stats ? 1 : 0,
              transform: visibleSections.stats ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.6s ease-out",
            }}>
              <div className="stat-item">
                <div className="stat-value">{text(config.stats.books, lang)}</div>
                <div className="stat-label">{t.books}</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{text(config.stats.authors, lang)}</div>
                <div className="stat-label">{t.authors}</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{text(config.stats.genres, lang)}</div>
                <div className="stat-label">{t.genres}</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{text(config.stats.years, lang)}</div>
                <div className="stat-label">{t.years}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section ref={categoriesRef} data-section="categories">
          <div className="section-container">
            <div className="section-header">
              <div>
                <h2 className="section-title">{t.genres}</h2>
                <p className="section-subtitle">
                  {lang === "fa"
                    ? "제로엘라진 rộng این مرزهایそうです"
                    : "Explore our carefully curated collection across genres"}
                </p>
              </div>
              <Link
                to="/genres"
                className="section-link"
                style={{
                  fontSize: "0.9rem",
                  fontWeight: "500",
                  color: "var(--accent)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  textDecoration: "none",
                  transition: "gap var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.gap = "10px";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.gap = "6px";
                }}
              >
                {t.viewAll}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>

            <div
              className="categories-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "20px",
                opacity: visibleSections.categories ? 1 : 0,
                transform: visibleSections.categories ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.6s ease-out",
              }}
            >
              {config.genres.slice(0, 6).map((genre) => (
                <Link
                  key={genre.id}
                  to={`/genres/${genre.id}`}
                  className="category-card"
                  style={{
                    background: "var(--paper)",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-xl)",
                    padding: "32px",
                    textDecoration: "none",
                    display: "block",
                    transition: "all var(--transition-spring)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "var(--shadow-card)";
                    e.currentTarget.style.borderColor = "var(--line-strong)";
                    const before = e.currentTarget.querySelector(".cat-before");
                    if (before) before.style.transform = "scaleX(1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = "var(--line)";
                    const before = e.currentTarget.querySelector(".cat-before");
                    if (before) before.style.transform = "scaleX(0)";
                  }}
                >
                  <div
                    className="cat-before"
                    style={{
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "4px",
                      background: "var(--accent)",
                      transform: "scaleX(0)",
                      transformOrigin: "left",
                      transition: "transform var(--transition-spring)",
                    }}
                  />
                  <div
                    className="category-icon"
                    style={{
                      width: "48px",
                      height: "48px",
                      background: "color-mix(in srgb, var(--accent) 10%, transparent)",
                      borderRadius: "var(--radius-lg)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "20px",
                      color: "var(--accent)",
                    }}
                  >
                    {getCategoryIcon(text(genre.name, lang))}
                  </div>
                  <h3
                    className="category-name"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.25rem",
                      fontWeight: "600",
                      color: "var(--ink)",
                      marginBottom: "8px",
                    }}
                  >
                    {text(genre.name, lang)}
                  </h3>
                  <p
                    className="category-description"
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--ink-muted)",
                      lineHeight: "1.6",
                      marginBottom: "16px",
                    }}
                  >
                    {text(genre.description, lang)}
                  </p>
                  <span
                    className="category-count"
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: "600",
                      color: "var(--accent)",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {number(genre.count, lang)} {lang === "fa" ? "册" : "books"}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Section */}
        <section ref={featuredRef} data-section="featured">
          <div className="section-container">
            <div className="section-header">
              <div>
                <h2 className="section-title">{t.featured}</h2>
                <p className="section-subtitle">{t.featuredDesc}</p>
              </div>
            </div>

            <Link
              to="/products"
              className="featured-section"
              style={{
                display: "block",
                background: "var(--ink)",
                color: "#fff",
                borderRadius: "var(--radius-2xl)",
                padding: "48px",
                marginTop: "20px",
                textDecoration: "none",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "-50%",
                  right: "-20%",
                  width: "60%",
                  height: "200%",
                  background: "radial-gradient(ellipse at center, rgba(22, 101, 52, 0.3), transparent 70%)",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "48px",
                  flexWrap: "wrap",
                }}
              >
                <div style={{ flex: 1, maxWidth: "500px" }}>
                  <h3
                    className="featured-title"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(2rem, 4vw, 3rem)",
                      fontWeight: "600",
                      lineHeight: "1.15",
                      letterSpacing: "-0.02em",
                      marginBottom: "16px",
                      color: "#fff",
                    }}
                  >
                    {text(config.title, lang)}
                  </h3>
                  <p
                    className="featured-description"
                    style={{
                      fontSize: "1.05rem",
                      color: "rgba(255,255,255,0.75)",
                      lineHeight: "1.7",
                    }}
                  >
                    {lang === "fa"
                      ? "هر کتاب داستانی‌ست novels yarnsرا که در دلش دنیاییanes bilgi است."
                      : "Discover carefully selected titles that inspire, educate, and entertain."}
                  </p>
                </div>
                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <button
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "14px 28px",
                      background: "var(--accent)",
                      color: "white",
                      border: "none",
                      borderRadius: "var(--radius-button)",
                      fontSize: "1rem",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "all var(--transition-fast)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "var(--shadow-md)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    {t.explore}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Catalog Section */}
        <section ref={booksRef} data-section="books">
          <div className="section-container">
            <div className="section-header">
              <div>
                <h2 className="section-title">{t.catalog}</h2>
                <p className="section-subtitle">
                  {live
                    ? lang === "fa"
                      ? "از درگاه صفحات حیات치민"
                      : "Live catalog from your Joorchin store"
                    : t.demoHint}
                </p>
              </div>
              {!live && (
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setLive(false);
                      setStatus("");
                    }}
                    style={{
                      padding: "8px 16px",
                      fontSize: "0.85rem",
                    }}
                  >
                    {t.demo}
                  </Button>
                  <Button
                    size="sm"
                    disabled={!configured || pending}
                    onClick={loadLive}
                    style={{
                      padding: "8px 16px",
                      fontSize: "0.85rem",
                    }}
                  >
                    {t.liveProducts}
                  </Button>
                </div>
              )}
            </div>

            {!live && (
              <div
                className="toolbar"
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: "16px",
                  flexWrap: "wrap",
                  marginBottom: "32px",
                }}
              >
                <div className="toolbar-group">
                  <label className="toolbar-label">{t.search}</label>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={lang === "fa" ? "جست‌وجو..." : "Search books..."}
                    style={{
                      background: "var(--paper)",
                      color: "var(--ink)",
                      border: "1px solid var(--line)",
                      borderRadius: "var(--radius-md)",
                      padding: "10px 14px",
                      font: "inherit",
                      fontSize: "0.95rem",
                      minWidth: "200px",
                      maxWidth: "300px",
                      width: "100%",
                    }}
                  />
                </div>
                <div className="toolbar-group">
                  <label className="toolbar-label">{t.filter}</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    style={{
                      background: "var(--paper)",
                      color: "var(--ink)",
                      border: "1px solid var(--line)",
                      borderRadius: "var(--radius-md)",
                      padding: "10px 14px",
                      font: "inherit",
                      fontSize: "0.95rem",
                      minWidth: "160px",
                      width: "100%",
                    }}
                  >
                    <option value="all">{t.all}</option>
                    {categories.map((c) => (
                      <option key={c.en} value={c.en}>
                        {text(c, lang)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <p role="status" style={{ fontSize: "0.85rem", color: "var(--ink-muted)", marginBottom: "20px" }}>
              {pending ? t.loading : t[status] || status || (live ? "● " + t.live : t.demo)}
            </p>

            <div
              className="books-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "24px",
                opacity: visibleSections.books ? 1 : 0,
                transform: visibleSections.books ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.6s ease-out",
              }}
            >
              {(!live ? displayedCards : liveProducts).map((item, idx) => {
                const card =
                  !live && item.id
                    ? config.cards.find((c) => c.id === item.id)
                    : null;
                const isLive = live;
                const title = isLive
                  ? (typeof item.name === "string" ? item.name : item.title)
                  : text(card?.title || item.title, lang);
                const author = isLive
                  ? item.author || ""
                  : text(card?.author, lang);
                const description = isLive
                  ? item.description || ""
                  : text(card?.body, lang);
                const price = isLive
                  ? (item.price || item.price) * 1
                  : (card?.price || 0);
                const categoryName = isLive
                  ? (item.category || "")
                  : text(card?.category, lang);
                const rating = card?.rating || 4.0;
                const coverColor = card?.coverColor || "#166534";

                return (
                  <Link
                    key={item._id || item.id || idx}
                    to={`/products/${item._id || item.id || card?.id}`}
                    className="book-card"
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
                      className="book-cover"
                      style={{
                        aspectRatio: "3 / 4",
                        background: coverColor,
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
                          padding: "24px",
                          background:
                            "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.4) 100%)",
                        }}
                      >
                        <div
                          className="book-cover-title"
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "1.5rem",
                            fontWeight: "600",
                            color: "white",
                            lineHeight: "1.3",
                            textShadow: "0 2px 8px rgba(0,0,0,0.3)",
                            padding: "4px",
                          }}
                        >
                          {title}
                        </div>
                        {author && (
                          <div
                            className="book-cover-author"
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
                      className="book-content"
                      style={{
                        padding: "20px 24px 24px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                      }}
                      dir={lang === "fa" ? "rtl" : "ltr"}
                    >
                      <span
                        className="book-category"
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
                        className="book-title"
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
                        className="book-author"
                        style={{
                          fontSize: "0.875rem",
                          color: "var(--ink-muted)",
                          fontStyle: "italic",
                          margin: "2px 0",
                        }}
                      >
                        {author ? `by ${author}` : ""}
                      </p>
                      <p
                        className="book-description"
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--ink-light)",
                          lineHeight: "1.6",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {description}
                      </p>
                      <div
                        className="book-footer"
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
                          className="book-price"
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "1.375rem",
                            fontWeight: "600",
                            color: "var(--accent)",
                          }}
                        >
                          {isLive
                            ? money(price, lang)
                            : money(price, lang)}
                        </span>
                        <div
                          className="book-rating"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            fontSize: "0.8rem",
                            color: "var(--ink-muted)",
                          }}
                        >
                          <span className="book-rating-stars">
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

            {(!live ? displayedCards.length : liveProducts.length) === 0 && (
              <p
                style={{
                  textAlign: "center",
                  padding: "48px",
                  color: "var(--ink-muted)",
                  fontSize: "1.125rem",
                }}
              >
                {t.empty}
              </p>
            )}

            {config.note && (
              <p
                className="notice"
                style={{
                  background: "var(--paper)",
                  borderInlineStart: "3px solid var(--accent)",
                  padding: "16px 20px",
                  marginTop: "32px",
                  fontSize: "0.9rem",
                  color: "var(--ink-muted)",
                }}
              >
                {text(config.note, lang)}
              </p>
            )}
          </div>
        </section>

        {/* About Teaser */}
        <section style={{ padding: "0 24px" }}>
          <div className="section-container">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "48px",
                alignItems: "center",
                background: "var(--paper-alt)",
                borderRadius: "var(--radius-xl)",
                padding: "48px",
              }}
            >
              <div>
                <h2
                  className="section-title"
                  style={{
                    fontSize: "clamp(1.5rem, 3vw, 2rem)",
                    marginBottom: "16px",
                  }}
                >
                  {t.aboutUs}
                </h2>
                <p
                  style={{
                    color: "var(--ink-muted)",
                    lineHeight: "1.7",
                    marginBottom: "20px",
                    fontSize: "1rem",
                  }}
                >
                  {lang === "fa"
                    ? "ما کتابفروشی کوچکی هستیم با عشق بزرگ به خوانش. هر کتابی که فروش می‌دهیم را خودمان می‌خوانیم و به شما پیشنهاد می‌کنیم."
                    : "We are a small bookstore with a big love for reading. Every book we sell we have read ourselves, and we recommend it to you with confidence."}
                </p>
                <Link
                  to="/about"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "var(--accent)",
                    fontWeight: "500",
                    textDecoration: "none",
                    fontSize: "0.95rem",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.gap = "10px";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.gap = "8px";
                  }}
                >
                  {t.learnMore}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>
              <div
                style={{
                  background: "var(--paper)",
                  borderRadius: "var(--radius-xl)",
                  padding: "32px",
                  border: "1px solid var(--line)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.5rem, 3vw, 2rem)",
                    fontWeight: "600",
                    color: "var(--ink)",
                    lineHeight: "1.3",
                    marginBottom: "8px",
                  }}
                >
                  "{lang === "fa" ? "خواندن مسیریست به جایی است که هنوز نرفته‌ایم." : "Reading is a journey to somewhere we have not yet gone."}"
                </p>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--ink-muted)",
                    marginTop: "16px",
                    fontStyle: "italic",
                  }}
                >
                  — {lang === "fa" ? "مینا کاظر" : "Mina Kader"}, {lang === "fa" ? "کتابفروش و 저자" : "Bookseller & Author"}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Chrome>
  );
}
