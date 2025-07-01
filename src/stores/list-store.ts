import { create } from "zustand";
import { JOB_MAP, LOOK_ORDER_TYPE_MAP } from "@/lib/constants";
import { JOB, LOOK_ORDER_TYPE } from "@/lib/enum";

interface ListState {
  selectedJob: string;
  selectedOrder: string;
  selectedAvatarPartIds: string[];
  setSelectedJob: (jobId: string) => void;
  setSelectedOrder: (orderId: string) => void;
  setSelectedAvatarPartIds: (partIds: string[]) => void;
  addAvatarPartId: (partId: string) => void;
  removeAvatarPartId: (partId: string) => void;
  clearAvatarPartIds: () => void;
  isFilterModalOpen: boolean;
  setIsFilterModalOpen: (isOpen: boolean) => void;
}

export const useListStore = create<ListState>((set) => ({
  selectedJob: JOB_MAP[JOB.SWORDMAN].id,
  selectedOrder: LOOK_ORDER_TYPE_MAP[LOOK_ORDER_TYPE.LATEST].id,
  selectedAvatarPartIds: [],
  isFilterModalOpen: false,

  setIsFilterModalOpen: (isOpen: boolean) =>
    set(() => ({ isFilterModalOpen: isOpen })),

  setSelectedJob: (jobId: string) => set(() => ({ selectedJob: jobId })),

  setSelectedOrder: (orderId: string) =>
    set(() => ({ selectedOrder: orderId })),

  setSelectedAvatarPartIds: (partIds: string[]) =>
    set(() => ({ selectedAvatarPartIds: partIds })),

  addAvatarPartId: (partId: string) =>
    set((state) => ({
      selectedAvatarPartIds: [...state.selectedAvatarPartIds, partId],
    })),

  removeAvatarPartId: (partId: string) =>
    set((state) => ({
      selectedAvatarPartIds: state.selectedAvatarPartIds.filter(
        (id) => id !== partId
      ),
    })),

  clearAvatarPartIds: () => set(() => ({ selectedAvatarPartIds: [] })),
}));
