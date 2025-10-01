import { getSpecSearch } from "@/lib/api";
import { SERVER } from "@/lib/enum";
import SpecSearchForm from "../_components/SpecSearchForm";
import { RankingCard } from "./_components/RankingCard";
interface Props {
  searchParams: Promise<{ server: string; nickname: string }>;
}

export default async function SpecSearchPage({ searchParams }: Props) {
  const { server, nickname } = await searchParams;

  let _server: SERVER | "adventure" | "all";
  if (Object.values(SERVER).includes(server as SERVER)) {
    _server = server as SERVER;
  } else if (server === "adventure") {
    _server = "adventure";
  } else {
    _server = "all";
  }

  const data = await getSpecSearch(_server, nickname);

  return (
    <div className="flex flex-col space-y-6">
      <div className="space-y-4 py-4">
        <div className="top-16 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 pb-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h1 className="text-2xl font-bold">캐릭터 검색 결과</h1>
            <div className="flex items-center gap-2">
              <SpecSearchForm />
              <div></div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6  lg:grid-cols-3 xl:grid-cols-4">
          {data.map((character, idx) => (
            <RankingCard character={character} key={character.id + idx} />
          ))}
        </div>
        <div className="py-8 text-center text-muted-foreground">
          더 이상 표시할 항목이 없습니다
        </div>
      </div>
    </div>
  );
}
