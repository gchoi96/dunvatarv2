import { SERVER } from "@/lib/enum";

export interface RankedCharacter {
  id: string;
  server: SERVER;
  nickname: string;
  adventure: string;
  jobGrowId: string;
  power: number;
}
