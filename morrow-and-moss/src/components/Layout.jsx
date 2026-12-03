import PortSiteMetadata from "@/components/PortSiteMetadata.jsx";
import PortSetupNotice from "@/components/PortSetupNotice.jsx";
import { LanguageProvider } from "@/site/components/language-provider";
import { StoreProvider } from "@/site/components/storefront";
function SiteLayout({children}) { return (<LanguageProvider><StoreProvider>{children}</StoreProvider></LanguageProvider>); }

export default function Layout({children}) {return <><PortSiteMetadata/><PortSetupNotice/><SiteLayout>{children}</SiteLayout></>; }
