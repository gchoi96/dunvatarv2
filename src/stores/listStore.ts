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
  selectedAvatarParts: {
    [key: string]: string;
  };
  setSelectedAvatarParts: (parts: { [key: string]: string }) => void;
  deleteSelectedAvatarPart: (slot: string) => void;
  clearSelectedAvatarParts: () => void;
}

export const listStore = create<IListStore>((set) => ({
  selectedJob: JOB_MAP[JOB.SWORDMAN].id,
  selectedOrder: LOOK_ORDER_TYPE_MAP[LOOK_ORDER_TYPE.DATE].id,
  isFilterModalOpen: false,
  setIsFilterModalOpen: (isOpen: boolean) =>
    set(() => ({ isFilterModalOpen: isOpen, searchQuery: "" })),
  setSelectedJob: (jobId: string) =>
    set(() => ({
      selectedJob: jobId,
      selectedAvatarParts: {},
    })),
  setSelectedOrder: (orderId: string) =>
    set(() => ({ selectedOrder: orderId })),
  searchQuery: "",
  setSearchQuery: (query: string) => set(() => ({ searchQuery: query })),
  selectedSlot: SLOT_MAP[SLOT.HAIR].id,
  setSelectedSlot: (slot: string) => set(() => ({ selectedSlot: slot })),
  selectedAvatarParts: {},
  setSelectedAvatarParts: (parts: { [key: string]: string }) =>
    set((state) => ({
      selectedAvatarParts: {
        ...state.selectedAvatarParts,
        ...parts,
      },
    })),
  deleteSelectedAvatarPart: (slot: string) =>
    set((state) => {
      const prev = { ...state.selectedAvatarParts };
      delete prev[slot];
      return { selectedAvatarParts: prev };
    }),
  clearSelectedAvatarParts: () => set(() => ({ selectedAvatarParts: {} })),
}));

export const useListStore = <T>(selector: (state: IListStore) => T) => {
  return listStore(useShallow(selector));
};
