import Shop from "@/site/Product";
import { useParams } from "react-router-dom";
export default function ProductRoute() {
  const { slug } = useParams();
  // Remount per piece so size/status reset without a state-syncing effect.
  return <Shop key={slug} slug={slug} />;
}
