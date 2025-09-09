import { REINFORCE_MATERIAL_MAP } from "@/lib/constants";
import { REINFORCE_MATERIAL } from "@/lib/enum";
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
  setMaterialPrices: (priceInfo: {
    [key in REINFORCE_MATERIAL]: number;
  }) => void;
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
    itemId: REINFORCE_MATERIAL_MAP[REINFORCE_MATERIAL.증폭보호권].id,
    price: 0,
  },
  setProtector: (protector) => set({ protector }),
  cube: {
    enabled: false,
    itemId: REINFORCE_MATERIAL_MAP[REINFORCE_MATERIAL.무색큐브조각].id,
    price: 0,
  },
  setCube: (cube) => set({ cube }),
  crystal: {
    enabled: false,
    itemId: REINFORCE_MATERIAL_MAP[REINFORCE_MATERIAL.조화의결정체].id,
    price: 0,
  },
  setCrystal: (crystal) => set({ crystal }),
  setMaterialPrices: (priceInfo) =>
    set((state) => ({
      ...state,
      crystal: {
        ...state.crystal,
        price: priceInfo[REINFORCE_MATERIAL.조화의결정체],
      },
      cube: {
        ...state.cube,
        price: priceInfo[REINFORCE_MATERIAL.무색큐브조각],
      },
      protector: {
        ...state.protector,
        price: priceInfo[REINFORCE_MATERIAL.증폭보호권],
      },
    })),
}));

export const useReinforceStore = <T>(
  selector: (state: IReinforceStore) => T
) => {
  return reinforceStore(useShallow(selector));
};
