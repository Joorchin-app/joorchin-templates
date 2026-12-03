import { MenuPage as Page } from "@/site/pages/Menu";
import { useParams, useLocation } from "react-router-dom";
export default function RoutePage() { const params = useParams(); const query = new URLSearchParams(useLocation().search); return <Page locale={params.locale === "en" ? "en" : "fa"} />; }
