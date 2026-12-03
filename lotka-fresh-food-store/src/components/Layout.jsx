import PortSiteMetadata from "@/components/PortSiteMetadata.jsx";
import PortSetupNotice from "@/components/PortSetupNotice.jsx";
import { CartProvider } from "@/site/components/CartProvider";
import Header from "@/site/components/Header";
import Footer from "@/site/components/Footer";
import SetupNotice from "@/site/components/SetupNotice";
function SiteLayout({children}) { return (<CartProvider><div className="flex min-h-screen flex-col bg-kraft text-ink"><SetupNotice/><Header/><main className="flex-1">{children}</main><Footer/></div></CartProvider>); }

export default function Layout({children}) {return <><PortSiteMetadata/><PortSetupNotice/><SiteLayout>{children}</SiteLayout></>; }
