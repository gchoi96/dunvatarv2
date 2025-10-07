import { Card, CardContent } from "@/app/_components/ui/card";
import { TabsContent } from "@/app/_components/ui/tabs";
import ItemIcon from "./ItemIcon";
import { getRarityTextColor } from "@/app/spec/utils";
import { Avatar } from "@/types/model/SpecDetail";

interface Props {
  avatars: Avatar[];
}

export default function AvatarTab({ avatars }: Props) {
  return (
    <TabsContent className="space-y-3 pt-4" value="avatar">
      {!avatars || !avatars.length ? (
        <Card>
          <CardContent className="p-4">
            <div className="text-center text-muted-foreground">
              장착한 아바타가 없습니다
            </div>
          </CardContent>
        </Card>
      ) : (
        avatars.map((el, idx) => (
          <div
            className="flex items-center gap-3 rounded-xl border p-3 "
            key={el.id + idx}
          >
            <div className="flex flex-col gap-1 items-center">
              <span className="text-xs  text-muted-foreground">{el.slot}</span>
              <ItemIcon id={el.id} />
            </div>
            <div className="flex flex-col gap-2 sm:flex-row justify-between items-center w-full">
              <div className="flex-1 flex flex-col items-center">
                <span className={`font-medium text-sm `}>{el.name}</span>
                <span className="text-[10px] text-muted-foreground">
                  {el.option}
                </span>
              </div>
              <div className="flex flex-col items-center sm:w-52">
                {el.emblems &&
                  el.emblems.length > 0 &&
                  el.emblems.map((emblem, idx) => (
                    <span
                      key={`${el.slot}${emblem.id}${idx}`}
                      className={`text-xs ${getRarityTextColor(emblem.rarity)}`}
                    >
                      {emblem.name}
                    </span>
                  ))}
              </div>
            </div>
          </div>
        ))
      )}
    </TabsContent>
  );
}
