export interface SpecDetailRequest {
  id: string;
  server: string;
}

export type ItemRarity =
  | "언커먼"
  | "레어"
  | "유니크"
  | "레전더리"
  | "에픽"
  | "태초";

interface SpecItem {
  id: string;
  name: string;
  description: string;
  rarity: ItemRarity;
}

export interface Creature {
  id: string;
  name: string;
  artifacts: Omit<SpecItem, "description" | "rarity">[];
}

interface EquipmentSet {
  setName: string;
  setPoint: number;
  setGrade: string;
}

interface BuffItem {
  id: string;
  name: string;
  level?: number;
  increase?: number;
}

export interface Buff {
  level: number;
  equipments: BuffItem[];
  creature: BuffItem;
  title?: BuffItem;
  avatars: BuffItem[];
}

export interface Equipment {
  id: string;
  refine: number;
  name: string;
  rarity: ItemRarity;
  description: string;
  slot: string;
  enchant: string;
  upgrade: boolean;
  reinforce?: {
    step: number;
    isAmplification: boolean;
  };
  fusion: {
    id: string;
    name: string;
    rarity: ItemRarity;
  };
}

interface Emblem {
  id: string;
  name: string;
  rarity: ItemRarity;
}

export interface Avatar {
  id: string;
  name: string;
  slot: string;
  rarity: ItemRarity;
  option: string;
  emblems: Emblem[];
}

interface Jam {
  id: string;
  rarity: ItemRarity;
  name: string;
}

export interface Flag {
  id: string;

  name: string;
  rarity: ItemRarity;
  jams: Jam[];
  reinforce: number;
}

export interface Ranking {
  jobRanking: number;
  jobCharacterCount: number;
  totalRanking: number;
  totalCharacterCount: number;
}

export interface SpecDetail {
  fame: number;
  level: number;
  id: string;
  jobGrowId: string;
  nickname: string;
  server: string;
  jobId: string;
  adventure: string;
  // 딜러 : 4인 버퍼: 뮤즈 or 꼬홀 기준 데미지 증가율
  score1: number;
  // 딜러 : 1인 버퍼: 본인 직업 기준 데미지 증가율
  score2: number;
  set: EquipmentSet;
  creature?: Creature;
  buff: Buff;
  equipments: Equipment[];
  mainStat: { type: string; value: number };
  avatars: Avatar[];
  isBuffer: boolean;
  score3: number;
  flag: Flag;
  weaponInfo: { type: string; rarity: string };
}

export interface DamageDealerDetail extends SpecDetail {
  attackPower: number;
  attackIncrease: number;
  attackAmplify: number;
  elementalEnhance: number;
  cooldownReduction: number;
  cooldownRecoverySpeed: number;
  finalCooldownReduction: number;
  buffEnhance: number;
  critical: number;
  finalDamageIncrease: number;
}

export interface BufferDetail extends SpecDetail {
  lv30: {
    stat: number;
    buffScore: number;
    buffAmplify: number;
    level: number;
  };
  lv50: {
    stat: number;
    buffScore: number;
    buffAmplify: number;
    level: { awakening: number; neo: number };
  };
}

export type SpecDetailResponse = {
  character: DamageDealerDetail | BufferDetail;
  ranking: Ranking;
};
