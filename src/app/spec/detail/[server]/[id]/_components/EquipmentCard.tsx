import { getRarityTextColor } from "@/app/spec/utils";
import { cn } from "@/lib/utils";
import { Equipment } from "@/types/model/SpecDetail";
import ItemIcon from "./ItemIcon";

interface Props {
  item: Equipment;
}

export default function EquipmentCard({ item }: Props) {
  return (
    <div className="flex items-center gap-3 rounded-xl border p-3">
      <ItemIcon id={item.id} />
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 text-xs  text-muted-foreground">
            <span>{item.slot}</span>
            <span>•</span>
            <span className={getRarityTextColor(item.rarity)}>
              {item.rarity}
            </span>
          </div>
          <div className="flex gap-1">
            {item.fusion && (
              <span
                className={cn(
                  "text-white text-xs font-bold py-px px-2 rounded-md",
                  getRarityTextColor(item.fusion.rarity)
                )}
              >
                {item.fusion?.name.split(" :")[0]}
              </span>
            )}
            <span
              className={cn(
                `text-xs font-bold py-px px-2 rounded-md`,
                item.reinforce?.isAmplification && getRarityTextColor("유니크")
              )}
            >
              +{item.reinforce?.step}
            </span>
          </div>
        </div>
        <p className="font-medium text-sm">{item.name}</p>
        <span className="text-[10px] text-muted-foreground">
          {item.enchant?.split("\n").join(" ")}
        </span>
      </div>
    </div>
  );
}
