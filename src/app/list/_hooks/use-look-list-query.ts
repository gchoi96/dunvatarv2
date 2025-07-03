import { lookApi } from "@/lib/api";
import { useListStore } from "@/stores";
import { useAvatarFilterStore } from "@/stores/list-store";
import { useInfiniteQuery } from "@tanstack/react-query";

export default function useLookListQuery() {
  const job = useListStore((state) => state.selectedJob);
  const order = useListStore((state) => state.selectedOrder);
  const selectedAvatarParts = useAvatarFilterStore(
    (state) => state.selectedAvatarParts
  );

  return useInfiniteQuery({
    queryKey: ["list-look", job, order, selectedAvatarParts],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      const response = await lookApi.getLookList({
        job,
        order,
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
