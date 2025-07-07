import { useCreateStore } from "@/stores";
import DyeSelector from "./DyeSelector";
import SelectedAvatarCard from "./SelectedAvatarCard";
import { SLOT } from "@/lib/enum";

export default function SlotInfo({
  slot,
}: {
  slot: { id: string; display: string };
}) {
  const { selectedAvatarParts } = useCreateStore();
  return (
    <div key={slot.id}>
      <div className="text-sm font-medium text-muted-foreground mb-2">
        {slot.display}
      </div>

      <div className="space-y-3">
        <SelectedAvatarCard
          slot={slot}
          selectedItem={selectedAvatarParts[slot.id as SLOT]}
        />
        {selectedAvatarParts[slot.id as SLOT] && <DyeSelector />}
      </div>
    </div>
  );
}
