import { InfoContent } from "@/components/info-content";

export function InfoPage({ params }: { params: { info: string } }) {
  return <InfoContent info={params.info} />;
}
