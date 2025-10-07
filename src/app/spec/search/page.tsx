"use client";

// import { SERVER } from "@/lib/enum";
// import { useSearchParams } from "next/navigation";
import { getSpecSearch } from "@/lib/api";
import SpecSearchForm from "../_components/SpecSearchForm";
import { SearchCard } from "./_components/SearchCard";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/lib/constants";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

export default function SpecSearchPage() {
  const searchParams = useSearchParams();
  const server = searchParams.get("server") ?? "all";
  const nickname = searchParams.get("nickname") ?? "";

  const { data } = useQuery({
    queryKey: [QUERY_KEYS.SPEC_SEARCH, server, nickname],
    queryFn: async () => {
      const response = await getSpecSearch(server, nickname);
      return response;
    },

    refetchOnMount: true,
    staleTime: 0,
  });

  return (
    <div className="flex flex-col space-y-6">
      <div className="space-y-4 py-4">
        <div
          className={cn(
            "flex flex-col gap-4 md:flex-row md:items-center md:justify-between pb-4 top-16"
          )}
        >
          <h1 className="text-2xl font-bold">캐릭터 검색 결과</h1>
          <SpecSearchForm />
        </div>
        <div className="grid grid-cols-1 gap-6  lg:grid-cols-3 xl:grid-cols-4">
          {data &&
            data.map((character, idx) => (
              <SearchCard character={character} key={character.id + idx} />
            ))}
        </div>
        <div className="py-8 text-center text-muted-foreground">
          더 이상 표시할 항목이 없습니다
        </div>
      </div>
    </div>
  );
}
