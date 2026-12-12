import { useEffect } from "react";
import { Link } from "react-router-dom";
import SeoHead from "@/seo/SeoHead";
import "@/styles/atelier.css";
import { ArtworksProvider } from "@/components/atelier/ArtworksContext";
import { useArtworks } from "@/components/atelier/artworks-context";
import ThemeDock from "@/components/atelier/ThemeDock";
import SiteHeader from "@/components/atelier/SiteHeader";
import PortfolioWallSection from "@/components/atelier/PortfolioWall";
import SiteFooter from "@/components/atelier/SiteFooter";
import Lightbox from "@/components/atelier/Lightbox";
import CmsDrawer from "@/components/atelier/CmsDrawer";
import { toFaDigits } from "@/components/atelier/artUtils";

function PortfolioMasthead() {
  const { artworks, filtered } = useArtworks();

  return (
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
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              letterSpacing: "0.2em",
              color: "var(--accent)",
            }}
          >
            FRAMES {toFaDigits(filtered.length)} / {toFaDigits(artworks.length)}
          </span>
        </div>

        <span className="section-kicker" style={{ display: "block", marginBottom: "1rem" }}>
          DEDICATED ARCHIVE // PORTFOLIO WALL
        </span>

        <div className="portfolio-head" style={{ borderBottom: "none", paddingBottom: 0 }}>
          <div>
            <h1 className="section-title" style={{ margin: 0 }}>
              دیوار منتخب <strong>آثار</strong>
            </h1>
            <p
              style={{
                fontFamily: "var(--font-serif-en)",
                fontStyle: "italic",
                fontSize: "clamp(1.1rem, 2vw, 1.45rem)",
                color: "var(--text-muted)",
                marginTop: "0.85rem",
              }}
            >
              A living monograph of architecture, portraiture, still life, and fashion
            </p>
          </div>
          <p style={{ maxWidth: "38ch", fontSize: 13, lineHeight: 2, color: "var(--text-muted)" }}>
            آرشیو کامل {toFaDigits(artworks.length)} قاب آتلیه مونوگراف در چهار خانواده بصری.
            با تغییر چیدمان میان نمای موزه، کانتکت‌شیت و نوار نمایشگاه، هر اثر را با شناسنامه فنی و لایت‌باکس بررسی کنید.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function PortfolioWall() {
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
      <SeoHead
        title="دیوار منتخب آثار | MONOGRAPH ATELIER — آرشیو کامل پورتفولیو"
        description="آرشیو کامل آثار آتلیه مونوگراف در دسته‌های معماری و فضا، پرتره ادیتوریال، طبیعت بی‌جان و مد با امکان فیلتر و تغییر چیدمان گالری."
      />
      <div id="top" className="atelier-shell" dir="rtl">
        <ThemeDock />
        <SiteHeader overHero={false} />
        <main>
          <PortfolioMasthead />
          <PortfolioWallSection standalone />
        </main>
        <SiteFooter />
        <Lightbox />
        <CmsDrawer />
      </div>
    </ArtworksProvider>
  );
}
