import { Button } from "@/app/_components/ui/button";
import ImageWithFallback from "@/app/_components/ui/image-with-fallback";
import { DYE_COLOR_MAP } from "@/lib/constants";
import { DYE_COLOR, SLOT } from "@/lib/enum";
import { useCreateStore } from "@/stores";
import { LookAvatarPart } from "@/types/api";
import { X } from "lucide-react";

export default function SelectedAvatarCard({
  slot,
  selectedItem,
}: {
  slot: { id: string; display: string };
  selectedItem?: Omit<LookAvatarPart, "slot">;
}) {
  const { removeAvatarPart } = useCreateStore();
  const handleRemoveItem = () => {
    removeAvatarPart(slot.id as SLOT);
  };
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
        <ImageWithFallback
          src={`https://img-api.neople.co.kr/df/items/${selectedItem?.avatarPart.id}`}
          alt={selectedItem?.avatarPart.name || "placeholder"}
          fallbackSrc={`/clone/${slot.id}.png`}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm">{selectedItem?.avatarPart.name}</p>
        <div className="flex items-center gap-3 mt-2 justify-between">
          <div className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">
              {selectedItem?.avatarPart.recentPrice
                ? `${selectedItem?.avatarPart.recentPrice} 골드`
                : "가격 정보 없음"}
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
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 rounded-full flex-shrink-0"
        onClick={handleRemoveItem}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}
