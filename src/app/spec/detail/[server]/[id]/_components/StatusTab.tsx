import { TabsContent } from "@/app/_components/ui/tabs";
import { BufferDetail, DamageDealerDetail } from "@/types/model/SpecDetail";

interface Props {
  character: DamageDealerDetail | BufferDetail;
}

function DamageDealerContent({ character }: { character: DamageDealerDetail }) {
  const getDamageDealerStatus = (character: DamageDealerDetail) => {
    return [
      [
        character.mainStat.type,
        Math.round(character.mainStat.value).toLocaleString(),
      ],
      ["물리/마법 공격력", character.attackPower.toLocaleString()],
      [
        "최종 데미지 증가",
        Math.floor(character.finalDamageIncrease).toLocaleString() + "%",
      ],
      [
        "공격력 증가",
        Math.floor(character.attackIncrease).toLocaleString() + "%",
      ],
      ["공격력 증폭", character.attackAmplify.toLocaleString() + "%"],
      ["속성 강화", character.elementalEnhance.toLocaleString()],
      ["버프 강화", character.buffEnhance.toLocaleString()],
    ];
  };
  return (
    <>
      {getDamageDealerStatus(character as DamageDealerDetail).map(
        ([name, value]) => (
          <div
            className="flex items-center gap-3 rounded-xl border p-4 font-medium px-6"
            key={name}
          >
            <p className="w-1/2 sm:w-1/3 flex justify-center">{name}</p>
            <p className="w-1/2 sm:w-2/3 flex justify-end">+{value}</p>
          </div>
        )
      )}
    </>
  );
}

function BufferContent({ character }: { character: BufferDetail }) {
  const get30LvStatus = (character: BufferDetail) => {
    return [
      [
        character.mainStat.type,
        Math.round(character.lv30.stat).toLocaleString(),
      ],
      ["버프력", character.lv30.buffScore.toLocaleString()],
      ["버프력 증폭", character.lv30.buffAmplify + "%"],
      ["버프 레벨", character.lv30.level],
    ];
  };

  const get50LvStatus = (character: BufferDetail) => {
    return [
      [
        character.mainStat.type,
        Math.round(character.lv50.stat).toLocaleString(),
      ],
      ["버프력", character.lv50.buffScore],
      ["버프력 증폭", character.lv50.buffAmplify + "%"],
      ["1차 각성 레벨", character.lv50.level.awakening],
      ["진각성 레벨", character.lv50.level.neo],
    ];
  };
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-bold pl-2">버프</h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {get30LvStatus(character).map(([name, value]) => (
          <div
            className="flex items-center gap-3 rounded-xl border p-4 font-medium px-6"
            key={name}
          >
            <p className="w-1/2 sm:w-1/3 flex justify-center">{name}</p>
            <p className="w-1/2 sm:w-2/3 flex justify-end">+{value}</p>
          </div>
        ))}
      </div>
      <h1 className="text-lg font-bold pl-2">각성기</h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {get50LvStatus(character).map(([name, value]) => (
          <div
            className="flex items-center gap-3 rounded-xl border p-4 font-medium px-6"
            key={name}
          >
            <p className="w-1/2 sm:w-1/3 flex justify-center">{name}</p>
            <p className="w-1/2 sm:w-2/3 flex justify-end">+{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function StatusTab({ character }: Props) {
  return (
    <TabsContent className="space-y-3 pt-4" value="status">
      {Object.hasOwn(character, "attackPower") ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <DamageDealerContent character={character as DamageDealerDetail} />
        </div>
      ) : (
        <BufferContent character={character as BufferDetail} />
      )}
    </TabsContent>
  );
}
