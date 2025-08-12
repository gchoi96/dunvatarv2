import { ANIMATION } from "@/lib/enum";
import { create } from "zustand";

interface DetailStore {
  animation: ANIMATION;
  setAnimation: (animation: ANIMATION) => void;
}

export const useDetailStore = create<DetailStore>((set) => ({
  animation: ANIMATION.STAND1,
  setAnimation: (animation) => set({ animation }),
}));
