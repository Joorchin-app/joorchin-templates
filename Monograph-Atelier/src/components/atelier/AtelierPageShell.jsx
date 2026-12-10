import { useEffect } from "react";
import { Link } from "react-router-dom";
import SeoHead from "@/seo/SeoHead";
import "@/styles/atelier.css";
import { ArtworksProvider } from "./ArtworksContext";
import ThemeDock from "./ThemeDock";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import Lightbox from "./Lightbox";
import CmsDrawer from "./CmsDrawer";

/**
 * Shared page shell for dedicated Monograph Atelier routes:
 * applies persisted tri-theme attributes, mounts global chrome,
 * and renders a Swiss-grid masthead above page-specific sections.
 */
export default function AtelierPageShell({
  seoTitle,
  seoDescription,
  telemetry,
  kicker,
  title,
  subtitle,
  description,
  children,
}) {
  useEffect(() => {
    const stored = window.localStorage.getItem("monograph_theme");
    const theme = stored === "swiss" || stored === "monograph" ? stored : "noir";
    document.body.setAttribute("data-theme", theme);
    document.body.classList.add("atelier-body");
    document.documentElement.classList.add("atelier-html");
    window.scrollTo(0, 0);
    return () => {
      document.body.classList.remove("atelier-body");
      document.documentElement.classList.remove("atelier-html");
      document.body.removeAttribute("data-theme");
    };
  }, []);

  return (
    <ArtworksProvider>
      <SeoHead title={seoTitle} description={seoDescription} />
      <div id="top" className="atelier-shell" dir="rtl">
        <ThemeDock />
        <SiteHeader overHero={false} />
        <main>
          <section
            className="atelier-section"
            style={{
              paddingTop: "8.5rem",
              paddingBottom: "3.5rem",
              borderBottom: "1px solid var(--hairline)",
            }}
          >
            <div className="atelier-container">
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                  marginBottom: "2.25rem",
                }}
              >
                <Link
                  to="/"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    letterSpacing: "0.18em",
                    color: "var(--text-muted)",
                    textDecoration: "none",
                  }}
                >
                  ← RETURN TO ATELIER HOME
                </Link>
                {telemetry ? (
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      letterSpacing: "0.2em",
                      color: "var(--accent)",
                    }}
                  >
                    {telemetry}
                  </span>
                ) : null}
              </div>

              <span className="section-kicker" style={{ display: "block", marginBottom: "1rem" }}>
                {kicker}
              </span>

              <div className="portfolio-head" style={{ borderBottom: "none", paddingBottom: 0 }}>
                <div>
                  <h1 className="section-title" style={{ margin: 0 }}>
                    {title}
                  </h1>
                  {subtitle ? (
                    <p
                      style={{
                        fontFamily: "var(--font-serif-en)",
                        fontStyle: "italic",
                        fontSize: "clamp(1.1rem, 2vw, 1.45rem)",
                        color: "var(--text-muted)",
                        marginTop: "0.85rem",
                      }}
                    >
                      {subtitle}
                    </p>
                  ) : null}
                </div>
                {description ? (
                  <p style={{ maxWidth: "38ch", fontSize: 13, lineHeight: 2, color: "var(--text-muted)" }}>
                    {description}
                  </p>
                ) : null}
              </div>
            </div>
          </section>
          {children}
        </main>
        <SiteFooter />
        <Lightbox />
        <CmsDrawer />
      </div>
    </ArtworksProvider>
  );
}
