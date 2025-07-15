import { ANIMATION, AVATAR_PART_ORDER_TYPE, JOB, SLOT } from "@/lib/enum";

export type LOOK_ORDER_TYPE = "LATEST" | "VIEWS" | "LIKES";

export interface AvatarPart {
  id: string;
  name: string;
  job: string;
  slot: string;
  recentPrice: number | null;
  lowestPrice: number | null;
  averagePrice: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface GetAvatarPartsResponseDto {
  items: AvatarPart[];
  isLastPage: boolean;
  currentPage: number;
}

export interface CreateAvatarPartRequestDto {
  name: string;
  slot: SLOT;
  job: string;
  price: number;
  imageUrl: string;
  description?: string;
  isRare: boolean;
}

export interface LookAvatarPart {
  slot: string;
  dyeColor: number | null;
  avatarPart: AvatarPart;
}

export interface Look {
  id: string;
  job: string;
  title: string;
  likeCount: number;
  viewCount: number;
  createdAt: string;
  lookAvatarParts: LookAvatarPart[];
}

export interface LookSummary {
  id: string;
  viewCount: number;
  likeCount: number;
  liked: boolean;
  title: string;
  createdAt: string;
}
export interface PaginationInfoDto {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export type GetFeaturedItemsResponseDto = { id: string }[];

export interface GetLookListResponseDto {
  items: LookSummary[];
  pagination: PaginationInfoDto;
}

export interface PostLookResponseDto {
  lookId: string;
  title: string;
  message: string;
}

export interface GetLookDetailResponseDto {
  id: string;
  title: string;
  job: string;
  likeCount: number;
  viewCount: number;
  createdAt: string;
  liked: boolean;
  lookAvatarParts: LookAvatarPart[];
}

export interface PostLookLikeResponseDto {
  data: {
    message: string;
    isNewLike: boolean;
    totalLikeCount: number;
    isLiked: boolean;
  };
}

export interface PatchLookRequestDto {
  title?: string;
  description?: string;
}

export interface PostLookViewResponseDto {
  data: {
    lookId: number;
    views: number;
  };
}

export interface PostPreviewAnimationResponseDto {
  dataUrl: string;
}

export interface PostLookRequestDto {
  job: JOB;
  items: { slot: SLOT; id: string; dye?: number }[];
}

export interface Notice {
  id: number;
  title: string;
  createdAt: string;
  content: string;
}

export interface NoticeListPaginationDto {
  currentPage: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface GetNoticeListResponseDto {
  items: Notice[];
  pagination: NoticeListPaginationDto;
}

export interface GetNoticeDetailResponseDto {
  data: Notice;
}

export interface GetAvatarPartsParams {
  page?: number;
  slot?: string;
  job?: string;
  query?: string;
  orderBy?: AVATAR_PART_ORDER_TYPE;
}

export interface GetLookListParams {
  page?: number;
  job?: string;
  order?: string;
  avatarPartIds?: string[];
}

export interface GetNoticeListParams {
  page?: number;
  limit?: number;
}

export interface GetLookAnimationResponseDto {
  dataUrl: string;
}

export interface PostPreviewAnimationRequestDto {
  job: JOB;
  items: { slot: SLOT; id: string; dye?: number }[];
  motionType: ANIMATION;
}

export interface GetCharacterSearchResponseDto {
  lookId: string;
  title: string;
  message: string;
}
