import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { avatarPartApi, lookApi, noticeApi } from '@/lib/api';
import { QUERY_KEYS } from '@/lib/query-client';
import {
  GetAvatarPartsParams,
  CreateAvatarPartRequestDto,
  UpdateAvatarPartPriceRequestDto,
  GetLookListParams,
  PostLookRequestDto,
  PatchLookRequestDto,
  PostLookAnimationPreviewRequestDto,
  GetNoticeListParams,
} from '@/types/api';

// 아바타 파츠 관련 훅들
export const useAvatarParts = (params?: GetAvatarPartsParams) => {
  return useQuery({
    queryKey: [QUERY_KEYS.AVATAR_PARTS, params],
    queryFn: () => avatarPartApi.getAvatarParts(params),
    enabled: true,
  });
};

export const useAvatarPart = (id: number) => {
  return useQuery({
    queryKey: [QUERY_KEYS.AVATAR_PART, id],
    queryFn: () => avatarPartApi.getAvatarPart(id),
    enabled: !!id,
  });
};

export const useCreateAvatarPart = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateAvatarPartRequestDto) => avatarPartApi.createAvatarPart(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.AVATAR_PARTS] });
    },
  });
};

export const useUpdateAvatarPartPrice = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateAvatarPartPriceRequestDto }) =>
      avatarPartApi.updateAvatarPartPrice(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.AVATAR_PARTS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.AVATAR_PART, variables.id] });
    },
  });
};

// 룩 관련 훅들
export const useLookList = (params?: GetLookListParams) => {
  return useQuery({
    queryKey: [QUERY_KEYS.LOOK_LIST, params],
    queryFn: () => lookApi.getLookList(params),
  });
};

export const useLook = (id: number) => {
  return useQuery({
    queryKey: [QUERY_KEYS.LOOK_DETAIL, id],
    queryFn: () => lookApi.getLook(id),
    enabled: !!id,
  });
};

export const useCreateLook = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: PostLookRequestDto) => lookApi.createLook(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.LOOK_LIST] });
    },
  });
};

export const useUpdateLook = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: PatchLookRequestDto }) =>
      lookApi.updateLook(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.LOOK_LIST] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.LOOK_DETAIL, variables.id] });
    },
  });
};

export const useIncrementLookViews = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: number) => lookApi.incrementLookViews(id),
    onSuccess: (data, id) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.LOOK_DETAIL, id] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.LOOK_LIST] });
    },
  });
};

export const useToggleLike = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: number) => lookApi.toggleLike(id),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.LOOK_DETAIL, data.data.lookId] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.LOOK_LIST] });
    },
  });
};

export const useCreatePreview = () => {
  return useMutation({
    mutationFn: (lookId: number) => lookApi.createPreview(lookId),
  });
};

export const useCreateAnimationPreview = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: PostLookAnimationPreviewRequestDto) => lookApi.createAnimationPreview(data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.LOOK_ANIMATIONS, variables.lookId] });
    },
  });
};

export const useLookAnimations = (id: number) => {
  return useQuery({
    queryKey: [QUERY_KEYS.LOOK_ANIMATIONS, id],
    queryFn: () => lookApi.getLookAnimations(id),
    enabled: !!id,
  });
};

// 공지사항 관련 훅들
export const useNoticeList = (params?: GetNoticeListParams) => {
  return useQuery({
    queryKey: [QUERY_KEYS.NOTICE_LIST, params],
    queryFn: () => noticeApi.getNoticeList(params),
  });
};

export const useNotice = (id: number) => {
  return useQuery({
    queryKey: [QUERY_KEYS.NOTICE_DETAIL, id],
    queryFn: () => noticeApi.getNotice(id),
    enabled: !!id,
  });
}; 