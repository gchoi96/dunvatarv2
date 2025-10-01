import { SERVER } from "@/lib/enum";

export interface ICharacterSummary {
  id: string;
  server: SERVER;
  nickname: string;
  adventure: string;
  jobGrowId: string;
  jobId: string;
  jobGrowName: string;
  ranking: number;
  fame: number;
  isBuffer: boolean;
  score1: number;
  score2: number;
  score3: number;
}
