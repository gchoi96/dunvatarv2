import { avatarPartApi } from "@/lib/api";
import { useAvatarFilterStore, useListStore } from "@/stores/list-store";
import { useInfiniteQuery } from "@tanstack/react-query";

export default function useAvatarPartListQuery() {
  const job = useListStore((state) => state.selectedJob);
  const searchQuery = useAvatarFilterStore((state) => state.searchQuery);
  const selectedSlot = useAvatarFilterStore((state) => state.selectedSlot);
  return useInfiniteQuery({
    queryKey: ["list-avatar-part", searchQuery, job, selectedSlot],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      const response = await avatarPartApi.getAvatarParts({
        page: pageParam,
        query: searchQuery,
        slot: selectedSlot,
        job,
      });
      return response.data;
    },
    getNextPageParam: (lastPage, _, lastPageParam) => {
      if (lastPage.isLastPage) {
        return undefined;
      }
      console.log(lastPageParam + 1);
      return lastPageParam + 1;
    },
  });
}
