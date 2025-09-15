import { getRankingData } from "@/lib/api";
import { QUERY_KEYS } from "@/lib/constants";
import { createQueryClient } from "@/lib/queryClient";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { ReactNode } from "react";

export default async function SpecRankingLayout({
  children,
}: {
  children: ReactNode;
}) {
  const queryClient = createQueryClient();

  await queryClient.prefetchQuery({
    queryKey: [QUERY_KEYS.RANKING_LIST, "all", 1],
    queryFn: async () => {
      const response = await getRankingData({ jobGrow: "all", page: 1 });
      return response;
    },
  });
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {children}
    </HydrationBoundary>
  );
}
