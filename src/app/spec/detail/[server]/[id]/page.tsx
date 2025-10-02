import { getSpecDetail } from "@/lib/api";
import SpecDetailSummary from "./_components/SpecDetailSummary";
import SpecDetailContent from "./_components/SpecDetailContent";
import { redirect } from "next/navigation";

interface Props {
  params: Promise<{ server: string; id: string }>;
}

export default async function SpecDetailPage({ params }: Props) {
  const server = (await params).server;
  const id = (await params).id;
  const data = await getSpecDetail({ server, id }).catch(() => {
    redirect("/spec");
  });

  return (
    <div className="flex flex-col gap-2">
      <SpecDetailSummary data={data} />
      <SpecDetailContent data={data} />
    </div>
  );
}
