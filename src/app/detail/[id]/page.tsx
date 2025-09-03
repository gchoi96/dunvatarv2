import DetailClientComponent from "./_components/DetailClientComponent";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/lib/constants";

import { createQueryClient } from "@/lib/queryClient";
import { getLookDetail } from "@/lib/api";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function DetailPage({ params }: Props) {
  const { id } = await params;
  const queryClient = createQueryClient();

  await queryClient.prefetchQuery({
    queryKey: [QUERY_KEYS.LOOK_DETAIL, id],
    queryFn: async () => {
      const response = await getLookDetail(id);
      return response;
    },
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DetailClientComponent id={id} />
    </HydrationBoundary>
  );
}
