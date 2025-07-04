import { Button } from "@/app/_components/ui/button";
import { X } from "lucide-react";
import Image from "next/image";
const selectedItem = {
  id: "123",
  name: "test",
  imageUrl: "https://img-api.neople.co.kr/df/items/123",
};
let currentColor = "red";
const slot = {
  id: "123",
  display: "test",
};
export default function SelectedAvatarCard() {
  return (
    <div className="flex items-center gap-3 rounded-xl border p-3 bg-card">
      <div className="relative h-16 w-16 overflow-hidden rounded-md bg-muted flex-shrink-0">
        <Image
          src={selectedItem.imageUrl || "/placeholder.svg"}
          alt={selectedItem.name}
          fill
          className="object-cover"
          style={{
            filter:
              currentColor && currentColor !== "transparent"
                ? `hue-rotate(${Math.random() * 360}deg) saturate(1.2)`
                : "none",
          }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm">{selectedItem.name}</p>
        <span className="text-xs text-muted-foreground mt-1">
          {slot.display}
        </span>
        <div className="flex items-center gap-3 mt-2">
          <div className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">100,000,000</span>{" "}
            골드
          </div>
          {currentColor && (
            <div className="flex items-center gap-1">
              <Image
                src="/dye-icon.png"
                alt="염색됨"
                width={12}
                height={12}
                className="opacity-70"
              />
              <span className="text-xs text-muted-foreground">염색됨</span>
            </div>
          )}
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 rounded-full flex-shrink-0"
      >
        <X className="h-4 w-4" />
        <span className="sr-only">제거</span>
      </Button>
    </div>
  );
}
