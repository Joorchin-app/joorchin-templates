import PortSiteMetadata from "@/components/PortSiteMetadata.jsx";
import PortSetupNotice from "@/components/PortSetupNotice.jsx";
import { useState, useEffect } from "react";
import { I18nProvider } from "@/platform/providers/i18n-provider.jsx";
import { useI18n } from "@/lib/i18n-context.js";
import { readInitialLocale, saveLocale } from "@/lib/locale.js";
function Memory() { const {locale}=useI18n(); useEffect(()=>saveLocale(locale),[locale]); return null; }
function SiteLayout({children}) { return (<I18nProvider defaultLocale={readInitialLocale() || "en"}><Memory/>{children}</I18nProvider>); }

export default function Layout({children}) {return <><PortSiteMetadata/><PortSetupNotice/><SiteLayout>{children}</SiteLayout></>; }
