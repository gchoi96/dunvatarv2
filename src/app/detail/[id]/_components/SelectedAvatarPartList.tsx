import SelectedAvatarCard from "@/app/_components/SelectedAvatarCard";
import { SLOT_MAP } from "@/lib/constants";
import { SLOT } from "@/lib/enum";

import { GetLookDetailResponseDto } from "@/types/api";
interface SelectedAvatarPartListProps {
  data: GetLookDetailResponseDto;
}
export default function SelectedAvatarPartList({
  data,
}: SelectedAvatarPartListProps) {
  return (
    <div className="twitter-card">
      <div className="w-full">
        <div className="space-y-3">
          {data?.lookAvatarParts.map((item) => (
            <div key={item.slot}>
              <div className="text-sm font-medium text-muted-foreground mb-2 flex items-center justify-between">
                {SLOT_MAP[item.slot as SLOT].display}
              </div>
              <SelectedAvatarCard
                key={item.avatarPart.id}
                slot={SLOT_MAP[item.slot as SLOT]}
                selectedItem={item}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
