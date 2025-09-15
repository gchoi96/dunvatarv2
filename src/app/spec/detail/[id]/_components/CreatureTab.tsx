import { Card, CardContent } from "@/app/_components/ui/card";
import { TabsContent } from "@/app/_components/ui/tabs";
import ItemIcon from "./ItemIcon";
import { Creature } from "@/types/model/SpecDetail";
interface Props {
  creature?: Creature;
}
export default function CreatureTab({ creature }: Props) {
  return (
    <TabsContent className="space-y-3 pt-4" value="creature">
      {!creature ? (
        <Card>
          <CardContent className="p-4">
            <div className="text-center text-muted-foreground">
              장착한 크리쳐가 없습니다
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          <h1 className="text-lg font-bold pl-2">크리쳐</h1>
          <div className="flex items-center gap-3 rounded-xl border p-3 ">
            <ItemIcon id={creature.id} />

            <div className="flex flex-col gap-2 sm:flex-row justify-between items-center w-full">
              <span className={`font-medium text-sm `}>{creature.name}</span>
            </div>
          </div>
          <h1 className="text-lg font-bold pl-2">아티팩트</h1>
          {creature.artifact.map((el, idx) => (
            <div
              className="flex items-center gap-3 rounded-xl border p-3 "
              key={el.id + idx}
            >
              <ItemIcon id={el.id} />
              <div className="flex flex-col gap-2 sm:flex-row justify-between items-center w-full">
                <span className={`font-medium text-sm `}>{el.name}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </TabsContent>
  );
}
