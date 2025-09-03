import { toggleLookLike } from "@/lib/api";
import { QUERY_KEYS } from "@/lib/constants";
import { LookResponse } from "@/types/model/Look";
import LookLikeResponse from "@/types/model/LookLike";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useLookLike(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [QUERY_KEYS.TOGGLE_LIKE, id],
    mutationFn: () => {
      return toggleLookLike(id);
    },
    onSuccess: (response: LookLikeResponse) => {
      queryClient.setQueryData(
        [QUERY_KEYS.LOOK_DETAIL, id],
        (old: LookResponse) => {
          return {
            ...old,
            likeCount: response.totalLikeCount,
            liked: response.isLiked, //
          };
        }
      );
    },
  });
}
