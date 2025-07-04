import { avatarPartApi } from "@/lib/api";
import { useListStore } from "@/stores/list-store";
import { useInfiniteQuery } from "@tanstack/react-query";

export default function useAvatarPartListQuery() {
  const { selectedJob, searchQuery, selectedSlot } = useListStore();
  return useInfiniteQuery({
    queryKey: ["list-avatar-part", searchQuery, selectedJob, selectedSlot],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      const response = await avatarPartApi.getAvatarParts({
        page: pageParam,
        query: searchQuery,
        slot: selectedSlot,
        job: selectedJob,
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
