import PortSiteMetadata from "@/components/PortSiteMetadata.jsx";
import PortSetupNotice from "@/components/PortSetupNotice.jsx";
import { I18nProvider } from "@/site/i18n/I18nProvider";
import { SiteHeader } from "@/site/components/SiteHeader";
import { MobileDock } from "@/site/components/MobileDock";
function SiteLayout({children}) { return (<I18nProvider><SiteHeader/><main id="main" className="pb-20 md:pb-0">{children}</main><MobileDock/></I18nProvider>); }

export default function Layout({children}) {return <><PortSiteMetadata/><PortSetupNotice/><SiteLayout>{children}</SiteLayout></>; }
