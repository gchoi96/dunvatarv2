import { lookApi } from "@/lib/api";
import { useListStore } from "@/stores";
import { useInfiniteQuery } from "@tanstack/react-query";

export default function useLookListQuery() {
  const job = useListStore((state) => state.selectedJob);
  const order = useListStore((state) => state.selectedOrder);
  const avatarPartIds = useListStore((state) => state.selectedAvatarPartIds);

  return useInfiniteQuery({
    queryKey: ["list-look", job, order, avatarPartIds],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      const response = await lookApi.getLookList({
        job,
        order,
        avatarPartIds,
        page: pageParam,
      });
      console.log(response);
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
