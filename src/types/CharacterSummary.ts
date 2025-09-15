import { SERVER } from "@/lib/enum";

export interface ICharacterSummary {
  id: string;
  server: SERVER;
  nickname: string;
  adventure: string;
  jobGrowId: string;
  rank: number;
  fame: number;
  isBuffer: boolean;
}

export interface DamageDealerSummary extends ICharacterSummary {
  power: number;
  critical: number;
}

export interface BufferSummary extends ICharacterSummary {
  buffScore: number;
  buffRate: number;
}

export type CharacterSummary = DamageDealerSummary | BufferSummary;
