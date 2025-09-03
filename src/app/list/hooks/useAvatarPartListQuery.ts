import { getAvatarPartList } from "@/lib/api";
import { QUERY_KEYS } from "@/lib/constants";
import { AVATAR_PART_ORDER_TYPE } from "@/lib/enum";
import { useInfiniteQuery } from "@tanstack/react-query";

export function useAvatarPartListQuery({
  selectedJob,
  searchQuery,
  selectedSlot,
  orderType = AVATAR_PART_ORDER_TYPE.NAME,
}: {
  selectedJob: string;
  searchQuery: string;
  selectedSlot: string;
  orderType: AVATAR_PART_ORDER_TYPE;
}) {
  return useInfiniteQuery({
    queryKey: [
      QUERY_KEYS.LIST_AVATAR_PART,
      searchQuery,
      selectedJob,
      selectedSlot,
      orderType,
    ],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      const response = await getAvatarPartList({
        page: pageParam,
        query: searchQuery,
        slot: selectedSlot,
        job: selectedJob,
        orderBy: orderType,
      });
      return response;
    },
    getNextPageParam: (lastPage, _, lastPageParam) => {
      if (lastPage.isLastPage) {
        return undefined;
      }
      return lastPageParam + 1;
    },
  });
}
