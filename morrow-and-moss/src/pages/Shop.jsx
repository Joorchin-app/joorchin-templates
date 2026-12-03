import { ShopPage as Page } from "@/site/pages/Shop";
import { useParams, useLocation } from "react-router-dom";
export default function RoutePage() { const params = useParams(); const query = new URLSearchParams(useLocation().search); return <Page params={{category:query.get("category") ?? "All"}} />; }
