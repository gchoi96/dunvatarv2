// 기본 타입 정의
export type JOB =
  | "BERSERKER"
  | "SOUL_BENDER"
  | "ASURA"
  | "BLADE_MASTER"
  | "SWORD_MASTER"
  | "DARK_TEMPLAR"
  | "CREATOR"
  | "VAGABOND"
  | "DEMON_SLAYER";

export type SLOT =
  | "HAIR"
  | "FACE"
  | "JACKET"
  | "PANTS"
  | "SHOES"
  | "WEAPON"
  | "TITLE"
  | "SKIN"
  | "AVATAR_SUIT"
  | "AVATAR_CAP"
  | "AVATAR_FACE"
  | "AVATAR_JACKET"
  | "AVATAR_PANTS"
  | "AVATAR_SHOES"
  | "AVATAR_WEAPON"
  | "AVATAR_AURA"
  | "AVATAR_PET";

export type AVATAR_PART_ORDER_TYPE =
  | "LATEST"
  | "PRICE_ASC"
  | "PRICE_DESC"
  | "NAME_ASC"
  | "NAME_DESC";

export type LOOK_ORDER_TYPE = "LATEST" | "VIEWS" | "LIKES" | "OLDEST";

// 아바타 파츠 관련 타입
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
  data: AvatarPart[];
  total: number;
  page: number;
  limit: number;
}

export interface CreateAvatarPartRequestDto {
  name: string;
  slot: SLOT;
  job: JOB;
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

export interface GetLookListResponseDto {
  data: LookSummary[];
  pagination: PaginationInfoDto;
}

export interface PostLookRequestDto {
  title: string;
  description?: string;
  job: JOB;
  avatarPartIds: number[];
}

export interface PostLookResponseDto {
  data: Look;
  message: string;
}

export interface GetLookDetailResponseDto {
  data: Look;
}

export interface PostLookLikeResponseDto {
  data: {
    lookId: number;
    isLiked: boolean;
    totalLikes: number;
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

export interface PostLookPreviewResponseDto {
  data: {
    previewUrl: string;
  };
}

export interface PostLookAnimationPreviewRequestDto {
  lookId: number;
  animationType: string;
}

export interface PostLookAnimationResponseDto {
  data: {
    animationUrl: string;
  };
}

// 공지사항 관련 타입
export interface Notice {
  id: number;
  title: string;
  content: string;
  isImportant: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NoticeListPaginationDto {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface GetNoticeListResponseDto {
  data: Notice[];
  pagination: NoticeListPaginationDto;
}

export interface GetNoticeDetailResponseDto {
  data: Notice;
}

// API 파라미터 타입
export interface GetAvatarPartsParams {
  page?: number;
  limit?: number;
  slot?: SLOT;
  job?: JOB;
  order?: AVATAR_PART_ORDER_TYPE;
  search?: string;
}

export interface GetLookListParams {
  page?: number;
  limit?: number;
  job?: JOB;
  order?: LOOK_ORDER_TYPE;
  search?: string;
}

export interface GetNoticeListParams {
  page?: number;
  limit?: number;
}
