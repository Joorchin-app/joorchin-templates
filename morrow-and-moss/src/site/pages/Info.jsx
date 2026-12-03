import { InfoContent } from "@/site/components/info-content";
function InfoPage({ params }) {
  return <InfoContent info={params.info} />;
}
export {
  InfoPage
};
