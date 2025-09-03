"use client";

import { Button } from "@/app/_components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";
import { JOB_MAP, LOOK_ORDER_TYPE_MAP } from "@/lib/constants";
import { useListStore } from "@/stores/listStore";
import { Filter } from "lucide-react";
import { useRouter } from "next/navigation";

export default function FilterSection() {
  const selectedJob = useListStore((state) => state.selectedJob);
  const selectedOrder = useListStore((state) => state.selectedOrder);
  const setSelectedOrder = useListStore((state) => state.setSelectedOrder);
  const router = useRouter();
  const setIsFilterModalOpen = useListStore(
    (state) => state.setIsFilterModalOpen
  );

  const handleModalOpen = () => {
    setIsFilterModalOpen(true);
  };

  const handleJobChange = (job: string) => {
    const params = new URLSearchParams();
    params.set("job", job);
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-2">
      <Select value={selectedJob} onValueChange={handleJobChange}>
        <SelectTrigger className="w-[140px] rounded-full">
          <SelectValue placeholder="직업 선택" />
        </SelectTrigger>
        <SelectContent>
          {Object.values(JOB_MAP).map((characterClass) => (
            <SelectItem key={characterClass.id} value={characterClass.id}>
              {characterClass.display}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={selectedOrder} onValueChange={setSelectedOrder}>
        <SelectTrigger className="w-[120px] rounded-full">
          <SelectValue placeholder="정렬" />
        </SelectTrigger>
        <SelectContent>
          {Object.values(LOOK_ORDER_TYPE_MAP).map((orderType) => (
            <SelectItem key={orderType.id} value={orderType.id}>
              {orderType.display}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button
        variant="outline"
        size="icon"
        className="rounded-full"
        onClick={handleModalOpen}
      >
        <Filter className="h-4 w-4" />
        <span className="sr-only">필터</span>
      </Button>
    </div>
  );
}
