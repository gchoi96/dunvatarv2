import { avatarPartApi, getNotices, lookApi } from "@/lib/api";
import { QUERY_KEYS } from "@/lib/constants";
import { ANIMATION, AVATAR_PART_ORDER_TYPE, JOB, SLOT } from "@/lib/enum";

import {
  GetLookDetailResponseDto,
  LookAvatarPart,
  PostLookLikeResponseDto,
} from "@/types/api";
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";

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
      const response = await lookApi.getLookList({
        job,
        orderBy: order,
        avatarPartIds,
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

export function usePreviewAnimation({
  selectedAvatarParts,
  selectedJob,
  selectedAnimation,
}: {
  selectedAvatarParts: { [key in SLOT]?: LookAvatarPart };
  selectedJob: string;
  selectedAnimation: string;
}) {
  const items = useMemo(
    () =>
      Object.values(selectedAvatarParts).map((part) => {
        console.log(part);
        const item: { slot: SLOT; id: string; dye?: number } = {
          slot: part.slot as SLOT,
          id: part.avatarPart.id,
        };
        if (part.dyeColor) {
          item.dye = part.dyeColor;
        }
        return item;
      }),
    [selectedAvatarParts]
  );

  const createPreviewAnimation = useMutation({
    mutationFn: () =>
      lookApi
        .createPreviewAnimation({
          job: selectedJob as JOB,
          items,
          motionType: selectedAnimation as ANIMATION,
        })
        .then((result) => result.data),
  });

  useEffect(() => {
    createPreviewAnimation.mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAvatarParts, selectedAnimation]);

  return {
    url: createPreviewAnimation.data?.dataUrl ?? "",
    isPending: createPreviewAnimation.isPending,
  };
}

export function useCreateLook({
  selectedAvatarParts,
  selectedJob,
}: {
  selectedAvatarParts: { [key in SLOT]?: LookAvatarPart };
  selectedJob: string;
}) {
  const items = useMemo(
    () =>
      Object.values(selectedAvatarParts).map((part) => {
        const item: { slot: SLOT; id: string; dye?: number } = {
          slot: part.slot as SLOT,
          id: part.avatarPart.id,
        };
        if (part.dyeColor) {
          item.dye = part.dyeColor;
        }
        return item;
      }),
    [selectedAvatarParts]
  );

  return useMutation({
    mutationFn: () =>
      lookApi
        .createLook({
          job: selectedJob as JOB,
          items,
        })
        .then((result) => result.data),
  });
}

export function useNotices() {
  return useQuery({
    queryKey: [QUERY_KEYS.NOTICE_LIST],
    queryFn: async () => {
      const response = await getNotices();
      return response.data;
    },
  });
}

export function useFeaturedItems() {
  return useQuery({
    queryKey: [QUERY_KEYS.FEATURED_ITEMS],
    queryFn: async () => {
      const response = await lookApi.getFeaturedItems();
      return response.data;
    },
  });
}

export function useLookAnimation(id: string, animation: ANIMATION) {
  const [url, setUrl] = useState(
    `${process.env.NEXT_PUBLIC_ANIMATION_URL}/${id}.gif`
  );

  const createLookAnimation = useMutation({
    mutationKey: [QUERY_KEYS.LOOK_ANIMATION, id, animation],
    mutationFn: () =>
      lookApi.getLookAnimation(id, animation).then((result) => result.data),
  });

  useEffect(() => {
    if (animation === ANIMATION.IDLE) {
      setUrl(`${process.env.NEXT_PUBLIC_ANIMATION_URL}/${id}.gif`);
      return;
    }
    createLookAnimation.mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animation]);

  useEffect(() => {
    if (!createLookAnimation.data) {
      return;
    }
    setUrl(createLookAnimation.data.dataUrl);
  }, [createLookAnimation.data]);

  return {
    url,
    isPending: createLookAnimation.isPending,
  };
}

export function useLookDetail(id: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.LOOK_DETAIL, id],
    queryFn: async () => {
      const response = await lookApi.getLookDetail(id as string);
      return response.data;
    },
  });
}

export function useLookLike(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [QUERY_KEYS.TOGGLE_LIKE, id],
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

export function useCharacterSearch(server: string, nickname: string) {
  return useMutation({
    mutationKey: [QUERY_KEYS.CHARACTER_SEARCH, server, nickname],
    mutationFn: async () => {
      const response = await lookApi.getCharacterSearch(server, nickname);
      return response.data;
    },
  });
}
