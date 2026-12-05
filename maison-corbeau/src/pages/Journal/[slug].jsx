import Article from "@/site/Article";
import { useParams } from "react-router-dom";
export default function ArticleRoute() {
  return <Article slug={useParams().slug} />;
}
