import { JOB_GROW, SERVER } from "@/lib/enum";

export interface SpecDetailRequest {
  id: string;
}

export type ItemRarity =
  | "언커먼"
  | "레어"
  | "유니크"
  | "레전더리"
  | "에픽"
  | "태초";
type MainStat = "힘" | "지능" | "체력" | "정신력";

interface SpecItem {
  id: string;
  name: string;
  description: string;
  rarity: ItemRarity;
}

export interface Creature {
  id: string;
  name: string;
  description: string;
  artifact: SpecItem[];
}

interface EquipmentSet {
  setName: string;
  setPoint: number;
  setGrade: ItemRarity;
  step: number;
}

interface BuffItem {
  id: string;
  name: string;
  rarity: ItemRarity;
  level?: number;
  description?: string;
  enchant?: {
    description: string;
  };
}

export interface Buff {
  level: number;
  id: string;
  name: string;
  maxLevel: number;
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

  reinforce: {
    step: number;
    isAmplification: boolean;
  };
  fusion: {
    id: string;
    name: string;
    rarity: ItemRarity;
    description: string;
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

interface Adventure {
  name: string;
  level: number;
}

interface Jam {
  id: string;
  rarity: ItemRarity;
  name: string;
  description: string;
}

export interface Flag {
  id: string;
  rarity: ItemRarity;
  name: string;
  description: string;
  jams: Jam[];
  reinforce: number;
}

export interface SpecDetail {
  fame: number;
  level: number;
  id: string;
  jobGrowId: JOB_GROW;
  nickname: string;
  server: SERVER;
  adventure: Adventure;
  score: number;
  ranking: number;
  set: EquipmentSet;
  creature?: Creature;
  buff: Buff;
  aura: SpecItem;
  equipments: Equipment[];
  avatars: Avatar[];
  isBuffer: boolean;
  mainStat: { type: MainStat; value: number };
  finalDamageIncrease: number;
  flag: Flag;
}

export interface DamageDealerDetail extends SpecDetail {
  attackIncrease: number;
  attackAmplify: number;
  elementalEnhance: number;
  cooldownReduction: number;
  cooldownRecoverySpeed: number;
  finalCooldownReduction: number;
  buffEnhance: number;
  critical: number;
}

export interface BufferDetail extends SpecDetail {
  buffPower: number;
  buffPowerAmplify: number;
  buffSkillLevel: number;
  statIncrease: number;
  attackPowerIncrease: number;
  jobPassiveLevel: number;
  awakeningPassiveLevel: number;
}

export type SpecDetailResponse = DamageDealerDetail | BufferDetail;
