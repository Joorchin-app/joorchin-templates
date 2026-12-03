import PortSiteMetadata from "@/components/PortSiteMetadata.jsx";
import PortSetupNotice from "@/components/PortSetupNotice.jsx";
import { I18nProvider } from "@/site/lib/i18n";
import { StoreProvider } from "@/site/lib/store";
import { useRoute } from "@/site/lib/router";
import { Navbar } from "@/site/components/Navbar";
import { Footer } from "@/site/components/Footer";
import { Toasts } from "@/site/components/Toasts";
function Shell({children}) { const route=useRoute(); return <div className="flex min-h-screen flex-col"><Navbar route={route}/><main className="flex-1">{children}</main><Footer/><Toasts/></div>; }
function SiteLayout({children}) { return (<I18nProvider><StoreProvider><Shell>{children}</Shell></StoreProvider></I18nProvider>); }

export default function Layout({children}) {return <><PortSiteMetadata/><PortSetupNotice/><SiteLayout>{children}</SiteLayout></>; }
