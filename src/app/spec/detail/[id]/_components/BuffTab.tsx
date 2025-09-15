import { TabsContent } from "@/app/_components/ui/tabs";
import { Buff } from "@/types/model/SpecDetail";
import ItemIcon from "./ItemIcon";

interface Props {
  buff: Buff;
}
export default function BuffTab({ buff }: Props) {
  return (
    <TabsContent className="space-y-6 pt-4" value="buff">
      {buff.title && (
        <div className="flex flex-col gap-3">
          <h1 className="text-lg font-bold pl-2">칭호</h1>
          <div className="flex items-center gap-3 rounded-xl border p-3">
            <ItemIcon id={buff.title.id} />
            <div className="flex flex-1 justify-between items-center">
              <div className="flex flex-col ">
                <p className={`font-medium text-sm `}>{buff.title.name}</p>
                {buff.title.enchant && (
                  <p className="text-xs text-muted-foreground">
                    {buff.title.enchant.description}
                  </p>
                )}
              </div>
              <p className="text-sm font-medium">
                {`${buff.name} +${buff.title.level}`}
              </p>
            </div>
          </div>
        </div>
      )}

      {buff.creature && (
        <div className="flex flex-col gap-3">
          <h1 className="text-lg font-bold pl-2">크리쳐</h1>
          <div className="flex items-center gap-3 rounded-xl border p-3">
            <ItemIcon id={buff.creature.id} />
            <div className="flex flex-1 justify-between items-center">
              <div className="flex flex-col ">
                <p className={`font-medium text-sm `}>{buff.creature.name}</p>
                {buff.creature.enchant && (
                  <p className="text-xs text-muted-foreground">
                    {buff.creature.enchant.description}
                  </p>
                )}
              </div>
              <p className="text-sm font-medium">
                {`${buff.name} +${buff.creature.level}`}
              </p>
            </div>
          </div>
        </div>
      )}
      {buff.avatars && (
        <div className="flex flex-col gap-3">
          <h1 className="text-lg font-bold pl-2">크리쳐</h1>
          {buff.avatars.map((el, idx) => (
            <div
              className="flex items-center gap-3 rounded-xl border p-3"
              key={el.id + idx}
            >
              <ItemIcon id={el.id} />
              <div className="flex flex-1 justify-between items-center">
                <div className="flex flex-col ">
                  <p className={`font-medium text-sm`}>{el.name}</p>

                  {el.enchant && (
                    <p className={`text-xs `}>{el.enchant.description}</p>
                  )}
                </div>
                <p className="text-sm font-medium">
                  {`${buff.name} +${el.level}`}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-col gap-3">
        <h1 className="text-lg font-bold pl-2">장비</h1>
        <div className="grid md:grid-cols-2  gap-3">
          {buff.equipments.map((item, idx) => (
            <div
              className="flex items-center gap-3 rounded-xl border p-3"
              key={item.id + idx}
            >
              <ItemIcon id={item.id} />
              <div className="flex-1">
                <p className={`font-medium text-sm `}>{item.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </TabsContent>
  );
}
