import { getLookDetail, getRankingMain } from "@/lib/api";
import { QUERY_KEYS } from "@/lib/constants";
import { createQueryClient } from "@/lib/queryClient";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Metadata } from "next";
import { ReactNode } from "react";

if (
  process.env.NEXT_RUNTIME === "nodejs" &&
  process.env.NODE_ENV !== "production"
) {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { server } = require("@/mocks/http");
  server.listen();
}

export const metadata: Metadata = {
  title: "캐릭터 스펙 | 던바타",
  description: "던전앤파이터 캐릭터 스펙",
};

export default async function SpecLayout({
  children,
}: {
  children: ReactNode;
}) {
  const queryClient = createQueryClient();

  await queryClient.prefetchQuery({
    queryKey: [QUERY_KEYS.LOOK_DETAIL],
    queryFn: async () => {
      const response = await getRankingMain();
      return response;
    },
  });
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {children}
    </HydrationBoundary>
  );
}
