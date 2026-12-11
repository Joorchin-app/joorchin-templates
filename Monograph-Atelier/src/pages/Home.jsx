import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { MotionConfig, motion as Motion, useScroll, useSpring } from "framer-motion";
import SeoHead from "@/seo/SeoHead";
import "@/styles/atelier.css";
import { ArtworksProvider } from "@/components/atelier/ArtworksContext";
import ThemeDock from "@/components/atelier/ThemeDock";
import SiteHeader from "@/components/atelier/SiteHeader";
import Hero from "@/components/atelier/Hero";
import ManifestoPause from "@/components/atelier/ManifestoPause";
import PortfolioWall from "@/components/atelier/PortfolioWall";
import SeriesIndex from "@/components/atelier/SeriesIndex";
import Darkroom from "@/components/atelier/Darkroom";
import PrintsWall from "@/components/atelier/PrintsWall";
import ServicesLedger from "@/components/atelier/ServicesLedger";
import ArtistStatement from "@/components/atelier/ArtistStatement";
import BookingSection from "@/components/atelier/BookingSection";
import SiteFooter from "@/components/atelier/SiteFooter";
import Lightbox from "@/components/atelier/Lightbox";
import CmsDrawer from "@/components/atelier/CmsDrawer";

export default function Home() {
  const { hash } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, [hash]);

  useEffect(() => {
    const stored = window.localStorage.getItem("monograph_theme");
    const theme = stored === "swiss" || stored === "monograph" ? stored : "noir";
    document.body.setAttribute("data-theme", theme);
    document.body.classList.add("atelier-body");
    document.documentElement.classList.add("atelier-html");
    return () => {
      document.body.classList.remove("atelier-body");
      document.documentElement.classList.remove("atelier-html");
      document.body.removeAttribute("data-theme");
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ArtworksProvider>
        <SeoHead
          title="آتلیه مونوگراف | MONOGRAPH ATELIER — عکاسی معماری و پرتره"
          description="آتلیه مونوگراف؛ مجموعه‌ای از عکاسی معماری، پرتره ادیتوریال، طبیعت بی‌جان و مد. چاپ نسخه‌های محدود روی کاغذ Hahnemühle با certification اصالت."
        />
        <div id="top" className="atelier-shell" dir="rtl">
          <Motion.div
            className="atelier-scroll-progress"
            style={{ scaleX }}
            aria-hidden="true"
          />
          <ThemeDock />
          <SiteHeader />
          <main>
            <Hero />
            <ManifestoPause />
            <PortfolioWall />
            <SeriesIndex />
            <Darkroom />
            <PrintsWall />
            <ServicesLedger />
            <ArtistStatement />
            <BookingSection />
          </main>
          <SiteFooter />
          <Lightbox />
          {/* <CmsDrawer /> */}
        </div>
      </ArtworksProvider>
    </MotionConfig>
  );
}
