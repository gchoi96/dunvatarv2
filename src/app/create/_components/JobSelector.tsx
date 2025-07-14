"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";
import { JOB_MAP } from "@/lib/constants";
import { useCreateStore } from "@/stores";

export default function JobSelector() {
  const selectedJob = useCreateStore((state) => state.selectedJob);
  const setSelectedJob = useCreateStore((state) => state.setSelectedJob);
  const setSelectedAvatarParts = useCreateStore(
    (state) => state.setSelectedAvatarParts
  );
  const handleJobChange = (job: string) => {
    setSelectedAvatarParts({});
    setSelectedJob(job);
  };

  return (
    <Select value={selectedJob} onValueChange={handleJobChange}>
      <SelectTrigger className="w-[140px] rounded-full">
        <SelectValue placeholder="직업 선택" />
      </SelectTrigger>
      <SelectContent>
        {Object.values(JOB_MAP).map((job) => (
          <SelectItem key={job.id} value={job.id}>
            {job.display}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
