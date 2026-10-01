import { create } from "zustand";
import { JOB_MAP, LOOK_ORDER_TYPE_MAP, SLOT_MAP } from "@/lib/constants";
import { JOB, LOOK_ORDER_TYPE, SLOT } from "@/lib/enum";
import { useShallow } from "zustand/shallow";

interface IListStore {
  selectedJob: string;
  selectedOrder: string;
  setSelectedJob: (jobId: string) => void;
  setSelectedOrder: (orderId: string) => void;
  isFilterModalOpen: boolean;
  setIsFilterModalOpen: (isOpen: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedSlot: string;
  setSelectedSlot: (slot: string) => void;
  selectedAvatarParts: Record<string, string>;
  setSelectedAvatarParts: (parts: Record<string, string>) => void;
  deleteSelectedAvatarPart: (slot: string) => void;
  clearSelectedAvatarParts: () => void;
}

export const listStore = create<IListStore>((set) => ({
  selectedJob: JOB_MAP[JOB.SWORDMAN].id,
  selectedOrder: LOOK_ORDER_TYPE_MAP[LOOK_ORDER_TYPE.DATE].id,
  isFilterModalOpen: false,
  setIsFilterModalOpen: (isOpen) =>
    set({ isFilterModalOpen: isOpen, searchQuery: "" }),
  setSelectedJob: (jobId) =>
    set({ selectedJob: jobId, selectedAvatarParts: {} }),
  setSelectedOrder: (orderId) => set({ selectedOrder: orderId }),
  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),
  selectedSlot: SLOT_MAP[SLOT.HAIR].id,
  setSelectedSlot: (slot) => set({ selectedSlot: slot }),
  selectedAvatarParts: {},
  setSelectedAvatarParts: (parts) =>
    set((state) => ({
      selectedAvatarParts: { ...state.selectedAvatarParts, ...parts },
    })),
  deleteSelectedAvatarPart: (slot) =>
    set((state) => {
      const next = { ...state.selectedAvatarParts };
      delete next[slot];
      return { selectedAvatarParts: next };
    }),
  clearSelectedAvatarParts: () => set({ selectedAvatarParts: {} }),
}));

export const useListStore = <T>(selector: (state: IListStore) => T) => {
  return listStore(useShallow(selector));
};
