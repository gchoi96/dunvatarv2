import { TabsContent } from "@/app/_components/ui/tabs";
import ItemIcon from "./ItemIcon";
import { getRarityTextColor } from "@/app/spec/utils";
import { Flag } from "@/types/model/SpecDetail";

interface Props {
  flag: Flag;
}
export default function FlagTab({ flag }: Props) {
  return (
    <TabsContent className="space-y-3 pt-4" value="flag">
      <div className="flex flex-col gap-3">
        <h1 className="text-lg font-bold pl-2">휘장</h1>
        <div className="flex items-center gap-3 rounded-xl border p-3 ">
          <ItemIcon id={flag.id} />
          <div className="flex-1">
            <div className="flex items-center gap-2 text-xs justify-between text-muted-foreground flex-1">
              <span className={getRarityTextColor(flag.rarity)}>
                {flag.rarity}
              </span>
              <span className={`text-xs font-bold py-px px-2 rounded-md`}>
                +{flag.reinforce}
              </span>
            </div>
            <span className={`font-medium text-sm `}>{flag.name}</span>
          </div>
        </div>
        <h1 className="text-lg font-bold pl-2">잼</h1>
        {flag.jams.map((jam, idx) => (
          <div
            className="flex items-center gap-3 rounded-xl border p-3 "
            key={jam.id + idx}
          >
            <ItemIcon id={jam.id} />
            <div className="flex-1">
              <div className="flex items-center gap-2 text-xs  text-muted-foreground">
                <span className={getRarityTextColor(jam.rarity)}>
                  {jam.rarity}
                </span>
              </div>
              <span className={`font-medium text-sm `}>{jam.name}</span>
            </div>
          </div>
        ))}
      </div>
    </TabsContent>
  );
}
