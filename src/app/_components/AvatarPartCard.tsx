import { LookAvatarPart } from "@/types/LookAvatarPart";
import Image from "next/image";

export default function AvatarPartCard({ item }: { item: LookAvatarPart }) {
  return (
    <div
      key={item.slot}
      className="flex items-center gap-3 rounded-xl border p-3"
    >
      <div className="relative h-6 w-6 overflow-hidden rounded-md bg-muted">
        <Image
          src={`${process.env.NEXT_PUBLIC_THUMBNAIL_URL}/${item.avatarPart.id}`}
          alt={item.avatarPart.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1">
        <p className="font-medium text-sm">{item.avatarPart.name}</p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{item.slot}</span>
        </div>
        <div className="flex items-center gap-3 mt-1">
          <div className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">100,000,000</span>{" "}
            골드
          </div>
          {item.dyeColor && (
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-red-500 rounded-xs"></div>
              <span className="text-xs text-muted-foreground">염색됨</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
