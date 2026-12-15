import { useRef, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Chrome, { useLanguage } from "@/site/Chrome";
import { text, words, number, money } from "@/site/shared";
import config from "@/site/config.json";

export default function GenreDetail() {
  const params = useParams();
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

  // Find the genre
  const genre = config.genres.find((g) => g.id === params.id);

  // Find books in this genre
  const booksInGenre = config.cards.filter((c) => c.genre === params.id);

  // Genre colors
  const genreColors = {
    fiction: "#7c2d12",
    nonfiction: "#166534",
    poetry: "#6b21a8",
    science: "#1e40af",
    travel: "#1e3a5f",
    stationery: "#9d174d",
  };

  const color = genreColors[params.id] || "var(--accent)";

  if (!genre) {
    return (
      <Chrome lang={lang} setLang={setLang}>
        <main id="main" style={{ padding: "60px 24px", textAlign: "center" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", marginBottom: "16px" }}>
            {t.genreNotFound}
          </h1>
          <p>{t.tryDifferentGenre}</p>
          <Link
            to="/genres"
            style={{
              display: "inline-block",
              marginTop: "24px",
              color: "var(--accent)",
              fontWeight: "500",
              textDecoration: "none",
            }}
          >
            {t.backToGenres}
          </Link>
        </main>
      </Chrome>
    );
  }

  return (
    <Chrome lang={lang} setLang={setLang}>
      <main id="main">
        {/* Header */}
        <section
          style={{
            padding: "60px 24px",
            background: "var(--paper-alt)",
            borderBottom: "1px solid var(--line)",
          }}
        >
          <div className="section-container">
            <Link
              to="/genres"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                color: "var(--ink-muted)",
                fontSize: "0.9rem",
                fontWeight: "500",
                textDecoration: "none",
                marginBottom: "24px",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              {t.back} {t.genres}
            </Link>

            <span
              style={{
                display: "inline-block",
                padding: "6px 14px",
                background: `${color}15`,
                color: color,
                borderRadius: "var(--radius-pill)",
                fontSize: "0.75rem",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                marginBottom: "16px",
              }}
            >
              {text(genre.name, lang)}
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
              {text(genre.name, lang)}
            </h1>

            <p
              style={{
                fontSize: "1.125rem",
                color: "var(--ink-muted)",
                maxWidth: "600px",
                lineHeight: "1.7",
              }}
            >
              {text(genre.description, lang)}
            </p>

            <div
              style={{
                display: "flex",
                gap: "32px",
                marginTop: "24px",
                padding: "24px 0",
                borderTop: "1px solid var(--line)",
                borderBottom: "1px solid var(--line)",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "2.5rem",
                    fontWeight: "600",
                    color: color,
                    lineHeight: "1",
                  }}
                >
                  {number(genre.count, lang)}
                </div>
                <div
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--ink-muted)",
                    fontWeight: "500",
                  }}
                >
                  {lang === "fa" ? "册" : "books in this genre"}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Books Grid */}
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
              {booksInGenre.map((book, idx) => (
                <Link
                  key={book.id}
                  to={`/products/${book.id}`}
                  style={{
                    background: "var(--paper)",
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
                  {/* Book cover */}
                  <div
                    style={{
                      aspectRatio: "3 / 4",
                      background: book.coverColor,
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    {/* Genre indicator */}
                    <div
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        background: `${color}80`,
                        color: "white",
                        padding: "4px 10px",
                        borderRadius: "var(--radius-pill)",
                        fontSize: "0.65rem",
                        fontWeight: "600",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {text(book.category, lang)}
                    </div>

                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-end",
                        padding: "24px",
                        background: "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.4) 100%)",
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
                        {text(book.title, lang)}
                      </div>
                      <div
                        style={{
                          fontSize: "0.85rem",
                          color: "rgba(255,255,255,0.85)",
                          marginTop: "8px",
                          fontStyle: "italic",
                          padding: "4px",
                        }}
                      >
                        {text(book.author, lang)}
                      </div>
                    </div>
                  </div>

                  {/* Book info */}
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
                        color: color,
                      }}
                    >
                      {text(book.category, lang)}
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
                      {text(book.title, lang)}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.875rem",
                        color: "var(--ink-muted)",
                        fontStyle: "italic",
                      }}
                    >
                      {text(book.author, lang)}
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
                      {text(book.body, lang)}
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
                        {money(book.price, lang)}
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
                          {"★".repeat(Math.round(book.rating || 4))}
                        </span>
                        <span>{book.rating?.toFixed(1) || "4.0"}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}

              {/* Empty state if no books */}
              {booksInGenre.length === 0 && (
                <div
                  style={{
                    gridColumn: "1 / -1",
                    textAlign: "center",
                    padding: "60px",
                    background: "var(--paper)",
                    border: "1px dashed var(--line)",
                    borderRadius: "var(--radius-xl)",
                  }}
                >
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    style={{ margin: "0 auto 16px", color: "var(--line-strong)" }}
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <h3
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.25rem",
                      color: "var(--ink)",
                      marginBottom: "8px",
                    }}
                  >
                    {lang === "fa" ? "هیچ کتابی یافت نشد" : "No books found"}
                  </h3>
                  <p style={{ color: "var(--ink-muted)", fontSize: "0.9rem" }}>
                    {lang === "fa"
                      ? " این ژانر هنوز کتابی ندارد. به زودی به مجموعه اضافه خواهد شد."
                      : "This genre doesn't have any books yet. Check back soon."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </Chrome>
  );
}
