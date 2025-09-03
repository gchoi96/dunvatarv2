import { AVATAR_PART_ORDER_TYPE } from "@/lib/enum";
import { AvatarPart } from "../AvatarPart";

export interface AvatarPartListResponse {
  items: AvatarPart[];
  isLastPage: boolean;
  currentPage: number;
}

export interface AvatarPartListRequest {
  page?: number;
  slot?: string;
  job?: string;
  query?: string;
  orderBy?: AVATAR_PART_ORDER_TYPE;
}
