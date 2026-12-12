import { useEffect } from "react";
import { Link } from "react-router-dom";
import SeoHead from "@/seo/SeoHead";
import "@/styles/atelier.css";
import { ALL_SERVICES } from "@/data/artworks";
import { ArtworksProvider } from "@/components/atelier/ArtworksContext";
import ThemeDock from "@/components/atelier/ThemeDock";
import SiteHeader from "@/components/atelier/SiteHeader";
import ServicesLedgerSection from "@/components/atelier/ServicesLedger";
import BookingSection from "@/components/atelier/BookingSection";
import SiteFooter from "@/components/atelier/SiteFooter";
import Lightbox from "@/components/atelier/Lightbox";
import CmsDrawer from "@/components/atelier/CmsDrawer";
import { toFaDigits } from "@/components/atelier/artUtils";

function ServicesMasthead() {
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
            SERVICES {toFaDigits(ALL_SERVICES.length)} / {toFaDigits(ALL_SERVICES.length)}
          </span>
        </div>

        <span className="section-kicker" style={{ display: "block", marginBottom: "1rem" }}>
          DEDICATED LEDGER // SERVICES &amp; COMMISSIONS
        </span>

        <div className="portfolio-head" style={{ borderBottom: "none", paddingBottom: 0 }}>
          <div>
            <h1 className="section-title" style={{ margin: 0 }}>
              دفتر کامل خدمات <strong>آتلیه</strong>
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
              Every commission, acquisition, and archival print discipline
            </p>
          </div>
          <p style={{ maxWidth: "38ch", fontSize: 13, lineHeight: 2, color: "var(--text-muted)" }}>
            فهرست کامل {toFaDigits(ALL_SERVICES.length)} خدمت تخصصی آتلیه مونوگراف؛
            با انتخاب دکمه «رزرو» در هر ردیف، فرم سفارش در پایین صفحه با نوع پروژه و مشخصات آن تکمیل می‌شود.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function ServicesLedger() {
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
        title="دفتر کامل خدمات آتلیه | MONOGRAPH ATELIER — SERVICES LEDGER"
        description="فهرست کامل خدمات آتلیه مونوگراف شامل عکاسی معماری، پرتره ادیتوریال، کمپین مد و لوکس، طبیعت بی‌جان، چاپ نسخه محدود و همکاری‌های ویژه."
      />
      <div id="top" className="atelier-shell" dir="rtl">
        <ThemeDock />
        <SiteHeader overHero={false} />
        <main>
          <ServicesMasthead />
          <ServicesLedgerSection standalone />
          <BookingSection />
        </main>
        <SiteFooter />
        <Lightbox />
        <CmsDrawer />
      </div>
    </ArtworksProvider>
  );
}
