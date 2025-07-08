import { Button } from "@/app/_components/ui/button";
import { Plus } from "lucide-react";
import { SLOT_MAP } from "@/lib/constants";
import SlotInfo from "../../_components/SelectedAvatarSlot";
import { useCreateStore } from "@/stores";
import { useEffect } from "react";

export default function SelectedAvatarSection() {
  const { setSelectedAvatarParts, setIsSidebarOpen, selectedJob } =
    useCreateStore();

  const handleSidebarOpen = () => {
    setIsSidebarOpen(true);
  };

  useEffect(() => {
    setSelectedAvatarParts({});
  }, [selectedJob, setSelectedAvatarParts]);

  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">장착 아이템</h3>
        <Button
          variant="outline"
          size="sm"
          className="rounded-full bg-transparent"
          onClick={handleSidebarOpen}
        >
          <Plus className="mr-2 h-4 w-4" />
          아이템 선택
        </Button>
      </div>
      <div className="space-y-4">
        {Object.values(SLOT_MAP).map((slot) => (
          <SlotInfo key={slot.id} slot={slot} />
        ))}
      </div>
    </div>
  );
}
