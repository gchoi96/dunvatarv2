import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";
import { JOB_MAP } from "@/lib/constants";
import { JOB, JOB_GROW } from "@/lib/enum";
import { JobGroup } from "../page";

interface Props {
  jobGrow: JOB_GROW | null;
  jobGroup: JobGroup;
  handelJobGroupChange: (jobGroup: JOB) => void;
  handleJobChange: (jobGroup: JOB_GROW) => void;
  availableJobs: {
    id: string;
    display: string;
  }[];
}
export default function JobGroupSelect({
  jobGrow,
  jobGroup,
  availableJobs,
  handelJobGroupChange,
  handleJobChange,
}: Props) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-2 flex-wrap">
        <Select value={jobGroup} onValueChange={handelJobGroupChange}>
          <SelectTrigger className="w-[120px] rounded-full">
            <SelectValue placeholder="직업군" />
          </SelectTrigger>
          <SelectContent>
            {[
              { id: "dealer", display: "딜러" },
              { id: "buffer", display: "버퍼" },
              ...Object.values(JOB_MAP),
            ].map(({ id, display }) => (
              <SelectItem key={id} value={id}>
                {display}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          onValueChange={handleJobChange}
          disabled={["dealer", "buffer"].includes(jobGroup)}
          value={jobGrow || undefined}
        >
          <SelectTrigger className="w-[140px] rounded-full">
            <SelectValue placeholder="직업" />
          </SelectTrigger>
          <SelectContent>
            {availableJobs.map((job) => (
              <SelectItem key={job.id} value={job.id}>
                {job.display}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
