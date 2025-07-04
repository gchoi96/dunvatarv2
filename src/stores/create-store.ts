import { JOB_MAP } from "@/lib/constants";
import { JOB } from "@/lib/enum";
import { create } from "zustand";

interface CreateStore {
  selectedJob: string;
  setSelectedJob: (job: string) => void;
}

export const useCreateStore = create<CreateStore>((set) => ({
  selectedJob: JOB_MAP[JOB.SWORDMAN].id,
  setSelectedJob: (job: string) => set({ selectedJob: job }),
}));
