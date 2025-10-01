import { Tabs, TabsList, TabsTrigger } from "@/app/_components/ui/tabs";
import { SpecDetailResponse } from "@/types/model/SpecDetail";
import EquipmentTab from "./EquipmentTab";
import BuffTab from "./BuffTab";
import AvatarTab from "./AvatarTab";
import CreatureFlagTab from "./CreatureTab";
import StatusTab from "./StatusTab";

interface Props {
  data: SpecDetailResponse;
}

export default function SpecDetailContent({ data }: Props) {
  return (
    <div className="space-y-6 twitter-card">
      <Tabs defaultValue="equipment" className="w-full">
        <TabsList className="w-full">
          <TabsTrigger value="equipment">장비</TabsTrigger>
          <TabsTrigger value="buff">버프강화</TabsTrigger>
          <TabsTrigger value="avatar">아바타</TabsTrigger>
          <TabsTrigger value="creature">크리쳐&휘장</TabsTrigger>
          <TabsTrigger value="status">능력치</TabsTrigger>
        </TabsList>
        <EquipmentTab equipments={data.character.equipments} />
        <BuffTab buff={data.character.buff} />
        <AvatarTab avatars={data.character.avatars} />
        <CreatureFlagTab
          creature={data.character.creature}
          flag={data.character.flag}
        />
        <StatusTab character={data.character} />
      </Tabs>
    </div>
  );
}
