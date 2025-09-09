import { getReinforceMaterialsInfo } from "@/lib/api";
import { QUERY_KEYS } from "@/lib/constants";
import { createQueryClient } from "@/lib/queryClient";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "증폭 시뮬레이터 | 던바타",
  description: "던전앤파이터 증폭 시뮬레이션",
};
export default async function ReinforceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const queryClient = createQueryClient({
    queries: { staleTime: 1000 * 60 * 5 },
  });

  queryClient.prefetchQuery({
    queryKey: [QUERY_KEYS.REINFORCE_MATERIAL_INFO],
    queryFn: async () => {
      const response = await getReinforceMaterialsInfo();
      return response;
    },
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {children}
    </HydrationBoundary>
  );
}
