import PortSiteMetadata from "@/components/PortSiteMetadata.jsx";
import PortSetupNotice from "@/components/PortSetupNotice.jsx";
import SiteHeader from "@/site/components/chrome/SiteHeader";
import SiteFooter from "@/site/components/chrome/SiteFooter";
function SiteLayout({children}) { return (<><SiteHeader/>{children}<SiteFooter/></>); }

export default function Layout({children}) {return <><PortSiteMetadata/><PortSetupNotice/><SiteLayout>{children}</SiteLayout></>; }
