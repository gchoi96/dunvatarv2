import { lookApi } from "@/lib/api";
import { GetLookDetailResponseDto, PostLookLikeResponseDto } from "@/types/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useLookLike(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["toggleLike", id],
    mutationFn: () => {
      return lookApi.toggleLike(id);
    },
    onSuccess: ({ data }: PostLookLikeResponseDto) => {
      queryClient.setQueryData(
        ["lookDetail", id],
        (old: GetLookDetailResponseDto) => {
          return {
            ...old,
            likeCount: data.totalLikeCount,
            liked: data.isLiked, //
          };
        }
      );
    },
  });
}
