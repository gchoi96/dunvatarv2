import { ANIMATION } from "@/lib/enum";
import { create } from "zustand";
import { useShallow } from "zustand/shallow";

interface IDetailStore {
  animation: ANIMATION;
  setAnimation: (animation: ANIMATION) => void;
}

export const detailStore = create<IDetailStore>((set) => ({
  animation: ANIMATION.STAND1,
  setAnimation: (animation) => set({ animation }),
}));

export const useDetailStore = <T>(selector: (state: IDetailStore) => T) => {
  return detailStore(useShallow(selector));
};
