import { OrderPage as Page } from "@/site/pages/Order";
import { useParams, useLocation } from "react-router-dom";
export default function RoutePage() { const params = useParams(); const query = new URLSearchParams(useLocation().search); return <Page {...params} />; }
