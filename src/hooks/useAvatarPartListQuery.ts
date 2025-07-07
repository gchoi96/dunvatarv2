import { avatarPartApi } from "@/lib/api";
import { AVATAR_PART_ORDER_TYPE } from "@/lib/enum";

import { useInfiniteQuery } from "@tanstack/react-query";

export default function useAvatarPartListQuery({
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
      "list-avatar-part",
      searchQuery,
      selectedJob,
      selectedSlot,
      orderType,
    ],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      const response = await avatarPartApi.getAvatarParts({
        page: pageParam,
        query: searchQuery,
        slot: selectedSlot,
        job: selectedJob,
        orderBy: orderType,
      });
      return response.data;
    },
    getNextPageParam: (lastPage, _, lastPageParam) => {
      if (lastPage.isLastPage) {
        return undefined;
      }
      return lastPageParam + 1;
    },
  });
}
