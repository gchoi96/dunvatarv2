import { Notice } from "../Notice";
import { NoticeListPagination } from "../NoticePagination";

export interface NoticeListResponse {
  items: Notice[];
  pagination: NoticeListPagination;
}

export interface NoticeListRequest {
  page?: number;
  limit?: number;
}
