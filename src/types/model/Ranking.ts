import { Pagination } from "../Pagination";
import { ICharacterSummary } from "../CharacterSummary";

export interface RankingRequest {
  jobId: string;
  jobGrowId: string;
  page: number;
}

export interface RankingResponse {
  items: ICharacterSummary[];
  pagination: Pagination;
}
