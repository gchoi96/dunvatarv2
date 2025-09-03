import { LookSummary } from "../LookSummary";
import { Pagination } from "../Pagination";

export interface LookListResponse {
  items: LookSummary[];
  pagination: Pagination;
}

export interface LookListRequest {
  page?: number;
  job?: string;
  orderBy?: string;
  avatarPartIds?: string[];
}
