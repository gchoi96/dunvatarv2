import AvatarIcon from "@/app/_components/AvatarIcon";
import { DYE_COLOR_MAP } from "@/lib/constants";
import { DYE_COLOR, SLOT } from "@/lib/enum";
import AvatarPartPrice from "./AvatarPartPrice";
import { LookAvatarPart } from "@/types/LookAvatarPart";

interface SelectedAvatarCardProps {
  slot: { id: string; display: string };
  selectedItem?: Omit<LookAvatarPart, "slot"> | undefined;
  control?: React.ReactNode;
}
export default function SelectedAvatarCard({
  slot,
  selectedItem,
  control,
}: SelectedAvatarCardProps) {
  if (!selectedItem) {
    return (
      <div className="rounded-xl border border-dashed p-4 text-center text-sm text-muted-foreground">
        선택된 {slot.display} 아바타가 없습니다
      </div>
    );
  }
  return (
    <div className="flex items-center gap-3 rounded-xl border p-3 bg-card">
      <div className="relative h-10 w-10 overflow-hidden rounded-md bg-muted flex-shrink-0">
        <AvatarIcon
          itemId={selectedItem.avatarPart.id}
          slot={slot.id as SLOT}
          alt={selectedItem.avatarPart.name}
          className="object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm">{selectedItem?.avatarPart.name}</p>
        <div className="flex items-center gap-3 mt-2 justify-between">
          <div className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">
              {selectedItem?.avatarPart && (
                <AvatarPartPrice avatarPart={selectedItem.avatarPart} />
              )}
            </span>
          </div>
          {selectedItem?.dyeColor && (
            <div className="flex items-center gap-2 ">
              <div
                className="w-3 h-3 rounded-xs"
                style={{
                  backgroundColor:
                    DYE_COLOR_MAP[selectedItem.dyeColor as DYE_COLOR].code,
                }}
              ></div>
              <span className="text-xs text-muted-foreground">
                {DYE_COLOR_MAP[selectedItem.dyeColor as DYE_COLOR].display}
              </span>
            </div>
          )}
        </div>
      </div>
      {control && control}
    </div>
  );
}
