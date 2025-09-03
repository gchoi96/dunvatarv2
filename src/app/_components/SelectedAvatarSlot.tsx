import { useCreateStore } from "@/stores/createStore";
import DyeSelector from "@/app/create/_components/DyeSelector";
import SelectedAvatarCard from "@/app/_components/SelectedAvatarCard";
import { SLOT } from "@/lib/enum";
import { Button } from "@/app/_components/ui/button";
import { X } from "lucide-react";

export default function SelectedAvatarSlot({
  slot,
}: {
  slot: { id: string; display: string };
}) {
  const [selectedAvatarParts, removeAvatarPart] = useCreateStore((state) => [
    state.selectedAvatarParts,
    state.removeAvatarPart,
  ]);

  const handleRemoveItem = () => {
    removeAvatarPart(slot.id as SLOT);
  };
  return (
    <div key={slot.id}>
      <div className="text-sm font-medium text-muted-foreground mb-2 flex items-center justify-between">
        {slot.display}
        {selectedAvatarParts[slot.id as SLOT] && (
          <DyeSelector slot={slot.id as SLOT} />
        )}
      </div>

      <div className="space-y-3">
        <SelectedAvatarCard
          slot={slot}
          selectedItem={selectedAvatarParts[slot.id as SLOT]}
          control={
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full flex-shrink-0"
              onClick={handleRemoveItem}
            >
              <X className="h-4 w-4" />
            </Button>
          }
        />
      </div>
    </div>
  );
}
