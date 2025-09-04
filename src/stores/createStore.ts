import { JOB_MAP } from "@/lib/constants";
import { ANIMATION, AVATAR_PART_ORDER_TYPE, JOB, SLOT } from "@/lib/enum";
import { LookAvatarPart } from "@/types/LookAvatarPart";
import { create } from "zustand";
import { useShallow } from "zustand/shallow";

interface ICreateStore {
  selectedJob: string;
  setSelectedJob: (job: string) => void;
  selectedAvatarParts: { [key in SLOT]?: LookAvatarPart };
  setSelectedAvatarParts: (parts: {
    [key in SLOT]?: LookAvatarPart;
  }) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
  selectedSlot: SLOT;
  setSelectedSlot: (slot: SLOT) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  setSelectedAvatarPart: (slot: SLOT, selectedItem: LookAvatarPart) => void;
  orderType: AVATAR_PART_ORDER_TYPE;
  setOrderType: (orderType: AVATAR_PART_ORDER_TYPE) => void;
  updateDyeColor: (slot: SLOT, color: number) => void;
  removeAvatarPart: (slot: SLOT) => void;
  selectedAnimation: ANIMATION;
  setSelectedAnimation: (animation: ANIMATION) => void;
  previewImage: string | undefined;
  setPreviewImage: (src: string) => void;
}

export const createStore = create<ICreateStore>((set) => ({
  selectedAnimation: ANIMATION.STAND1,
  setSelectedAnimation: (animation) => set({ selectedAnimation: animation }),
  selectedJob: JOB_MAP[JOB.SWORDMAN].id,
  setSelectedJob: (job: string) => set({ selectedJob: job }),
  selectedAvatarParts: {},
  setSelectedAvatarParts: (parts) => set({ selectedAvatarParts: parts }),
  setSelectedAvatarPart: (slot, selectedItem) =>
    set((state) => ({
      selectedAvatarParts: {
        ...state.selectedAvatarParts,
        [slot]: selectedItem,
      },
    })),
  isSidebarOpen: false,
  updateDyeColor: (slot: SLOT, color: number) =>
    set((state) => {
      const prev = { ...state.selectedAvatarParts };
      if (prev[slot]) {
        prev[slot] = { ...prev[slot], dyeColor: color };
      }
      return { selectedAvatarParts: prev };
    }),
  setIsSidebarOpen: (isOpen) => {
    set({ isSidebarOpen: isOpen, searchQuery: "" });
  },
  selectedSlot: SLOT.HAIR,
  setSelectedSlot: (slot) => set({ selectedSlot: slot }),
  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),
  orderType: AVATAR_PART_ORDER_TYPE.NAME,
  setOrderType: (orderType) => set({ orderType }),
  removeAvatarPart: (slot: SLOT) =>
    set((state) => {
      const prev = { ...state.selectedAvatarParts };
      delete prev[slot];
      return { selectedAvatarParts: prev };
    }),
  previewImage: undefined,
  setPreviewImage: (src: string) => set({ previewImage: src }),
}));

export const useCreateStore = <T>(selector: (state: ICreateStore) => T) => {
  return createStore(useShallow(selector));
};
