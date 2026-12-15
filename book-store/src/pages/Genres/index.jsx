import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Chrome, { useLanguage } from "@/site/Chrome";
import { text, words, number } from "@/site/shared";
import config from "@/site/config.json";

export default function GenresPage() {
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

  // Genre colors for visual variety
  const genreColors = {
    fiction: "#7c2d12",
    nonfiction: "#166534",
    poetry: "#6b21a8",
    science: "#1e40af",
    travel: "#1e3a5f",
    stationery: "#9d174d",
  };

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
              {t.genres}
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
              {t.browseGenres}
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
                ? "گستره‌ای از ژانرهای ادبی — از داستان‌های تخیلی تا شعرهای عمیق"
                : "A spectrum of literary genres — from imaginative fiction to profound poetry"}
            </p>
          </div>
        </section>

        {/* Genres Grid */}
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
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "24px",
              }}
            >
              {config.genres.map((genre, idx) => {
                const color = genreColors[genre.id] || "var(--accent)";
                return (
                  <Link
                    key={genre.id}
                    to={`/genres/${genre.id}`}
                    style={{
                      display: "block",
                      background: "var(--paper)",
                      border: "1px solid var(--line)",
                      borderRadius: "var(--radius-xl)",
                      overflow: "hidden",
                      textDecoration: "none",
                      transition: "all var(--transition-spring)",
                      position: "relative",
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
                    {/* Color accent stripe */}
                    <div
                      style={{
                        height: "6px",
                        background: color,
                      }}
                    />

                    <div
                      style={{
                        padding: "32px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "16px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          justifyContent: "space-between",
                          gap: "16px",
                        }}
                      >
                        <div
                          style={{
                            width: "48px",
                            height: "48px",
                            background: `${color}15`,
                            borderRadius: "var(--radius-lg)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: color,
                          }}
                        >
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                          </svg>
                        </div>
                        <span
                          style={{
                            padding: "4px 12px",
                            background: `${color}15`,
                            color: color,
                            borderRadius: "var(--radius-pill)",
                            fontSize: "0.75rem",
                            fontWeight: "600",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                          }}
                        >
                          {number(genre.count, lang)}
                        </span>
                      </div>

                      <h2
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontSize: "clamp(1.5rem, 3vw, 2rem)",
                          fontWeight: "600",
                          color: "var(--ink)",
                          letterSpacing: "-0.02em",
                          margin: "4px 0",
                        }}
                      >
                        {text(genre.name, lang)}
                      </h2>

                      <p
                        style={{
                          fontSize: "1rem",
                          color: "var(--ink-muted)",
                          lineHeight: "1.7",
                        }}
                      >
                        {text(genre.description, lang)}
                      </p>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          marginTop: "8px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "0.8rem",
                            color: "var(--ink-light)",
                          }}
                        >
                          {lang === "fa" ? "กำลัง 탐색" : "Explore"}
                        </span>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          style={{
                            color: "var(--accent)",
                            transition: "transform var(--transition-fast)",
                          }}
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Browse all button */}
            <div
              style={{
                marginTop: "40px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Link
                to="/products"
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
                  boxShadow: "var(--shadow-md)",
                  transition: "all var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "var(--shadow-lg)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "var(--shadow-md)";
                }}
              >
                {t.viewAllBooks}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
