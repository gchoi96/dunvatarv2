"use client";

import AvatarIcon from "@/app/_components/AvatarIcon";
import { Tabs, TabsList, TabsTrigger } from "@/app/_components/ui/tabs";
import { SLOT_MAP } from "@/lib/constants";
import { SLOT } from "@/lib/enum";
import { useListStore } from "@/stores/listStore";

export default function SlotSelector() {
  const [
    selectedSlot,
    selectedAvatarParts,
    deleteSelectedAvatarPart,
    setSelectedSlot,
  ] = useListStore((state) => [
    state.selectedSlot,
    state.selectedAvatarParts,
    state.deleteSelectedAvatarPart,
    state.setSelectedSlot,
  ]);

  const handleDoubleClickSlot = (slot: string) => () => {
    deleteSelectedAvatarPart(slot);
  };
  return (
    <Tabs value={selectedSlot} onValueChange={setSelectedSlot}>
      <div className="flex justify-center">
        <TabsList className="flex w-[208px] flex-wrap justify-center gap-0.5 sm:w-auto h-auto items-center rounded-sm">
          {Object.values(SLOT_MAP).map((slot) => (
            <TabsTrigger
              key={slot.id}
              value={slot.id}
              className="data-[state=active]:border-2 data-[state=active]:border-primary max-w-9 h-9 p-0 rounded-sm "
            >
              <div className="relative h-8 w-8 overflow-hidden bg-background rounded-sm cursor-pointer">
                {selectedAvatarParts[slot.id] ? (
                  <AvatarIcon
                    itemId={selectedAvatarParts[slot.id]}
                    slot={slot.id as SLOT}
                    className="object-cover scale-110"
                    onClick={handleDoubleClickSlot(slot.id)}
                    alt={selectedAvatarParts[slot.id]}
                  />
                ) : (
                  <span className="h-8 w-8 bg-background rounded-sm flex items-center justify-center text-xs">
                    {slot.display}
                  </span>
                )}
              </div>
              <span className="sr-only">{slot.display}</span>
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
    </Tabs>
  );
}
