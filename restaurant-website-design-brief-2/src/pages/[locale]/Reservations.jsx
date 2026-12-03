import { ReservationsPage as Page } from "@/site/pages/Reservations";
import { useParams, useLocation } from "react-router-dom";
export default function RoutePage() { const params = useParams(); const query = new URLSearchParams(useLocation().search); return <Page locale={params.locale === "en" ? "en" : "fa"} />; }
