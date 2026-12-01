import { useLocation } from "react-router-dom";
import { ShopContent } from "@/morrow/pages/ShopContent";
export default function Shop() { const { search } = useLocation(); return <ShopContent initialCategory={new URLSearchParams(search).get("category") || "All"} />; }
