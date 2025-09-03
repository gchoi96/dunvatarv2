import { create } from "zustand";
import { useShallow } from "zustand/shallow";

export interface ReinforceSimulateResult {
  gold: number;
  crystal: number;
  cube: number;
  destroyCount: number;
  totalGold?: number;
}

export interface ReinforceMaterialInfo {
  enabled: boolean;
  itemId: string;
  price: number;
  quantity: number;
}
interface IReinforceStore {
  currentReinforce: number;
  setCurrentReinforce: (currentReinforce: number) => void;
  goal: number;
  setGoal: (goal: number) => void;
  safetyStepList: number[];
  setSafetyStepList: (safetyStepList: number[]) => void;
  isWeapon: boolean;
  setIsWeapon: (isWeapon: boolean) => void;
  simulateResults: ReinforceSimulateResult[];
  setSimulateResults: (simulateResults: ReinforceSimulateResult[]) => void;
  isEvent: boolean;
  setIsEvent: (isEvent: boolean) => void;
  protector: ReinforceMaterialInfo;
  setProtector: (setProtector: ReinforceMaterialInfo) => void;
  cube: ReinforceMaterialInfo;
  setCube: (setCube: ReinforceMaterialInfo) => void;
  crystal: ReinforceMaterialInfo;
  setCrystal: (setCrystal: ReinforceMaterialInfo) => void;
}

export const reinforceStore = create<IReinforceStore>((set) => ({
  currentReinforce: 0,
  setCurrentReinforce: (currentReinforce: number) => set({ currentReinforce }),
  goal: 11,
  setGoal: (goal) => set({ goal }),
  safetyStepList: [],
  setSafetyStepList: (safetyStepList) => set({ safetyStepList }),
  isWeapon: false,
  setIsWeapon: (isWeapon) => set({ isWeapon }),
  simulateResults: [],
  setSimulateResults: (simulateResults: ReinforceSimulateResult[]) =>
    set({ simulateResults }),
  isEvent: false,
  setIsEvent: (isEvent: boolean) => set({ isEvent }),
  protector: {
    enabled: false,
    itemId: "55be75a1c024aac3ef84ed3bed5b8db9",
    price: 0,
    quantity: 0,
  },
  setProtector: (protector) => set({ protector }),
  cube: {
    enabled: false,
    itemId: "785e56a0ed4e3efd573da1f56a45217d",
    price: 0,
    quantity: 0,
  },
  setCube: (cube) => set({ cube }),
  crystal: {
    enabled: false,
    itemId: "1f575027600618cabf8a3516601dfd29",
    price: 0,
    quantity: 0,
  },
  setCrystal: (crystal) => set({ crystal }),
}));

export const useReinforceStore = <T>(
  selector: (state: IReinforceStore) => T
) => {
  return reinforceStore(useShallow(selector));
};
