import { lookApi } from "@/lib/api";
import { useListStore } from "@/stores/list-store";
import { useInfiniteQuery } from "@tanstack/react-query";

export default function useLookListQuery() {
  const { selectedJob, selectedOrder, selectedAvatarParts } = useListStore();

  return useInfiniteQuery({
    queryKey: ["list-look", selectedJob, selectedOrder, selectedAvatarParts],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      const response = await lookApi.getLookList({
        job: selectedJob,
        order: selectedOrder,
        avatarPartIds: Object.values(selectedAvatarParts),
        page: pageParam,
      });
      return response.data;
    },
    getNextPageParam: (lastPage, _, lastPageParam) => {
      if (!lastPage.pagination.hasNext) {
        return undefined;
      }
      return lastPageParam + 1;
    },
  });
}
