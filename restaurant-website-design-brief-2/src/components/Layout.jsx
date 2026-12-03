import PortSiteMetadata from "@/components/PortSiteMetadata.jsx";
import PortSetupNotice from "@/components/PortSetupNotice.jsx";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SiteHeader } from "@/site/components/SiteHeader";
import { MobileDock } from "@/site/components/MobileDock";
function Chrome({children}) { const locale=useLocation().pathname.split("/")[1] === "en" ? "en" : "fa"; useEffect(()=>{document.documentElement.lang=locale;document.documentElement.dir=locale==="fa"?"rtl":"ltr";},[locale]); return <><SiteHeader locale={locale}/><main id="main" className="pb-20 md:pb-0">{children}</main><MobileDock locale={locale}/></>; }
function SiteLayout({children}) { return (<Chrome>{children}</Chrome>); }

export default function Layout({children}) {return <><PortSiteMetadata/><PortSetupNotice/><SiteLayout>{children}</SiteLayout></>; }
