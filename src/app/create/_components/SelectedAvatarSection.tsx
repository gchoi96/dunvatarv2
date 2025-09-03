import { Button } from "@/app/_components/ui/button";
import { Plus } from "lucide-react";
import { SLOT_MAP } from "@/lib/constants";
import SlotInfo from "@/app/_components/SelectedAvatarSlot";
import { useCreateStore } from "@/stores/createStore";

export default function SelectedAvatarSection() {
  const setIsSidebarOpen = useCreateStore((state) => state.setIsSidebarOpen);

  const handleSidebarOpen = () => {
    setIsSidebarOpen(true);
  };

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
