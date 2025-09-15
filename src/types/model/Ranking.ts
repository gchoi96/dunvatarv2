import { JOB_GROW } from "@/lib/enum";
import { Pagination } from "../Pagination";
import { DamageDealerSummary } from "../CharacterSummary";

export interface RankingRequest {
  jobGrow: JOB_GROW | "all";
  page: number;
}

export interface RankingResponse {
  items: DamageDealerSummary[];
  pagination: Pagination;
}
