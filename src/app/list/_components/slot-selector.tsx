"use client";

import { Tabs, TabsList, TabsTrigger } from "@/app/_components/ui/tabs";
import { SLOT_MAP } from "@/lib/constants";
import Image from "next/image";
import { useAvatarFilterStore } from "@/stores/list-store";

export default function SlotSelector() {
  const {
    selectedSlot,
    setSelectedSlot,
    selectedAvatarParts,
    deleteSelectedAvatarPart,
  } = useAvatarFilterStore();

  const handleDoubleClickSlot = (slot: string) => {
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
                  <Image
                    src={`https://img-api.neople.co.kr/df/items/${selectedAvatarParts[slot.id]}`}
                    alt={slot.display}
                    fill
                    className="object-cover scale-110"
                    onClick={() => handleDoubleClickSlot(slot.id)}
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
