import PortSiteMetadata from "@/components/PortSiteMetadata.jsx";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { SiteProvider, useSite } from "@/components/site/locale";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

/**
 * Site layout. The platform router mounts it as a parent route and passes an <Outlet/>;
 * a children-based shell works too, so the same file runs under the preview router.
 */
function SiteLayout({ children }) {
  return (
    <SiteProvider>
      <SiteShell>{children}</SiteShell>
    </SiteProvider>
  );
}

function SiteShell({ children }) {
  const { c } = useSite();
  const location = useLocation();

  // Start every route at the top — unless the home page is about to scroll to a requested section.
  useEffect(() => {
    if (!location.state?.scrollTo) window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, location.state]);

  const skipToContent = (event) => {
    event.preventDefault();
    const main = document.getElementById("main");
    if (!main) return;
    main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <>
      <a href="#main" className="skip-link" onClick={skipToContent}>
        {c.nav.skipToContent}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {children ?? <Outlet />}
      </main>
      <Footer />
    </>
  );
}

export default function Layout({children}) {return <><PortSiteMetadata/><SiteLayout>{children}</SiteLayout></>; }
