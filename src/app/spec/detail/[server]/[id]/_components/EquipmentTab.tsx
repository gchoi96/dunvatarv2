import { TabsContent } from "@radix-ui/react-tabs";
import EquipmentCard from "./EquipmentCard";
import { Equipment } from "@/types/model/SpecDetail";
interface Props {
  equipments: Equipment[];
}
export default function EquipmentTab({ equipments }: Props) {
  return (
    <TabsContent className="space-y-3 pt-4" value="equipment">
      {equipments.map((item, idx) => (
        <EquipmentCard item={item} key={item.id + idx} />
      ))}
    </TabsContent>
  );
}
