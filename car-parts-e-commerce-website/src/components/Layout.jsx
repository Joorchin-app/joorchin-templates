import PortSiteMetadata from "@/components/PortSiteMetadata.jsx";
import { CartProvider } from "@/site/components/cart-provider";
import SiteHeader from "@/site/components/site-header";
import SiteFooter from "@/site/components/site-footer";
function SiteLayout({children}) { return (<CartProvider><SiteHeader/><main className="min-h-[70vh]">{children}</main><SiteFooter/></CartProvider>); }

export default function Layout({children}) {return <><PortSiteMetadata/><SiteLayout>{children}</SiteLayout></>; }
