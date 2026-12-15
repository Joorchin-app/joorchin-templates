import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Chrome, { useLanguage } from "@/site/Chrome";
import { text, words, number } from "@/site/shared";
import config from "@/site/config.json";

export default function AuthorsPage() {
  const [lang, setLang] = useLanguage();
  const t = words[lang];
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

  return (
    <Chrome lang={lang} setLang={setLang}>
      <main id="main">
        {/* Page Header */}
        <section
          style={{
            padding: "80px 24px 40px",
            background: "var(--paper-alt)",
            borderBottom: "1px solid var(--line)",
          }}
        >
          <div className="section-container">
            <span
              style={{
                display: "inline-block",
                padding: "6px 14px",
                background: "color-mix(in srgb, var(--secondary) 10%, transparent)",
                color: "var(--secondary)",
                borderRadius: "var(--radius-pill)",
                fontSize: "0.75rem",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                marginBottom: "16px",
              }}
            >
              {t.authors}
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
              }}
            >
              {t.meetAuthors}
            </h1>
            <p
              style={{
                fontSize: "1.125rem",
                color: "var(--ink-muted)",
                maxWidth: "500px",
                lineHeight: "1.7",
              }}
            >
              {lang === "fa"
                ? "биوگرافی نویسندگان برجسته‌ای که آثارشان را می‌توانید در کتابخانه ما پیدا کنید"
                : "Biographies of the distinguished authors whose works you'll find in our library"}
            </p>
          </div>
        </section>

        {/* Authors Grid */}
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
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "24px",
              }}
            >
              {config.authors.map((author, idx) => {
                // Generate a deterministic color based on author id
                const colors = {
                  "mina-kader": { primary: "#166534", light: "#dcfce7" },
                  "arman-shirazi": { primary: "#7c2d12", light: "#fce7f3" },
                  "leila-farokh": { primary: "#1e3a5f", light: "#dbeafe" },
                };
                const authorColors = colors[author.id] || {
                  primary: "var(--accent)",
                  light: "#dcfce7",
                };

                return (
                  <div
                    key={author.id}
                    style={{
                      background: "var(--paper)",
                      border: "1px solid var(--line)",
                      borderRadius: "var(--radius-xl)",
                      overflow: "hidden",
                      transition: "all var(--transition-spring)",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-4px)";
                      e.currentTarget.style.boxShadow = "var(--shadow-card)";
                      e.currentTarget.style.borderColor = "var(--line-strong)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                      e.currentTarget.style.borderColor = "var(--line)";
                    }}
                  >
                    {/* Author banner */}
                    <div
                      style={{
                        height: "120px",
                        background: `linear-gradient(135deg, ${authorColors.primary} 0%, ${authorColors.primary}80 100%)`,
                        position: "relative",
                        display: "flex",
                        alignItems: "flex-end",
                        padding: "16px",
                      }}
                    >
                      {/* Decorative elements */}
                      <div
                        style={{
                          position: "absolute",
                          top: 0,
                          right: 0,
                          width: "80px",
                          height: "80px",
                          background: "rgba(255,255,255,0.1)",
                          borderRadius: "0 0 0 80px",
                          transform: "translate(20px, -20px)",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "60px",
                          height: "60px",
                          background: "rgba(255,255,255,0.08)",
                          borderRadius: "0 0 0 60px",
                          transform: "translate(-10px, -10px)",
                        }}
                      />

                      {/* Author info overlay */}
                      <div
                        style={{
                          position: "relative",
                          zIndex: 1,
                          display: "flex",
                          alignItems: "flex-end",
                          gap: "12px",
                        }}
                      >
                        <div
                          style={{
                            width: "48px",
                            height: "48px",
                            borderRadius: "50%",
                            background: "rgba(255,255,255,0.2)",
                            border: "2px solid rgba(255,255,255,0.4)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                            fontFamily: "var(--font-display)",
                            fontSize: "1.25rem",
                            fontWeight: "600",
                          }}
                        >
                          {author.name.en?.[0] || author.name.fa?.[0] || "?"}
                        </div>
                        <div>
                          <div
                            style={{
                              fontFamily: "var(--font-heading)",
                              fontSize: "1.125rem",
                              fontWeight: "600",
                              color: "white",
                              lineHeight: "1.3",
                              padding: "4px 0",
                            }}
                          >
                            {text(author.name, lang)}
                          </div>
                          <div
                            style={{
                              fontSize: "0.8rem",
                              color: "rgba(255,255,255,0.8)",
                            }}
                          >
                            {number(author.books.length, lang)} {lang === "fa" ? "册" : "books"}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Author details */}
                    <div
                      style={{
                        padding: "24px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: "var(--ink-muted)",
                          lineHeight: "1.65",
                        }}
                      >
                        {text(author.bio, lang)}
                      </p>

                      {/* Books by this author */}
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "8px",
                          marginTop: "8px",
                          paddingTop: "16px",
                          borderTop: "1px solid var(--line)",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "0.7rem",
                            fontWeight: "600",
                            textTransform: "uppercase",
                            letterSpacing: "0.1em",
                            color: "var(--ink-muted)",
                          }}
                        >
                          {lang === "fa" ? "آثار منتشر شده" : "Published Works"}
                        </span>
                        {author.books.map((bookId) => {
                          const book = config.cards.find((c) => c.id === bookId);
                          if (!book) return null;
                          return (
                            <Link
                              key={bookId}
                              to={`/products/${bookId}`}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                                padding: "8px 12px",
                                background: "var(--paper-alt)",
                                borderRadius: "var(--radius-md)",
                                textDecoration: "none",
                                transition: "all var(--transition-fast)",
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = `${authorColors.light}40`;
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = "var(--paper-alt)";
                              }}
                            >
                              <div
                                style={{
                                  width: "32px",
                                  height: "44px",
                                  borderRadius: "4px",
                                  background: book.coverColor,
                                  flexShrink: 0,
                                  display: "flex",
                                  alignItems: "flex-end",
                                  justifyContent: "center",
                                  paddingBottom: "4px",
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: "0.5rem",
                                    color: "white",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {text(book.title, lang).slice(0, 3)}
                                </span>
                              </div>
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div
                                  style={{
                                    fontSize: "0.9rem",
                                    fontWeight: "500",
                                    color: "var(--ink)",
                                    display: "-webkit-box",
                                    WebkitLineClamp: 1,
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                  }}
                                >
                                  {text(book.title, lang)}
                                </div>
                                <div
                                  style={{
                                    fontSize: "0.75rem",
                                    color: "var(--ink-muted)",
                                  }}
                                >
                                  {text(book.category, lang)}
                                </div>
                              </div>
                              <span
                                style={{
                                  fontFamily: "var(--font-display)",
                                  fontSize: "0.95rem",
                                  fontWeight: "600",
                                  color: "var(--accent)",
                                  flexShrink: 0,
                                }}
                              >
                                {money(book.price, lang)}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* More authors CTA */}
            <div
              style={{
                marginTop: "48px",
                padding: "32px",
                background: "var(--ink)",
                borderRadius: "var(--radius-xl)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "24px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.5rem",
                    fontWeight: "600",
                    color: "white",
                    marginBottom: "8px",
                  }}
                >
                  {lang === "fa" ? "نویسندگان بیشتر" : "More Authors"}
                </h3>
                <p
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: "0.95rem",
                  }}
                >
                  {lang === "fa"
                    ? "این فقط عينة از مجموعه گسترده ماست"
                    : "This is just a sample of our extensive collection"}
                </p>
              </div>
              <Link
                to="/products"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 24px",
                  background: "var(--accent)",
                  color: "white",
                  borderRadius: "var(--radius-button)",
                  fontSize: "0.95rem",
                  fontWeight: "500",
                  textDecoration: "none",
                  transition: "all var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {t.exploreCollection}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Chrome>
  );
}
