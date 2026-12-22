import PortSiteMetadata from "@/components/PortSiteMetadata.jsx";
import {useLocation} from "react-router-dom";
import load from "@/site/app/(app)/layout.jsx";
import LoadPage from "@/site/LoadPage.jsx";
function SiteLayout({children}) {const {pathname}=useLocation();return pathname === "/welcome" ? children : <LoadPage load={load}>{children}</LoadPage>;}

export default function Layout({children}) {return <><PortSiteMetadata/><SiteLayout>{children}</SiteLayout></>; }
