import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { image } from "@/lib/images";
import { Button } from "@/components/ui/button";
import Chrome, { useLanguage } from "@/site/Chrome";
import { text, words, number } from "@/site/shared";
import config from "@/site/config.json";

export default function AboutPage() {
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
        {/* Hero */}
        <section
          style={{
            padding: "80px 24px 50px",
            background: "var(--paper-alt)",
            borderBottom: "1px solid var(--line)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative background elements */}
          <div
            style={{
              position: "absolute",
              top: "0",
              right: "-20%",
              width: "60%",
              height: "100%",
              background:
                "radial-gradient(ellipse at center, rgba(22, 101, 52, 0.08), transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-30%",
              left: "-10%",
              width: "50%",
              height: "60%",
              background:
                "radial-gradient(ellipse at center, rgba(157, 23, 77, 0.05), transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <div
            className="section-container"
            style={{
              maxWidth: "800px",
            }}
          >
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
                marginBottom: "20px",
              }}
            >
              {t.about}
            </span>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                fontWeight: "600",
                lineHeight: "1.1",
                letterSpacing: "-0.03em",
                color: "var(--ink)",
                marginBottom: "20px",
              }}
            >
              {text(config.title, lang)}
            </h1>
            <p
              style={{
                fontSize: "1.25rem",
                color: "var(--ink-muted)",
                lineHeight: "1.7",
                marginBottom: "32px",
              }}
            >
              {lang === "fa"
                ? "چند十年来، ما ایده‌ای بودیم که آدم‌ها را به دنیای کتاب‌ها می‌خوانیم"
                : "For fifteen years, we have been on a mission to connect people with the world of books"}
            </p>

            {/* Stats row */}
            <div
              style={{
                display: "flex",
                gap: "40px",
                flexWrap: "wrap",
                padding: "32px 0",
                borderTop: "1px solid var(--line)",
                borderBottom: "1px solid var(--line)",
              }}
            >
              {[
                {
                  value: text(config.stats.books, lang),
                  label: t.booksInLibrary,
                },
                {
                  value: text(config.stats.authors, lang),
                  label: t.authors,
                },
                {
                  value: text(config.stats.genres, lang),
                  label: t.genres,
                },
                {
                  value: text(config.stats.years, lang),
                  label: t.yearsOfExperience,
                },
              ].map((stat, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "2.5rem",
                      fontWeight: "600",
                      color: "var(--accent)",
                      lineHeight: "1",
                      marginBottom: "8px",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--ink-muted)",
                      fontWeight: "500",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section
          ref={sectionRef}
          style={{
            padding: "60px 24px",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease-out",
          }}
        >
          <div className="section-container">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "48px",
                alignItems: "center",
              }}
            >
              {/* Text */}
              <div>
                <h2
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                    fontWeight: "600",
                    lineHeight: "1.2",
                    letterSpacing: "-0.02em",
                    color: "var(--ink)",
                    marginBottom: "20px",
                  }}
                >
                  Our Story
                </h2>
                <div
                  style={{
                    fontSize: "1.05rem",
                    lineHeight: "1.8",
                    color: "var(--ink)",
                    marginBottom: "16px",
                  }}
                >
                  {lang === "fa"
                    ? "ما در سال ۲۰۱۰ با یک خواسته ساده شروع شدیم: یک جایی که جستجو کردن برای کتاب لذت‌بخش باشد.そうして Margin Books به یک کتابخانه خصوصی Evolution.IntegerField."
                    : "We started in 2010 with a simple idea: a place where browsing for books feels like browsing through a friend's collection. Fifteen years later, Margin Books has become a destination for readers who believe that every book deserves to be discovered."}
                </div>
                <p
                  style={{
                    fontSize: "1.05rem",
                    lineHeight: "1.8",
                    color: "var(--ink)",
                    marginBottom: "16px",
                  }}
                >
                  {lang === "fa"
                    ? "ما معتقدیم که کتاب نه تنها منتجی نیست، بلکه دوستی است. هر کتابی که درAnime شما می‌خرید، با عشق انتخاب شده و با احتیاط درج شده."
                    : "We believe that a book is more than a product — it is a companion. Every book we stock has been hand-selected by our team, and every recommendation comes from genuine reading experience."}
                </p>
                <p
                  style={{
                    fontSize: "1.05rem",
                    lineHeight: "1.8",
                    color: "var(--ink)",
                  }}
                >
                  {lang === "fa"
                    ? "هدف ما سادگی است: کتاب خوب را به خواننده خوب معرفی کنیم، بدون دکوراسیون، بدون حاشیه‌نویسی."
                    : "Our goal is simplicity: match a good book with a good reader, without the fuss, without the noise."}
                </p>
              </div>

              {/* Image / Visual */}
              <div
                style={{
                  position: "relative",
                  aspectRatio: "4 / 5",
                  borderRadius: "var(--radius-2xl)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-elevated)",
                  background: "var(--paper)",
                  border: "1px solid var(--line)",
                }}
              >
                <img
                  src={image("hero")}
                  alt="Margin Books library"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
                {/* Overlay with quote */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: "32px",
                    background:
                      "linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.7) 100%)",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.25rem",
                      fontStyle: "italic",
                      color: "white",
                      lineHeight: "1.5",
                    }}
                  >
                    {"\"" +
                      (lang === "fa"
                        ? "خواندن مسیریست به جایی است که هنوز نرفته‌ایم"
                        : "Reading is a journey to somewhere we have not yet gone") +
                      "\""}
                  </p>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "rgba(255,255,255,0.7)",
                      marginTop: "8px",
                    }}
                  >
                    — Mina Kader
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section
          style={{
            padding: "60px 24px",
            background: "var(--paper-alt)",
          }}
        >
          <div className="section-container">
            <div
              style={{
                textAlign: "center",
                marginBottom: "40px",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                  fontWeight: "600",
                  color: "var(--ink)",
                  letterSpacing: "-0.02em",
                }}
              >
                What We Stand For
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "24px",
              }}
            >
              {[
                {
                  icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4.318 6.318a4.5 4.5 0 0 0 0 6.364L12 20.364l7.682-7.682a4.5 4.5 0 0 0-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 0 0-6.364 0z" />
                      <line x1="12" y1="22" x2="12" y2="18" />
                    </svg>
                  ),
                  title: lang === "fa" ? "کุณภาพ" : "Curated Selection",
                  desc: lang === "fa"
                    ? "هر کتاب دست‌انتخاب کارشناسان ماست"
                    : "Every book is hand-picked by our editorial team",
                },
                {
                  icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  ),
                  title: lang === "fa" ? "جمعیت" : "Community",
                  desc: lang === "fa"
                    ? "عضویت در حلقه‌های مطالعه و رویدادهای ما"
                    : "Join our reading circles and book events",
                },
                {
                  icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-6-2-6 2v7c0 6 8 10 8 10z" />
                    </svg>
                  ),
                  title: lang === "fa" ? "اعتماد" : "Trust",
                  desc: lang === "fa"
                    ? "بازگشت آسان و تضمین کیفیت"
                    : "Easy returns and quality guarantee",
                },
              ].map((value, i) => (
                <div
                  key={i}
                  style={{
                    background: "var(--paper)",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-xl)",
                    padding: "32px",
                    transition: "all var(--transition-spring)",
                    textAlign: "left",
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
                      width: "56px",
                      height: "56px",
                      background: "color-mix(in srgb, var(--accent) 10%, transparent)",
                      borderRadius: "var(--radius-lg)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--accent)",
                      marginBottom: "20px",
                    }}
                  >
                    {value.icon}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.375rem",
                      fontWeight: "600",
                      color: "var(--ink)",
                      marginBottom: "12px",
                    }}
                  >
                    {value.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.95rem",
                      color: "var(--ink-muted)",
                      lineHeight: "1.7",
                    }}
                  >
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section
          style={{
            padding: "60px 24px",
          }}
        >
          <div className="section-container">
            <div
              style={{
                background: "var(--ink)",
                borderRadius: "var(--radius-2xl)",
                padding: "48px",
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Decorative elements */}
              <div
                style={{
                  position: "absolute",
                  top: "-50%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "600px",
                  height: "600px",
                  background:
                    "radial-gradient(ellipse at center, rgba(22, 101, 52, 0.15), transparent 70%)",
                  pointerEvents: "none",
                }}
              />

              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                    fontWeight: "600",
                    color: "white",
                    marginBottom: "16px",
                    lineHeight: "1.2",
                  }}
                >
                  {lang === "fa" ? "همین حالا شروع کنید" : "Start Your Reading Journey"}
                </h2>
                <p
                  style={{
                    fontSize: "1.05rem",
                    color: "rgba(255,255,255,0.75)",
                    maxWidth: "450px",
                    margin: "0 auto 24px",
                    lineHeight: "1.7",
                  }}
                >
                  {lang === "fa"
                    ? "به کتابخانه آنلاین ما بپیوندید و کتاب‌های 범위에서‌ها را کشف کنید"
                    : "Join our online library and discover thousands of curated titles"}
                </p>
                <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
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
                    {t.browseNow}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                  <Link
                    to="/contact"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "14px 28px",
                      background: "transparent",
                      color: "rgba(255,255,255,0.85)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "var(--radius-button)",
                      fontSize: "1rem",
                      fontWeight: "500",
                      textDecoration: "none",
                      transition: "all var(--transition-fast)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)";
                      e.currentTarget.style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                      e.currentTarget.style.color = "rgba(255,255,255,0.85)";
                    }}
                  >
                    {t.getInTouch}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Chrome>
  );
}
