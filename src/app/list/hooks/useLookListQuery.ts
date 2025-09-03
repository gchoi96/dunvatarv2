import { getLookList } from "@/lib/api";
import { QUERY_KEYS } from "@/lib/constants";
import { useInfiniteQuery } from "@tanstack/react-query";

export function useLookListQuery({
  job,
  order,
  avatarPartIds,
}: {
  job: string;
  order: string;
  avatarPartIds: string[];
}) {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.LOOK_LIST, job, order, avatarPartIds],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      const response = await getLookList({
        job,
        orderBy: order,
        avatarPartIds,
        page: pageParam,
      });
      return response;
    },
    getNextPageParam: (lastPage, _, lastPageParam) => {
      if (!lastPage.pagination.hasNext) {
        return undefined;
      }
      return lastPageParam + 1;
    },
  });
}
