import { Tabs, TabsList, TabsTrigger } from "@/app/_components/ui/tabs";
import { SpecDetailResponse } from "@/types/model/SpecDetail";
import EquipmentTab from "./EquipmentTab";
import BuffTab from "./BuffTab";
import AvatarTab from "./AvatarTab";
import CreatureTab from "./CreatureTab";
import FlagTab from "./FlagTab";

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
          <TabsTrigger value="creature">크리쳐</TabsTrigger>
          <TabsTrigger value="flag">휘장</TabsTrigger>
        </TabsList>
        <EquipmentTab equipments={data.equipments} />
        <BuffTab buff={data.buff} />
        <AvatarTab avatars={data.avatars} />
        <CreatureTab creature={data.creature} />
        <FlagTab flag={data.flag} />
      </Tabs>
    </div>
  );
}
