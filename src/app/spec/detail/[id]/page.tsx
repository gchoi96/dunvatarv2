import { getSpecDetail } from "@/lib/api";
import SpecDetailSummary from "./_components/SpecDetailSummary";
import SpecDetailContent from "./_components/SpecDetailContent";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function SpecDetailPage({ params }: Props) {
  const id = (await params).id;
  const data = await getSpecDetail({ id });

  return (
    <div className="flex flex-col gap-2">
      <SpecDetailSummary data={data} />
      <SpecDetailContent data={data} />
    </div>
  );
}
