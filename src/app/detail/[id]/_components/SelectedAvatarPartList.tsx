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
  const filedData = Object.values(SLOT).reduce<
    { slot: SLOT; avatarPart: (typeof data.lookAvatarParts)[0] | undefined }[]
  >((acc, cur) => {
    const selectedPart = data.lookAvatarParts.find((el) => el.slot === cur);
    acc.push({ slot: cur, avatarPart: selectedPart || undefined });
    return acc;
  }, []);
  return (
    <div className="twitter-card">
      <div className="w-full">
        <div className="space-y-3">
          {filedData.map((item) => (
            <div key={item.slot}>
              <div className="text-sm font-medium text-muted-foreground mb-2 flex items-center justify-between">
                {SLOT_MAP[item.slot as SLOT].display}
              </div>
              <SelectedAvatarCard
                key={item.slot}
                slot={SLOT_MAP[item.slot as SLOT]}
                selectedItem={item.avatarPart}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
